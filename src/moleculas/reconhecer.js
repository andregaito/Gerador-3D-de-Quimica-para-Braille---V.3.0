import { modelosComFormula } from './busca';
import { elemento } from './elementos';
import { grafoCompleto, montarModelo } from './modelos';
import { alcancar, marcasDosAtomos, resumo, vizinhos } from './quimica';
import { escalar, sub, unitario, vetorial, vezes } from './vetores';

// ============================================================================
// QUE MOLÉCULA DA LISTA É ESTA?
//
// A resposta sai do próprio desenho: átomos, ligações e isomeria. Por isso ela
// não se perde ao arrumar, desfazer ou recarregar a página, e vale também para
// a molécula montada à mão.
// ============================================================================

const sinal = (x, minimo) => (Math.abs(x) < minimo ? 0 : Math.sign(x));
const juntar = (marcas) => [...marcas.values()].sort().join();

/**
 * O que diferencia dois isômeros com as mesmas ligações, em um texto que não depende da ordem
 * dos átomos: ligantes opostos em volta de um metal (cisplatina) e, com `lados`, centros
 * quirais e duplas cis ou trans. Fica vazio na molécula que não tem nada disso.
 */
function isomeria(mol, marcas, lados) {
  const viz = vizinhos(mol);
  const porId = new Map(mol.atomos.map(a => [a.id, a]));
  const rumo = (de, ate) => unitario(sub(porId.get(ate).p, porId.get(de).p));
  /** Vizinhos na ordem das marcas; null se dois forem iguais, porque aí não há isômero. */
  const emOrdem = (id, menos) => {
    const v = viz.get(id).map(l => l.id).filter(x => x !== menos).sort((a, b) => (marcas.get(a) < marcas.get(b) ? -1 : 1));
    return v.some((x, i) => i && marcas.get(x) === marcas.get(v[i - 1])) ? null : v;
  };
  const metais = mol.atomos.filter(a => elemento(a.z).valencia === null).flatMap(({ id }) => {
    const v = viz.get(id).map(l => l.id);
    if (new Set(v.map(x => marcas.get(x))).size < 2) return [];
    return v.flatMap((a, i) => v.slice(i + 1).filter(b => escalar(rumo(id, a), rumo(id, b)) < -0.7).map(b => `${marcas.get(id)}:${[marcas.get(a), marcas.get(b)].sort().join('-')}`));
  });
  if (!lados) return metais.sort().join();

  const centros = mol.atomos.flatMap(({ id }) => {
    const v = emOrdem(id);
    if (v?.length !== 4) return [];
    const [a, b, c, d] = v.map(x => rumo(id, x));
    return [`${marcas.get(id)}:${sinal(escalar(sub(b, a), vetorial(sub(c, a), sub(d, a))), 0.3)}`];
  });
  const duplas = mol.ligacoes.filter(l => l.o === 2).flatMap(({ a, b }) => {
    const [x, y] = [emOrdem(a, b)?.[0], emOrdem(b, a)?.[0]];
    if (!x || !y || alcancar(viz, x, new Set([a])).has(b)) return []; // em um anel não há cis e trans
    const eixo = rumo(a, b);
    const deLado = (v) => unitario(sub(v, vezes(eixo, escalar(v, eixo))));
    return [`${[marcas.get(a), marcas.get(b)].sort().join('=')}:${sinal(escalar(deLado(rumo(a, x)), deLado(rumo(b, y))), 0.2)}`];
  });
  return [...metais, ...centros, ...duplas].sort().join();
}

const temLados = (m) => /[@/\\]/.test(m.smiles); // marcas de isomeria do SMILES
// "Alanina (L-alanina)" é só um dos lados do espelho; "Ibuprofeno" são os dois.
const umLadoSo = (m) => /\b[DL]-/.test(m.nome);
const espelhar = (mol) => ({ ...mol, atomos: mol.atomos.map(a => ({ ...a, p: [-a.p[0], a.p[1], a.p[2]] })) });

const ligacoesPorId = new Map();
const isomeriaPorId = new Map();
const guardar = (mapa, id, calcular) => { if (!mapa.has(id)) mapa.set(id, calcular()); return mapa.get(id); };

/** Id da molécula pronta igual à do desenho, ou null. */
export function reconhecerModelo(mol) {
  if (!mol.atomos.length) return null;
  const { formula } = resumo(mol);
  const candidatos = modelosComFormula().filter(m => m.formula === formula);
  if (!candidatos.length) return null;
  const marcas = marcasDosAtomos(mol);
  const ligacoes = juntar(marcas);
  const achado = candidatos.find(m => {
    if (guardar(ligacoesPorId, m.id, () => juntar(marcasDosAtomos(grafoCompleto(m.smiles)))) !== ligacoes) return false;
    const comLados = temLados(m);
    const minha = isomeria(mol, marcas, comLados);
    if (!minha && !comLados) return true;
    const dela = guardar(isomeriaPorId, m.id, () => { const pronta = montarModelo(m.id); return isomeria(pronta, marcasDosAtomos(pronta), comLados); });
    return minha === dela || (!umLadoSo(m) && isomeria(espelhar(mol), marcas, comLados) === dela);
  });
  return achado?.id ?? null;
}
