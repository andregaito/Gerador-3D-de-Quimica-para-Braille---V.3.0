import { MOPAC7_LIMITS, Mopac7Error, buildMopac7Input, isElementSupported, parseMopac7Output, runMopac7Job } from 'mopac7-wasm';
import { elemento } from '../elementos';
import { comprimentoIdeal, vizinhos } from '../quimica';
import { angulo, distancia } from '../vetores';
import { encaixar } from './algebra';
import { calcularHuckel } from './huckel';
import { preparar } from './superficies';

// ============================================================================
// CÁLCULO DA ESTRUTURA ELETRÔNICA
// Usa o MOPAC 7 (domínio público), compilado para rodar no navegador, com o
// método semiempírico AM1. Os elementos que o AM1 não tem usam PM3 ou MNDO.
// Primeiro a geometria é relaxada; os orbitais e as vibrações saem dela.
// O que o MOPAC não calcula (átomos sozinhos, a maioria dos metais, gases
// nobres...) segue pelo método de Hückel: ver huckel.js.
// ============================================================================

const METODOS = ['AM1', 'PM3', 'MNDO'];
// Sem orbitais no MOPAC 7 (entram só como carga) ou com camada d, que não sabemos desenhar.
const SEM_ORBITAIS = new Set(['Na', 'K', 'Cr']);

const METAIS_LEVES = new Set([3, 4, 12]);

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

/** Métodos do MOPAC que servem à molécula; nenhum, quando faltam dados ou ela é grande demais para ele. */
function metodosDoMopac(mol) {
  const nomes = simbolos(mol);
  const h = nomes.filter(s => s === 'H').length;
  if (nomes.length < 2 || nomes.length - h > MOPAC7_LIMITS.maxHeavyAtoms || h > MOPAC7_LIMITS.maxHydrogenAtoms) return [];
  return METODOS.filter(m => nomes.every(s => serve(s, m)));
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

const ESTICADA = 1.4;
/** Diz se alguma ligação se desfez no cálculo (o AM1 separa o Hg do O no HgO). */
const soltou = (mol, posicoes) => mol.ligacoes.some(({ a, b, o }) => {
  const [i, j] = [a, b].map(id => mol.atomos.findIndex(x => x.id === id));
  return distancia(posicoes[i], posicoes[j]) > ESTICADA * comprimentoIdeal(mol.atomos[i].z, mol.atomos[j].z, o);
});

/** Roda o MOPAC e devolve a listagem. */
export async function rodar(opcoes, posicoes, palavras = []) {
  const { listing } = await runMopac7Job(buildMopac7Input({ ...opcoes, coordinates: posicoes, optimize: true, keywords: palavras }));
  return listing;
}

/**
 * Relaxa a geometria e lê os orbitais. Devolve:
 * { metodo, posicoes (Å, no lugar do desenho), energias (eV), nomes (só dos átomos sozinhos),
 *   ocupacao, cargas, dipolo, outraForma, preparo (para superficies.js) } e, do MOPAC,
 * { opcoes, bruto }.
 * Se um método muda muito os ângulos do desenho (o AM1 deixa o ClF₃ em triângulo),
 * o seguinte é tentado; se todos mudam, fica o primeiro, com `outraForma` ligado.
 */
export async function calcular(mol, partida = mol.atomos.map(a => a.p)) {
  let primeiro = null;
  for (const metodo of metodosDoMopac(mol)) {
    const opcoes = { elements: simbolos(mol), charge: cargaDe(mol), spin: spinDe(mol), method: metodo };
    try {
      const listagem = await rodar(opcoes, partida);
      const bruto = parseMopac7Output(listagem);
      const posicoes = emTrincas(bruto.coordinates);
      if (!bruto.converged || posicoes.length !== mol.atomos.length || !bruto.coordinates.every(Number.isFinite)) throw new Error('O cálculo não terminou.');
      if (soltou(mol, posicoes)) continue;
      const abertos = Number(listagem.match(/NO\. OF OPEN LEVELS\s*=\s*(\d+)/)?.[1] ?? 0);
      const encaixe = encaixar(posicoes, mol.atomos.map(a => a.p));
      const resultado = {
        metodo, opcoes, bruto, energias: bruto.orbitals.map(o => o.energy), nomes: null, posicoes: posicoes.map(encaixe.ponto),
        ocupacao: bruto.orbitals.map((_, i) => (i < bruto.filledLevels ? 2 : i < bruto.filledLevels + abertos ? 1 : 0)),
        cargas: Array.from(bruto.charges),
        dipolo: opcoes.charge === 0 ? bruto.dipole?.total ?? null : null,
        outraForma: mudancaDeForma(mol, posicoes) > MUDANCA_MAXIMA
      };
      resultado.preparo = preparar({ bruto, encaixe, ocupacao: resultado.ocupacao, atomos: mol.atomos });
      if (!resultado.outraForma) return resultado;
      primeiro ??= resultado;
    } catch (e) { if (!(e instanceof Mopac7Error)) console.error(e); }
  }
  // Nos compostos de Li, Be e Mg, a geometria do desenho é mais confiável do que a que o MOPAC deformou.
  return primeiro && !mol.atomos.some(a => METAIS_LEVES.has(a.z)) ? primeiro : calcularHuckel(mol);
}
