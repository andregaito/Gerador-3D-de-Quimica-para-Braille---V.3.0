import { MOPAC7_LIMITS, Mopac7Error, buildMopac7Input, isElementSupported, parseMopac7Output, runMopac7Job } from 'mopac7-wasm';
import { elemento } from '../elementos';
import { vizinhos } from '../quimica';
import { angulo } from '../vetores';
import { encaixar } from './algebra';

// ============================================================================
// CÁLCULO DA ESTRUTURA ELETRÔNICA
// Usa o MOPAC 7 (domínio público), compilado para rodar no navegador, com o
// método semiempírico AM1. Os elementos que o AM1 não tem usam PM3 ou MNDO.
// Primeiro a geometria é relaxada; os orbitais e as vibrações saem dela.
// ============================================================================

const METODOS = ['AM1', 'PM3', 'MNDO'];
// Sem orbitais no MOPAC 7 (entram só como carga) ou com camada d, que não sabemos desenhar.
const SEM_ORBITAIS = new Set(['Na', 'K', 'Cr']);

/** Erro com uma explicação para o visitante. */
export class ErroDeCalculo extends Error {
  constructor(mensagem) { super(mensagem); this.name = 'ErroDeCalculo'; }
}

const simbolos = (mol) => mol.atomos.map(a => elemento(a.z).simbolo);
const cargaDe = (mol) => mol.atomos.reduce((s, a) => s + a.q, 0);
const serve = (simbolo, metodo) => !SEM_ORBITAIS.has(simbolo) && isElementSupported(simbolo, metodo);

/** Estado de spin: singleto com elétrons em pares, dupleto com um sozinho; O₂ e átomos soltos seguem a regra de Hund. */
export function spinDe(mol) {
  const eletrons = mol.atomos.reduce((s, a) => s + a.z, 0) - cargaDe(mol);
  const nomes = simbolos(mol);
  if (nomes.length === 2 && cargaDe(mol) === 0 && nomes.every(s => s === 'O' || s === 'S')) return 'triplet';
  if (nomes.length === 1) {
    const { valencia } = elemento(mol.atomos[0].z);
    const v = valencia === null ? null : valencia - cargaDe(mol);
    if (v === 4 || v === 6) return 'triplet';
    if (v === 5) return 'quartet';
  }
  return eletrons % 2 ? 'doublet' : 'singlet';
}

function conferir(mol) {
  const nomes = simbolos(mol);
  const fora = [...new Set(nomes)].filter(s => !METODOS.some(m => serve(s, m)));
  if (fora.length) throw new ErroDeCalculo(`O método de cálculo não tem dados para ${fora.join(', ')}. A simetria continua disponível.`);
  const metodos = METODOS.filter(m => nomes.every(s => serve(s, m)));
  if (!metodos.length) throw new ErroDeCalculo('Nenhum dos métodos de cálculo tem dados para todos os elementos juntos desta molécula. A simetria continua disponível.');
  const h = nomes.filter(s => s === 'H').length;
  if (nomes.length - h > MOPAC7_LIMITS.maxHeavyAtoms || h > MOPAC7_LIMITS.maxHydrogenAtoms) {
    throw new ErroDeCalculo(`Molécula grande demais para o cálculo: o limite é de ${MOPAC7_LIMITS.maxHeavyAtoms} átomos e mais ${MOPAC7_LIMITS.maxHydrogenAtoms} hidrogênios.`);
  }
  // Elétrons de valência: sem nenhum (H⁺) ou com número negativo não há o que calcular.
  if (mol.atomos.reduce((s, a) => s + a.z, 0) - cargaDe(mol) <= 0) throw new ErroDeCalculo('Sem elétrons não há orbitais para mostrar. Confira as cargas.');
  return metodos;
}

const emTrincas = (seq) => Array.from({ length: seq.length / 3 }, (_, i) => [seq[i * 3], seq[i * 3 + 1], seq[i * 3 + 2]]);

const MUDANCA_MAXIMA = 25; // graus
/** Maior mudança de ângulo de ligação (graus) entre o desenho e a geometria relaxada. */
function mudancaDeForma(mol, posicoes) {
  const indice = new Map(mol.atomos.map((a, i) => [a.id, i]));
  let maior = 0;
  vizinhos(mol).forEach((ligados, c) => ligados.forEach((l, i) => ligados.slice(i + 1).forEach(m => {
    const [a, b, d] = [l.id, c, m.id].map(id => indice.get(id));
    maior = Math.max(maior, Math.abs(angulo(...[a, b, d].map(k => mol.atomos[k].p)) - angulo(...[a, b, d].map(k => posicoes[k]))));
  })));
  return maior;
}

/** Roda o MOPAC e devolve a listagem. */
export async function rodar(opcoes, posicoes, palavras = []) {
  const { listing } = await runMopac7Job(buildMopac7Input({ ...opcoes, coordinates: posicoes, optimize: true, keywords: palavras }));
  return listing;
}

/**
 * Relaxa a geometria e lê os orbitais. Devolve:
 * { metodo, opcoes, bruto (resultado do MOPAC), posicoes (Å, no lugar do desenho),
 *   encaixe, ocupacao, cargas, dipolo, outraForma }.
 * Se um método muda muito os ângulos do desenho (o AM1 deixa o ClF₃ em triângulo),
 * o seguinte é tentado; se todos mudam, fica o primeiro, com `outraForma` ligado.
 */
export async function calcular(mol, partida = mol.atomos.map(a => a.p)) {
  let ultimo = null; let primeiro = null;
  for (const metodo of conferir(mol)) {
    const opcoes = { elements: simbolos(mol), charge: cargaDe(mol), spin: spinDe(mol), method: metodo };
    try {
      const listagem = await rodar(opcoes, partida);
      const bruto = parseMopac7Output(listagem);
      const posicoes = emTrincas(bruto.coordinates);
      if (!bruto.converged || posicoes.length !== mol.atomos.length || !bruto.coordinates.every(Number.isFinite)) throw new Error('O cálculo não terminou.');
      const abertos = Number(listagem.match(/NO\. OF OPEN LEVELS\s*=\s*(\d+)/)?.[1] ?? 0);
      const encaixe = encaixar(posicoes, mol.atomos.map(a => a.p));
      const resultado = {
        metodo, opcoes, bruto, encaixe, posicoes: posicoes.map(encaixe.ponto),
        ocupacao: bruto.orbitals.map((_, i) => (i < bruto.filledLevels ? 2 : i < bruto.filledLevels + abertos ? 1 : 0)),
        cargas: Array.from(bruto.charges),
        dipolo: opcoes.charge === 0 ? bruto.dipole?.total ?? null : null,
        outraForma: mudancaDeForma(mol, posicoes) > MUDANCA_MAXIMA
      };
      if (!resultado.outraForma) return resultado;
      primeiro ??= resultado;
    } catch (e) { ultimo = e; }
  }
  if (primeiro) return primeiro;
  if (!(ultimo instanceof Mopac7Error)) console.error(ultimo);
  throw new ErroDeCalculo('O cálculo não chegou a um resultado para esta molécula. Confira as ligações e as cargas, use “Arrumar tudo” e tente de novo.');
}
