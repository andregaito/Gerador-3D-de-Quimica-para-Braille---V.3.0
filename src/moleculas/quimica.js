import { elemento, zDoSimbolo } from './elementos';

// ============================================================================
// REGRAS QUÍMICAS DO GERADOR DE MOLÉCULAS
//
// Molécula = { atomos: [{ id, z, q, p: [x, y, z] }], ligacoes: [{ a, b, o }] }
// z = número atômico, q = carga formal, p = posição em Å, o = ordem (1 a 3),
// a e b = ids dos átomos.
// ============================================================================

export const MAX_ATOMOS = 150;

/** Vizinhos de cada átomo: Map id -> [{ id, o }]. */
export function vizinhos(mol) {
  const mapa = new Map(mol.atomos.map(a => [a.id, []]));
  mol.ligacoes.forEach(({ a, b, o }) => { mapa.get(a).push({ id: b, o }); mapa.get(b).push({ id: a, o }); });
  return mapa;
}

// Elementos que recebem hidrogênios sozinhos (os metais não).
const COM_HIDROGENIO = new Set([1, 5, 6, 7, 8, 9, 14, 15, 16, 17, 32, 33, 34, 35, 52, 53]);

/** Quantos hidrogênios faltam para completar a valência do átomo. */
export function hidrogeniosFaltando(atomo, somaOrdens) {
  const { valencia: v, periodo } = elemento(atomo.z);
  if (!COM_HIDROGENIO.has(atomo.z) || atomo.radical) return 0;
  let alvo;
  if (atomo.z === 1) alvo = atomo.q ? 0 : 1;
  else if (v === 3) alvo = 3 - atomo.q; // BH4-: quatro ligações
  else if (v === 4) alvo = 4 - Math.abs(atomo.q);
  else alvo = 8 - v + atomo.q; // NH4+: quatro; OH-: uma
  // Fósforo, enxofre e os de baixo expandem a camada: 3 ou 5; 2, 4 ou 6 ligações.
  if ((v === 5 || v === 6) && periodo >= 3) while (alvo < somaOrdens && alvo + 2 <= v + atomo.q) alvo += 2;
  return Math.max(0, alvo - somaOrdens);
}

const ALCALINOS = new Set([3, 11, 19, 37, 55]);

// Quantas ligações o átomo faz sozinho, sem ceder um par de elétrons.
const LIGACOES_USUAIS = { 4: q => 4 - Math.abs(q), 5: q => 3 + q, 6: q => 2 + q, 7: q => 1 + q };

/** Ligações coordenadas: as que passam da conta do átomo por ele estar preso a um metal dos blocos d ou f (H₂O e Cl⁻ no cobalto). */
function coordenadas(atomo, ligados, porId) {
  const usuais = LIGACOES_USUAIS[elemento(atomo.z).valencia]?.(atomo.q);
  if (usuais === undefined) return 0;
  const metais = ligados.filter(l => elemento(porId.get(l.id).z).valencia === null).length;
  return Math.min(metais, Math.max(0, ligados.reduce((s, l) => s + l.o, 0) - usuais));
}

/** N comum a um anel de 4 e a outro anel, como nas penicilinas: a tensão não deixa o átomo ficar plano. */
function naPontaDoAnelDeQuatro(id, viz) {
  const ligados = viz.get(id).map(l => l.id);
  const comuns = (a, b) => viz.get(a).some(x => x.id !== id && viz.get(b).some(y => y.id === x.id));
  const par = ligados.flatMap((a, i) => ligados.slice(i + 1).map(b => [a, b])).find(([a, b]) => comuns(a, b));
  if (!par) return false;
  // O terceiro vizinho volta ao anel de 4 sem passar pelo N?
  const vistos = new Set([id, ligados.find(x => !par.includes(x))]);
  const fila = [...vistos].slice(1);
  while (fila.length) for (const { id: v } of viz.get(fila.pop())) { if (par.includes(v)) return true; if (!vistos.has(v)) { vistos.add(v); fila.push(v); } }
  return false;
}

/**
 * O que há em volta de cada átomo (teoria VSEPR): Map id -> { n, pares, ordens, cedidas, dupla, plano }.
 * n = átomos ligados; pares = pares de elétrons isolados que ocupam lugar;
 * cedidas = ligações coordenadas, em que o átomo entra com os dois elétrons.
 */
export function dominios(mol, viz = vizinhos(mol)) {
  const porId = new Map(mol.atomos.map(a => [a.id, a]));
  const mapa = new Map();
  mol.atomos.forEach(a => {
    const ligados = viz.get(a.id);
    const ordens = ligados.reduce((s, l) => s + l.o, 0);
    const { valencia: v } = elemento(a.z);
    const cedidas = coordenadas(a, ligados, porId);
    const livres = v === null || a.z <= 2 ? 0 : Math.max(0, v - a.q - ordens - cedidas);
    // Um elétron sozinho também ocupa lugar no nitrogênio do NO2, mas não no radical CH3.
    const pares = v >= 5 ? Math.ceil(livres / 2) : Math.floor(livres / 2);
    mapa.set(a.id, { n: ligados.length, pares, ordens, cedidas, dupla: ligados.some(l => l.o > 1), plano: false });
  });
  // Hidróxidos dos metais alcalinos (NaOH) são lineares: a ligação é iônica.
  mol.atomos.forEach(a => {
    const ligados = viz.get(a.id).map(l => porId.get(l.id).z);
    if (a.z === 8 && ligados.length === 2 && ligados.includes(1) && ligados.some(z => ALCALINOS.has(z))) mapa.get(a.id).pares = 0;
  });
  // Metais d⁸ (Pd, Pt e Au³⁺) e o Cu²⁺ com quatro vizinhos formam um quadrado plano; `pares` faz esse papel.
  mol.atomos.forEach(a => { const d = mapa.get(a.id); if (d.n === 4 && (a.z === 46 || a.z === 78 || (a.z === 79 && a.q === 3) || (a.z === 29 && a.q === 2))) d.pares = 2; });
  // Água presa a um metal: o oxigênio fica quase plano.
  mapa.forEach(d => { if (d.cedidas && d.n === 3 && d.pares === 1) { d.plano = true; d.pares = 0; } });
  // Nitrogênio ao lado de C=O, C=C...: o par isolado entra na ressonância e o átomo fica plano.
  mol.atomos.forEach(a => {
    const d = mapa.get(a.id);
    if (a.z !== 7 || d.pares !== 1 || d.n !== 3 || naPontaDoAnelDeQuatro(a.id, viz)) return;
    if (viz.get(a.id).some(l => porId.get(l.id).z === 6 && mapa.get(l.id).dupla && mapa.get(l.id).n === 3)) { d.plano = true; d.pares = 0; }
  });
  return mapa;
}

const GEOMETRIAS = {
  '2,0': 'linear', '3,0': 'trigonal plana', '2,1': 'angular', '4,0': 'tetraédrica', '3,1': 'piramidal trigonal', '2,2': 'angular',
  '5,0': 'bipirâmide trigonal', '4,1': 'gangorra', '3,2': 'em forma de T', '2,3': 'linear',
  '6,0': 'octaédrica', '5,1': 'pirâmide de base quadrada', '4,2': 'quadrado planar', '7,0': 'bipirâmide pentagonal'
};

/** Nome da geometria em volta do átomo; null com menos de dois vizinhos. */
export const nomeDaGeometria = (d) => GEOMETRIAS[`${d.n},${d.pares}`] ?? null;

// Comprimentos médios medidos (Å) das ligações mais comuns; as outras saem da
// soma dos raios covalentes. Chave: símbolos em ordem alfabética + ordem.
const COMPRIMENTOS = {
  CC1: 1.53, CC2: 1.34, CC3: 1.20, CH1: 1.09, CN1: 1.47, CN2: 1.28, CN3: 1.16, CO1: 1.43, CO2: 1.21, CO3: 1.13,
  HO1: 0.96, HN1: 1.01, HS1: 1.34, HH1: 0.74, FH1: 0.92, ClH1: 1.27, BrH1: 1.41, HI1: 1.61, HP1: 1.42, HSi1: 1.48, BH1: 1.19,
  CF1: 1.35, CCl1: 1.77, BrC1: 1.94, CI1: 2.14, CS1: 1.82, CS2: 1.56, NN1: 1.45, NN2: 1.25, NN3: 1.10, NO1: 1.40, NO2: 1.21,
  OO1: 1.45, OO2: 1.21, OS1: 1.57, OS2: 1.43, OP1: 1.60, OP2: 1.48, FF1: 1.42, ClCl1: 1.99, BrBr1: 2.28, II1: 2.67, BF1: 1.31, ClP1: 2.04, FS1: 1.56,
  ClCo1: 2.27, CoO1: 2.09, FeO1: 2.01, NaO1: 1.95,
  ClNa1: 2.36, ClK1: 2.67, FNa1: 1.93, IK1: 3.05, HLi1: 1.60, KO1: 2.20, LiO1: 1.58, MgO1: 1.77, CaO1: 2.03, BaO1: 2.20, CaO2: 1.82, MgO2: 1.75, AlO1: 1.70,
  ClMg1: 2.18, CaCl1: 2.48, AlCl1: 2.06, ClFe1: 2.14, AgCl1: 2.28, BeCl1: 1.80, ClO1: 1.69, ClO2: 1.42, CrO1: 1.77, CrO2: 1.60, MnO1: 1.80, MnO2: 1.60, OSi1: 1.63, BO1: 1.36,
  FXe1: 1.96, BrF1: 1.75, FI1: 1.83, FN1: 1.37, PP1: 2.21, SS1: 2.05, PS1: 2.07, PS2: 1.90, CSi1: 1.86, CoN1: 1.97, CuN1: 2.03, AgN1: 2.12, NPt1: 2.05, ClPt1: 2.33, CNi1: 1.84, CFe1: 1.92
};

export function comprimentoIdeal(z1, z2, ordem) {
  const [a, b] = [elemento(z1), elemento(z2)];
  return COMPRIMENTOS[[a.simbolo, b.simbolo].sort().join('') + ordem] ?? a.raios[ordem - 1] + b.raios[ordem - 1];
}

const trocarAlgarismos = (n, lista) => String(n).replace(/\d/g, d => lista[d]);
export const textoCarga = (q) => (q === 0 ? '' : `${Math.abs(q) > 1 ? trocarAlgarismos(Math.abs(q), '⁰¹²³⁴⁵⁶⁷⁸⁹') : ''}${q > 0 ? '⁺' : '⁻'}`);

/** "Ca(OH)2" vira "CaH2O2": os símbolos em ordem alfabética, com as quantidades somadas. */
function chaveDeHill(formula) {
  const conta = {};
  const somar = (texto, vezes) => [...texto.matchAll(/([A-Z][a-z]?)(\d*)/g)].forEach(([, s, n]) => { conta[s] = (conta[s] ?? 0) + (Number(n) || 1) * vezes; });
  somar(formula.replace(/\((.*?)\)(\d)/g, (_, dentro, n) => { somar(dentro, Number(n)); return ''; }), 1);
  return Object.keys(conta).sort().map(s => s + (conta[s] > 1 ? conta[s] : '')).join('');
}

// Inorgânicas que os livros escrevem fora da ordem de Hill (H₃N, ClH, H₂O₄S...).
const USUAIS = Object.fromEntries(['NH3', 'NH4', 'NaOH', 'KOH', 'HCl', 'HF', 'HBr', 'HI', 'SO2', 'SO3', 'SF4', 'SF6', 'H2SO4', 'H2SO3', 'H3PO4', 'PCl3', 'PCl5', 'ClF3', 'XeF4', 'XeF2', 'NO2', 'NaCl', 'CoCl4', 'OH', 'SO4', 'PO4',
  'HCN', 'HClO', 'HClO2', 'HClO3', 'HClO4', 'HNO2', 'H3PO3', 'H3PO2', 'H3BO3', 'H2CrO4', 'LiOH', 'Ca(OH)2', 'Mg(OH)2', 'Ba(OH)2', 'Al(OH)3', 'Fe(OH)3', 'N2H4',
  'KCl', 'NaF', 'KI', 'MgCl2', 'FeCl3', 'NaHCO3', 'Na2CO3', 'CaCO3', 'CaSO4', 'BaSO4', 'NaNO3', 'NaClO', 'K2Cr2O7', 'SiO2', 'TiO2', 'P4O10', 'LiH', 'PH3', 'NF3', 'IF7']
  .map(f => [chaveDeHill(f), f]));

/** Fórmula usual ou, sem uma conhecida, na ordem de Hill (C, H e o resto em ordem alfabética), massa molar e carga de um grupo de átomos. */
function resumoDos(atomos) {
  const contagem = new Map();
  let massa = 0; let carga = 0;
  atomos.forEach(a => {
    const e = elemento(a.z);
    contagem.set(e.simbolo, (contagem.get(e.simbolo) || 0) + 1);
    massa += e.massa; carga += a.q;
  });
  const peso = (s) => (!contagem.has('C') ? 0 : s === 'C' ? 0 : s === 'H' ? 1 : 2);
  const simbolos = [...contagem.keys()].sort((s, t) => peso(s) - peso(t) || (s < t ? -1 : 1));
  const hill = simbolos.map(s => s + (contagem.get(s) > 1 ? contagem.get(s) : '')).join('');
  const formulaSimples = USUAIS[hill] ?? hill;
  return { formula: trocarAlgarismos(formulaSimples, '₀₁₂₃₄₅₆₇₈₉') + textoCarga(carga), formulaSimples, massa, carga };
}

/** As moléculas soltas do desenho: cada uma é { atomos, ligacoes }. */
export function separar(mol) {
  const viz = vizinhos(mol);
  const vistos = new Set();
  return mol.atomos.filter(({ id }) => !vistos.has(id)).flatMap(({ id }) => {
    if (vistos.has(id)) return [];
    const ids = alcancar(viz, id);
    ids.forEach(i => vistos.add(i));
    return [{ atomos: mol.atomos.filter(a => ids.has(a.id)), ligacoes: mol.ligacoes.filter(l => ids.has(l.a)) }];
  });
}

/**
 * Fórmula, massa molar e carga do desenho todo. Com várias moléculas soltas,
 * `moleculas` traz uma linha por fórmula, com a quantidade, e as fórmulas
 * aparecem lado a lado ("3 H₂ + N₂" e "3H2_N2"), e não somadas ("H₆N₂").
 */
export function resumo(mol) {
  const pedacos = separar(mol).map(p => resumoDos(p.atomos));
  const porFormula = new Map();
  pedacos.forEach(p => porFormula.set(p.formula, { ...p, quantidade: (porFormula.get(p.formula)?.quantidade ?? 0) + 1 }));
  const moleculas = [...porFormula.values()].sort((a, b) => (a.formula < b.formula ? -1 : 1));
  const total = { ...resumoDos(mol.atomos), pedacos: pedacos.length, moleculas };
  if (pedacos.length < 2) return total;
  const lado = (campo, espaco, juncao) => moleculas.map(m => (m.quantidade > 1 ? m.quantidade + espaco : '') + m[campo]).join(juncao);
  return { ...total, formula: lado('formula', ' ', ' + '), formulaSimples: lado('formulaSimples', '', '_') };
}

/**
 * Marca de cada átomo (Map id -> texto), igual só nos que ocupam lugares iguais na molécula,
 * como os seis carbonos do benzeno. Não depende da ordem nem da posição dos átomos, e os dois
 * jeitos de desenhar as duplas de um anel aromático valem o mesmo.
 */
export function marcasDosAtomos(mol, viz = vizinhos(mol)) {
  const { aromaticas } = ligacoesDosAneis(mol, viz);
  let marca = new Map(mol.atomos.map(a => [a.id, `${a.z},${a.q}`]));
  // Cada volta junta à marca do átomo as dos vizinhos, até não separar mais nenhum; os números deixam as marcas curtas.
  for (let diferentes = 0; ;) {
    marca = new Map(mol.atomos.map(({ id }) => [id, resumir(`${marca.get(id)}(${viz.get(id).map(l => (aromaticas.has(`${id} ${l.id}`) ? 'a' : l.o) + marca.get(l.id)).sort().join()})`)]));
    const agora = new Set(marca.values()).size;
    if (agora === diferentes) return marca;
    diferentes = agora;
  }
}

/**
 * As moléculas do desenho sem repetir as iguais: [{ nome, mol }]. Iguais são as que têm
 * os mesmos átomos com as mesmas ligações; isômeros ganham um número: "C₂H₆O (1)".
 */
export function moleculasDiferentes(mol) {
  const vistas = new Map();
  separar(mol).forEach(p => {
    const marca = marcasDosAtomos(p);
    const { formula } = resumoDos(p.atomos);
    const chave = `${formula} ${[...marca.values()].sort().join()}`;
    if (!vistas.has(chave)) vistas.set(chave, { nome: formula, mol: p });
  });
  const lista = [...vistas.values()].sort((a, b) => (a.nome < b.nome ? -1 : a.nome > b.nome ? 1 : 0));
  return lista.map(m => {
    const iguais = lista.filter(o => o.nome === m.nome);
    return iguais.length > 1 ? { ...m, nome: `${m.nome} (${iguais.indexOf(m) + 1})` } : m;
  });
}

/** Resumo curto de um texto (FNV-1a). */
const resumir = (texto) => { let h = 2166136261; for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };

/** Ids ligados a `inicio`, sem passar pelos que já estão em `vistos` (que é preenchido). */
export function alcancar(viz, inicio, vistos = new Set()) {
  const pilha = [inicio];
  vistos.add(inicio);
  while (pilha.length) {
    viz.get(pilha.pop()).forEach(({ id }) => { if (!vistos.has(id)) { vistos.add(id); pilha.push(id); } });
  }
  return vistos;
}

export const NOMES_ORDEM = ['', 'simples', 'dupla', 'tripla'];

/** Rótulo de cada átomo para as listas e o leitor de tela: "C1", "C2", "O1"... */
export function rotulos(mol) {
  const contagem = {};
  return new Map(mol.atomos.map(a => {
    const s = elemento(a.z).simbolo;
    contagem[s] = (contagem[s] || 0) + 1;
    return [a.id, `${s}${contagem[s]}`];
  }));
}

/**
 * Lê um SMILES simples (sem átomos aromáticos em minúsculas; as marcas de isomeria são
 * puladas). "[N.]" é um radical, e o ponto separa partes que não estão ligadas, como as
 * camadas do grafite. Usado nos modelos prontos.
 */
export function lerSmiles(texto) {
  const atomos = []; const ligacoes = [];
  const pilha = []; const aneis = new Map();
  let anterior = null; let ordem = 1;
  for (const [t] of texto.matchAll(/\[[A-Z][a-z]?@*H?(?:[+-]\d?)?\.?\]|Cl|Br|[A-Z]|[()=#.]|%\d\d|\d/g)) {
    if (t === '.') anterior = null;
    else if (t === '(') pilha.push(anterior);
    else if (t === ')') anterior = pilha.pop();
    else if (t === '=') ordem = 2;
    else if (t === '#') ordem = 3;
    else if (/^%?\d+$/.test(t)) {
      const abertura = aneis.get(t);
      if (abertura) { ligacoes.push({ a: abertura.id, b: anterior, o: Math.max(abertura.ordem, ordem) }); aneis.delete(t); } else aneis.set(t, { id: anterior, ordem });
      ordem = 1;
    } else {
      const [, simbolo, sinal, n] = t.match(/^\[?([A-Z][a-z]?)@*H?([+-])?(\d)?\.?\]?$/);
      const id = atomos.length + 1;
      atomos.push({ id, z: zDoSimbolo(simbolo), q: sinal ? Number(`${sinal}${n || 1}`) : 0, p: [0, 0, 0], ...(t.includes('.') && { radical: true }) });
      if (anterior !== null) ligacoes.push({ a: anterior, b: id, o: ordem });
      anterior = id; ordem = 1;
    }
  }
  return { atomos, ligacoes };
}

/** Anéis de 5 e 6 átomos, como listas de ids na ordem do anel. */
export function aneisPequenos(mol, viz = vizinhos(mol)) {
  const achados = new Map();
  const visitar = (caminho) => viz.get(caminho[caminho.length - 1]).forEach(({ id }) => {
    if (id === caminho[0] && caminho.length >= 5) {
      const chave = [...caminho].sort((x, y) => x - y).join(' ');
      if (!achados.has(chave)) achados.set(chave, caminho);
    } else if (id > caminho[0] && caminho.length < 6 && !caminho.includes(id)) visitar([...caminho, id]);
  });
  mol.atomos.forEach(a => { if (viz.get(a.id).length > 1) visitar([a.id]); });
  return [...achados.values()];
}

/** Ligações dentro de anéis de 5 e 6 átomos e, delas, as aromáticas: conjuntos de "a b", nos dois sentidos. */
export function ligacoesDosAneis(mol, viz = vizinhos(mol)) {
  const aneis = aneisPequenos(mol, viz);
  const lados = (r) => r.flatMap((x, i) => { const y = r[(i + 1) % r.length]; return [`${x} ${y}`, `${y} ${x}`]; });
  const emAnel = new Set(aneis.flatMap(lados));
  // Anéis aromáticos: seis átomos, cada um com uma dupla dentro de algum anel do mesmo tipo.
  const aromaticas = new Set(aneis.filter(r => r.length === 6 && r.every(x => viz.get(x).some(l => l.o === 2 && emAnel.has(`${x} ${l.id}`)))).flatMap(lados));
  return { emAnel, aromaticas };
}

/** Átomos com mais ligações do que o usual: [{ id, ordens, maximo }]. Só avisa, não impede. */
export function valenciasExcedidas(mol) {
  const dom = dominios(mol);
  const maximos = { 1: () => 1, 5: q => 3 - q, 6: q => 4 - Math.abs(q), 7: () => 4, 8: q => 2 + q, 9: q => 1 + q };
  return mol.atomos.flatMap(a => {
    const maximo = maximos[a.z]?.(a.q);
    const ordens = dom.get(a.id).ordens - dom.get(a.id).cedidas;
    return maximo !== undefined && ordens > maximo ? [{ id: a.id, ordens, maximo: Math.max(0, maximo) }] : [];
  });
}
