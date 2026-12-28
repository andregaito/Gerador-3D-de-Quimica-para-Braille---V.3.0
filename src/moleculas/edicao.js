import { alcancar, comprimentoIdeal, MAX_ATOMOS, vizinhos } from './quimica';
import { direcaoLivre } from './geometria';
import { GRAU, angulo, diedro, distancia, girar, norma, perpendicular, soma, sub, unitario, vetorial, vezes } from './vetores';

// Mudanças feitas no editor. Cada função devolve uma molécula nova e não altera
// a que recebeu, para o Desfazer funcionar.

export const VAZIA = { atomos: [], ligacoes: [] };
export const atomoPorId = (mol, id) => mol.atomos.find(a => a.id === id);
export const ligacaoEntre = (mol, a, b) => mol.ligacoes.find(l => (l.a === a && l.b === b) || (l.a === b && l.b === a));

const conferirLimite = (mol) => {
  if (mol.atomos.length >= MAX_ATOMOS) throw new Error(`O limite é de ${MAX_ATOMOS} átomos por molécula.`);
};

export function novoAtomo(mol, z, p) {
  conferirLimite(mol);
  const id = mol.atomos.reduce((m, a) => Math.max(m, a.id), 0) + 1;
  return { mol: { ...mol, atomos: [...mol.atomos, { id, z, q: 0, p }] }, id };
}

/** Liga um átomo novo a `de`. Sem direção, escolhe o lugar mais livre. */
export function ligarNovo(mol, de, z, direcao = null) {
  const origem = atomoPorId(mol, de);
  const c = comprimentoIdeal(origem.z, z, 1);
  const { mol: comAtomo, id } = novoAtomo(mol, z, origem.p);
  const completa = { ...comAtomo, ligacoes: [...mol.ligacoes, { a: de, b: id, o: 1 }] };
  const p = soma(origem.p, vezes(direcao ?? direcaoLivre(mol, de, completa, c), c));
  return { mol: { ...completa, atomos: completa.atomos.map(a => (a.id === id ? { ...a, p } : a)) }, id };
}

/** Cria a ligação entre dois átomos ou troca a ordem da que existe. Ordem 0 apaga. */
export function definirLigacao(mol, a, b, o) {
  const atual = ligacaoEntre(mol, a, b);
  if (!o) return { ...mol, ligacoes: mol.ligacoes.filter(l => l !== atual) };
  if (atual) return { ...mol, ligacoes: mol.ligacoes.map(l => (l === atual ? { ...l, o } : l)) };
  return { ...mol, ligacoes: [...mol.ligacoes, { a, b, o }] };
}

export const trocarElemento = (mol, id, z) => ({ ...mol, atomos: mol.atomos.map(a => (a.id === id ? { ...a, z, q: 0 } : a)) });
export const mudarCarga = (mol, id, passo) => ({ ...mol, atomos: mol.atomos.map(a => (a.id === id ? { ...a, q: Math.max(-4, Math.min(4, a.q + passo)) } : a)) });
export const moverAtomo = (mol, id, p) => ({ ...mol, atomos: mol.atomos.map(a => (a.id === id ? { ...a, p } : a)) });

export const apagarAtomo = (mol, id) => ({
  atomos: mol.atomos.filter(a => a.id !== id),
  ligacoes: mol.ligacoes.filter(l => l.a !== id && l.b !== id)
});

// ============================================================================
// AJUSTAR: distância (2 átomos), ângulo (3) ou diedro (4), como na régua do WebMO
// ============================================================================
const TIPOS = {
  2: { nome: 'Distância', unidade: 'Å', falada: 'angstroms', medir: distancia, min: 0.5, max: 10, passo: 0.01 },
  3: { nome: 'Ângulo', unidade: '°', falada: 'graus', medir: angulo, min: 1, max: 180, passo: 1 },
  4: { nome: 'Ângulo diedro', unidade: '°', falada: 'graus', medir: diedro, min: -180, max: 180, passo: 1 }
};

/** Medida entre os átomos escolhidos, na ordem em que foram tocados; null com menos de 2. */
export function medir(mol, ids) {
  const tipo = TIPOS[ids.length];
  if (!tipo) return null;
  return { ...tipo, valor: tipo.medir(...ids.map(id => atomoPorId(mol, id).p)) };
}

/** Muda a medida movendo o último átomo e tudo o que está ligado depois dele. */
export function ajustarMedida(mol, ids, valor) {
  const { valor: atual } = medir(mol, ids);
  const p = ids.map(id => atomoPorId(mol, id).p);
  const ultimo = ids[ids.length - 1];
  const anterior = ids[ids.length - 2];
  // Só o lado do último átomo se move: a molécula é "cortada" na ligação com o anterior.
  const viz = vizinhos(definirLigacao(mol, anterior, ultimo, 0));
  const lado = alcancar(viz, ultimo);
  if (ids.slice(0, -1).some(id => lado.has(id))) {
    throw new Error('Estes átomos fazem parte do mesmo anel. Para mudar um anel, arraste um átomo ou use "Arrumar geometria".');
  }
  let mover;
  if (ids.length === 2) {
    const passo = vezes(unitario(sub(p[1], p[0])), valor - atual);
    mover = (q) => soma(q, passo);
  } else if (ids.length === 3) {
    const normal = vetorial(sub(p[0], p[1]), sub(p[2], p[1]));
    const eixo = norma(normal) > 1e-6 ? unitario(normal) : perpendicular(sub(p[2], p[1]));
    mover = (q) => girar(q, p[1], eixo, valor - atual);
  } else {
    if ([angulo(p[0], p[1], p[2]), angulo(p[1], p[2], p[3])].some(a => Math.sin(a * GRAU) < 0.02)) throw new Error('Três destes átomos estão em linha reta: o ângulo diedro não existe.');
    mover = (q) => girar(q, p[2], unitario(sub(p[2], p[1])), valor - atual);
  }
  return { ...mol, atomos: mol.atomos.map(a => (lado.has(a.id) ? { ...a, p: mover(a.p) } : a)) };
}

/** Confere uma molécula guardada no navegador; qualquer coisa estranha vira molécula vazia. */
export function moleculaValida(m) {
  try {
    const ids = new Set(m.atomos.map(a => a.id));
    const ok = ids.size === m.atomos.length && m.atomos.length <= MAX_ATOMOS
      && m.atomos.every(a => Number.isInteger(a.id) && Number.isInteger(a.z) && a.z >= 1 && a.z <= 118 && Number.isInteger(a.q) && a.p.length === 3 && a.p.every(Number.isFinite))
      && m.ligacoes.every(l => ids.has(l.a) && ids.has(l.b) && l.a !== l.b && [1, 2, 3].includes(l.o));
    return ok ? m : VAZIA;
  } catch { return VAZIA; }
}
