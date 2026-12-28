import { elemento } from '../elementos';
import { escalar, norma, sub, unitario, vetorial } from '../vetores';
import { encaixar } from './algebra';
import { calcular, rodar } from './calculo';
import { modosDoCampo } from './campo';

// Vibrações normais: o MOPAC calcula a matriz de forças na geometria relaxada
// (palavra FORCE) e devolve a frequência e o movimento dos átomos em cada modo.
// Para os elementos que ele não tem, a matriz vem de um campo de força (campo.js).

const SELA = -20; // cm⁻¹: abaixo disso a geometria não era um mínimo e é preciso sair dela
// Ordem dos símbolos no nome da ligação: C primeiro, H por último, e o mais pesado antes (S–O, N–H).
const lugar = (z) => (z === 6 ? 0 : z === 1 ? 999 : 200 - z);
const numeros = (linha) => linha.trim().split(/\s+/).map(Number);

/** Lê a listagem: { posicoes, modos: [{ frequencia, movimento: [[x, y, z]...] }] }, com as translações e rotações junto. */
export function lerForcas(listagem, atomos) {
  const parte = (inicio, fim) => { const i = listagem.indexOf(inicio); return i < 0 ? '' : listagem.slice(i, listagem.indexOf(fim, i)); };
  const posicoes = parte('ORIENTATION OF MOLECULE IN FORCE', 'FIRST DERIVATIVES').split('\n').map(numeros)
    .filter(l => l.length === 5 && l.every(Number.isFinite) && l[1] !== 99).map(l => l.slice(2));
  const modos = [];
  let colunas = 0;
  const linhas = parte('NORMAL COORDINATE ANALYSIS', 'MASS-WEIGHTED').split('\n');
  linhas.forEach((linha, i) => {
    if (linha.includes('ROOT NO')) {
      const lidas = numeros(linhas[i + 2]);
      colunas = lidas.length;
      lidas.forEach(frequencia => modos.push({ frequencia, plano: [] }));
    } else if (colunas) {
      const l = numeros(linha);
      if (l.length === colunas + 1 && Number.isInteger(l[0])) l.slice(1).forEach((v, k) => modos[modos.length - colunas + k].plano.push(v));
    }
  });
  if (posicoes.length !== atomos || modos.length !== atomos * 3 || modos.some(m => m.plano.length !== atomos * 3 || !m.plano.every(Number.isFinite) || !Number.isFinite(m.frequencia))) return null;
  return { posicoes, modos: modos.map(m => ({ frequencia: m.frequencia, movimento: posicoes.map((_, i) => m.plano.slice(i * 3, i * 3 + 3)) })) };
}

/** Tira as translações e as rotações: sobram 3N − 6 vibrações (3N − 5 nas moléculas lineares). */
export function soVibracoes(posicoes, massas, modos) {
  const total = massas.reduce((s, m) => s + m, 0);
  const c = [0, 1, 2].map(e => posicoes.reduce((s, p, i) => s + p[e] * massas[i], 0) / total);
  const base = [];
  const juntar = (vetor) => {
    const v = [...vetor];
    const antes = Math.hypot(...v);
    base.forEach(b => { const k = v.reduce((s, x, i) => s + x * b[i], 0); v.forEach((_, i) => { v[i] -= k * b[i]; }); });
    const n = Math.hypot(...v);
    if (n > 0.05 * Math.max(antes, 1)) base.push(v.map(x => x / n));
  };
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(e => juntar(posicoes.flatMap((_, i) => e.map(x => x * Math.sqrt(massas[i])))));
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(e => juntar(posicoes.flatMap((p, i) => vetorial(e, sub(p, c)).map(x => x * Math.sqrt(massas[i])))));
  return modos.map(m => {
    const v = m.movimento.flatMap((d, i) => d.map(x => x * Math.sqrt(massas[i])));
    const n = Math.hypot(...v) || 1;
    return { ...m, parado: base.reduce((s, b) => s + (b.reduce((t, x, i) => t + x * v[i], 0) / n) ** 2, 0) };
  }).sort((a, b) => a.parado - b.parado).slice(0, posicoes.length * 3 - base.length)
    .sort((a, b) => a.frequencia - b.frequencia).map(({ frequencia, movimento }) => ({ frequencia, movimento }));
}

/** Diz o que se mexe: { tipo: 'estiramento' ou 'deformação', ligacoes: ['C–H', ...] }. */
export function descrever(mol, posicoes, movimento) {
  const indice = new Map(mol.atomos.map((a, i) => [a.id, i]));
  let esticar = 0; let tudo = 0;
  const partes = mol.ligacoes.map(({ a, b, o }) => {
    const [i, j] = [indice.get(a), indice.get(b)];
    const d = sub(movimento[j], movimento[i]);
    const ao = escalar(d, unitario(sub(posicoes[j], posicoes[i]))) ** 2;
    const total = norma(d) ** 2;
    esticar += ao; tudo += total;
    const [p, q] = [mol.atomos[i], mol.atomos[j]].sort((x, y) => lugar(x.z) - lugar(y.z)).map(x => elemento(x.z).simbolo);
    return { nome: p + ['', '–', '=', '≡'][o] + q, ao, total };
  });
  const tipo = esticar > tudo / 2 ? 'estiramento' : 'deformação';
  const peso = (p) => (tipo === 'estiramento' ? p.ao : p.total);
  const maior = Math.max(...partes.map(peso), 1e-9);
  return { tipo, ligacoes: [...new Set(partes.filter(p => peso(p) > maior * 0.35).sort((a, b) => peso(b) - peso(a)).map(p => p.nome))].slice(0, 3) };
}

const normalizar = ({ frequencia, movimento }) => { const maior = Math.max(...movimento.map(norma)) || 1; return { frequencia, movimento: movimento.map(d => d.map(x => x / maior)) }; };

/** Calcula as vibrações a partir do resultado de `calcular`. O movimento vem com o maior deslocamento igual a 1. */
export async function vibracoes(mol, base) {
  if (mol.atomos.length < 2) return { posicoes: base.posicoes, modos: [] };
  const massas = mol.atomos.map(a => elemento(a.z).massa);
  // Sem o MOPAC, as frequências saem de um campo de força, na geometria do desenho.
  const peloCampo = () => {
    const posicoes = mol.atomos.map(a => a.p);
    const modos = soVibracoes(posicoes, massas, modosDoCampo(mol, massas)).map(normalizar);
    return { metodo: 'campo', posicoes, outraForma: false, modos: modos.map(m => ({ ...m, ...descrever(mol, posicoes, m.movimento) })) };
  };
  if (!base.opcoes) return peloCampo();
  let atual = base;
  for (let volta = 0; ; volta++) {
    const lido = await rodar(atual.opcoes, Array.from(atual.bruto.coordinates), ['FORCE', 'LET']).then(l => lerForcas(l, mol.atomos.length), () => null);
    if (!lido) return peloCampo();
    const encaixe = encaixar(lido.posicoes, atual.posicoes);
    const modos = soVibracoes(lido.posicoes, massas, lido.modos).map(({ frequencia, movimento }) => normalizar({ frequencia, movimento: movimento.map(encaixe.direcao) }));
    if (volta < 2 && modos[0]?.frequencia < SELA) {
      // O desenho estava em um ponto de equilíbrio instável: dá um empurrão e relaxa de novo.
      const empurrado = atual.posicoes.map((p, i) => p.map((x, e) => x + 0.5 * modos[0].movimento[i][e]));
      atual = await calcular(mol, empurrado);
      if (!atual.opcoes) return peloCampo();
      continue;
    }
    return { posicoes: atual.posicoes, modos: modos.map(m => ({ ...m, ...descrever(mol, atual.posicoes, m.movimento) })) };
  }
}
