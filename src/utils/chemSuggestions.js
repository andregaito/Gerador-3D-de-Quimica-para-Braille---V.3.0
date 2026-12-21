// ============================================================================
// CORRETOR DE FÓRMULAS (sugestões na caixa de fórmula do Gerador Braille)
//
// Usa o mesmo analisador do tradutor Braille (formulaQuimica.js) e regras de
// carga, em vez de uma lista fixa de casos:
//   1. Íon de um elemento com carga incomum (Na2+ -> Na+) ou mal escrita (Fe+2 -> Fe2+).
//   2. Composto iônico com cargas que não se anulam (NaCl2 -> NaCl, CaCl -> CaCl2,
//      AlO -> Al2O3, NaSO4 -> Na2SO4, Ca(OH) -> Ca(OH)2).
//   3. Alguns erros clássicos de substâncias moleculares (CO3 -> CO/CO2, SO -> SO2/SO3).
// Sugestão original do colaborador David Fiocchi (issue #17).
// ============================================================================
import { analisarEspecie, contarAtomos } from './formulaQuimica';

// Cargas mais comuns dos cátions e ânions de um elemento (ensino médio).
const CARGAS_CATIONS = {
  H: [1], Li: [1], Na: [1], K: [1], Rb: [1], Cs: [1], Ag: [1],
  Be: [2], Mg: [2], Ca: [2], Sr: [2], Ba: [2], Zn: [2], Cd: [2], Ra: [2],
  Al: [3], Ga: [3], Bi: [3],
  Fe: [2, 3], Cu: [1, 2], Co: [2, 3], Ni: [2, 3], Mn: [2, 4, 7], Cr: [2, 3, 6], Pb: [2, 4], Sn: [2, 4],
  Hg: [1, 2], Au: [1, 3], Ti: [4]
};
const CARGAS_ANIONS = { F: [-1], Cl: [-1], Br: [-1], I: [-1], O: [-2, -1], S: [-2], N: [-3], P: [-3], H: [-1] };

// Íons de vários átomos mais usados, com a carga.
const ANIONS_POLIATOMICOS = [
  ['OH', -1], ['NO3', -1], ['NO2', -1], ['HCO3', -1], ['HSO4', -1], ['H2PO4', -1], ['ClO', -1], ['ClO2', -1],
  ['ClO3', -1], ['ClO4', -1], ['MnO4', -1], ['CN', -1], ['SCN', -1], ['CH3COO', -1],
  ['SO4', -2], ['SO3', -2], ['CO3', -2], ['HPO4', -2], ['CrO4', -2], ['Cr2O7', -2], ['S2O3', -2], ['C2O4', -2],
  ['PO4', -3]
];

// Erros clássicos de substâncias moleculares, que a regra de cargas não pega.
const MOLECULARES = { CO3: ['CO', 'CO2'], SO: ['SO2', 'SO3'], NO4: ['NO2', 'N2O4'], H2O3: ['H2O', 'H2O2'] };

const ehMetalOuH = (el) => CARGAS_CATIONS[el] !== undefined;

/** Divide "Ca(OH)2" em cátion "Ca" (1) + ânion "OH" (2). Só para compostos binários/ternários simples. */
function dividirCationAnion(especie) {
  const partes = especie.partes;
  if (partes[0]?.tipo !== 'elemento' && partes[0]?.tipo !== 'abre') return null;
  // NH4 como cátion
  let i; let cation; let nCation = 1;
  const simples = (k) => partes.slice(k).map(p => (p.tipo === 'elemento' ? p.simbolo : p.tipo === 'indice' ? p.valor : p.char)).join('');
  if (partes[0].simbolo === 'N' && partes[1]?.simbolo === 'H' && partes[2]?.valor === '4') { cation = 'NH4'; i = 3; }
  else if (partes[0].tipo === 'abre' && simples(0).startsWith('(NH4)')) { cation = 'NH4'; i = 5; }
  else if (ehMetalOuH(partes[0].simbolo)) {
    cation = partes[0].simbolo; i = 1;
    if (partes[1]?.tipo === 'indice') { nCation = parseInt(partes[1].valor, 10); i = 2; }
  } else return null;
  if (cation === 'NH4' && partes[i]?.tipo === 'indice') { nCation = parseInt(partes[i].valor, 10); i++; }

  // Ânion: elemento simples (Cl, Cl2), grupo entre parênteses (OH)2 ou poliatômico sem parênteses (SO4).
  const resto = partes.slice(i);
  if (!resto.length) return null;
  let anion; let nAnion = 1;
  if (resto[0].tipo === 'abre') {
    const fecha = resto.findIndex(p => p.tipo === 'fecha');
    if (fecha !== resto.length - 1 && !(fecha === resto.length - 2 && resto[resto.length - 1].tipo === 'indice')) return null;
    anion = resto.slice(1, fecha).map(p => (p.tipo === 'elemento' ? p.simbolo : p.valor)).join('');
    if (resto[fecha + 1]) nAnion = parseInt(resto[fecha + 1].valor, 10);
  } else {
    anion = resto.map(p => (p.tipo === 'elemento' ? p.simbolo : p.tipo === 'indice' ? p.valor : p.char)).join('');
    // Elemento com índice no fim: Cl2, O3 -> ânion monoatômico com quantidade.
    const m = anion.match(/^([A-Z][a-z]?)(\d+)$/);
    if (m && CARGAS_ANIONS[m[1]]) { anion = m[1]; nAnion = parseInt(m[2], 10); }
  }
  const poli = ANIONS_POLIATOMICOS.find(([f]) => f === anion);
  let cargasAnion = poli ? [poli[1]] : CARGAS_ANIONS[anion];
  // Peróxido (O₂²⁻): oxigênio com carga -1 só aparece aos pares.
  if (anion === 'O' && nAnion % 2 !== 0) cargasAnion = [-2];
  if (!cargasAnion) return null;
  const cargasCation = cation === 'NH4' ? [1] : CARGAS_CATIONS[cation];
  if (cation === 'H' && cargasAnion.includes(-1) && anion === 'H') return null;
  return { cation, nCation, anion, nAnion, cargasCation, cargasAnion, poliatomico: !!poli };
}

const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a));
const montar = (cation, nc, anion, na, poliatomico) => {
  const c = cation === 'NH4' && nc > 1 ? `(NH4)${nc}` : `${cation}${nc > 1 ? nc : ''}`;
  const a = poliatomico && na > 1 ? `(${anion})${na}` : `${anion}${na > 1 ? na : ''}`;
  return c + a;
};

/** Composto iônico neutro com as cargas que não se anulam: devolve as fórmulas corretas. */
function sugerirBalanco(especie, texto) {
  const d = dividirCationAnion(especie);
  if (!d) return null;
  const { cation, nCation, anion, nAnion, cargasCation, cargasAnion, poliatomico } = d;
  // Mistura de cargas (Fe3O4 = Fe²⁺ + 2 Fe³⁺): aceita qualquer soma possível.
  const somasCation = new Set([0]);
  for (let k = 0; k < nCation; k++) {
    const atuais = [...somasCation]; somasCation.clear();
    atuais.forEach(s => cargasCation.forEach(c => somasCation.add(s + c)));
  }
  const fecha = cargasAnion.some(ca => somasCation.has(-ca * nAnion));
  if (fecha) return null;
  const sugestoes = [];
  cargasCation.forEach(cc => {
    const ca = Math.abs(cargasAnion[0]);
    const g = mdc(cc, ca);
    const f = montar(cation, ca / g, anion, cc / g, poliatomico);
    if (!sugestoes.includes(f) && f !== texto) sugestoes.push(f);
  });
  return sugestoes.length ? sugestoes.slice(0, 3) : null;
}

export const checarSugestaoQuimica = (texto) => {
  const limpo = (texto || '').trim();
  if (!limpo || limpo.length < 2 || /\s/.test(limpo)) return null;

  if (MOLECULARES[limpo]) {
    return { mensagem: 'A proporção mais comum para esta substância é diferente.', sugestoes: MOLECULARES[limpo] };
  }

  // Carga com o sinal antes do número (Fe+2): a IUPAC escreve o número antes do sinal (Fe2+).
  const sinalAntes = limpo.match(/^([A-Z][a-z]?)([+-])(\d)$/);
  if (sinalAntes) {
    return { mensagem: 'A convenção da IUPAC recomenda colocar o número antes do sinal na carga do íon.', sugestoes: [`${sinalAntes[1]}${sinalAntes[3] === '1' ? '' : sinalAntes[3]}${sinalAntes[2]}`] };
  }
  // Carga unitária com o 1 escrito (Na1+)
  const umEscrito = limpo.match(/^([A-Z][a-z]?)1([+-])$/);
  if (umEscrito) {
    return { mensagem: 'Na grafia química padrão, o número 1 na carga unitária é omitido.', sugestoes: [`${umEscrito[1]}${umEscrito[2]}`] };
  }

  const especie = analisarEspecie(limpo);
  if (!especie || especie.coeficiente) return null;

  // Íon de um elemento só (Na2+, Cl2-): confere se é uma carga comum.
  if (especie.carga && especie.elementos === 1 && especie.partes.length === 1) {
    const el = especie.partes[0].simbolo;
    const carga = (especie.carga.sinal === '+' ? 1 : -1) * (parseInt(especie.carga.valor || '1', 10));
    const comuns = carga > 0 ? CARGAS_CATIONS[el] : CARGAS_ANIONS[el];
    if (comuns && !comuns.includes(carga)) {
      const lista = comuns.map(c => `${el}${Math.abs(c) === 1 ? '' : Math.abs(c)}${c > 0 ? '+' : '-'}`);
      return { mensagem: `O elemento ${el} não costuma formar o íon digitado. Confira as cargas mais comuns:`, sugestoes: lista };
    }
    return null;
  }

  // Composto neutro (sem carga): confere se as cargas se anulam.
  if (!especie.carga) {
    const atomos = contarAtomos(especie);
    if (Object.keys(atomos).length < 2) return null;
    const sugestoes = sugerirBalanco(especie, limpo);
    if (sugestoes) {
      return { mensagem: 'As cargas dos íons desta fórmula não se anulam. A proporção correta é:', sugestoes };
    }
  }
  return null;
};
