// ============================================================================
// ANALISADOR DE FÓRMULAS QUÍMICAS (função pura, sem React e sem navegador)
//
// Lê uma "palavra" digitada (ex.: "2H2O", "NH4+", "SO4²⁻", "Fe3+(aq)") e
// separa as partes que a Grafia Química Braille trata de forma diferente:
//
//   coeficiente  2H2O    -> sinal de número + algarismo na parte de CIMA da cela
//   elemento     Fe      -> maiúscula + letras
//   índice       H2      -> algarismo na parte de BAIXO da cela, sem sinal
//   grupo        (OH)2   -> parênteses + índice do grupo
//   carga        Ca2+    -> ponto 5 + sinal de número + algarismo + sinal
//   estado       (aq)    -> parênteses simples com a abreviatura
//
// Esse mesmo resultado alimenta o tradutor Braille (brailleParser.js), o
// corretor de fórmulas (chemSuggestions.js) e o nome do arquivo baixado.
// Sugestão original do colaborador David Fiocchi (issues #6, #7 e #8).
// ============================================================================

export const SIMBOLOS_ELEMENTOS = new Set([
  'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca',
  'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr',
  'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd',
  'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
  'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm',
  'Md', 'No', 'Lr', 'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds', 'Rg', 'Cn', 'Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og',
  'D', 'T' // deutério e trítio, comuns em livros didáticos
]);

export const SUBSCRITOS = '₀₁₂₃₄₅₆₇₈₉';
export const SOBRESCRITOS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SINAIS_SOBRESCRITOS = { '⁺': '+', '⁻': '-' };
const MENOS = /[-\u2212\u2013]/; // hífen, sinal de menos (−) e meia-risca (–)

// Estados de agregação aceitos entre parênteses logo após a fórmula.
export const ESTADOS_FISICOS = { aq: 'aquoso', s: 'sólido', l: 'líquido', g: 'gasoso', v: 'vapor' };

const ehDigito = (c) => c >= '0' && c <= '9';
const ehMaiuscula = (c) => c >= 'A' && c <= 'Z';
const ehMinuscula = (c) => c >= 'a' && c <= 'z';

/**
 * Analisa uma palavra como espécie química. Retorna null se a palavra não for
 * uma fórmula (ex.: "Olá", "Bem-vindo", "pH"). Quando é fórmula, retorna:
 *
 * {
 *   coeficiente: '2' | '',
 *   partes: [ { tipo: 'elemento', simbolo }, { tipo: 'indice', valor },
 *             { tipo: 'abre', char }, { tipo: 'fecha', char } ],
 *   carga: { valor: '2', sinal: '+' } | null,   // valor '' = carga unitária
 *   estados: ['aq'],
 *   elementos: 2,              // quantos símbolos de elemento
 *   ambigua: true|false        // NH4+ (índice 4 + carga +) poderia ser NH4+ com carga 4+?
 * }
 */
export function analisarEspecie(palavra) {
  if (!palavra) return null;
  let s = palavra;

  // ---- 1. Estado(s) físico(s) no fim: "(aq)", "(s)", "(l)", "(g)" ----
  const estados = [];
  let m;
  while ((m = s.match(/\((aq|s|l|g|v)\)$/))) {
    estados.unshift(m[1]);
    s = s.slice(0, m.index);
  }

  // ---- 2. Carga no fim ----
  // a) sobrescrita: ²⁺, ⁺, ³⁻ (inequívoca)
  let carga = null;
  let ambigua = false;
  m = s.match(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/);
  if (m) {
    carga = { valor: [...m[1]].map(c => SOBRESCRITOS.indexOf(c)).join(''), sinal: SINAIS_SOBRESCRITOS[m[2]] };
    s = s.slice(0, m.index);
  } else if ((m = s.match(/\^(\d*)([+\-\u2212])$/))) {
    // b) notação de calculadora: Fe^3+
    carga = { valor: m[1], sinal: m[2] === '+' ? '+' : '-' };
    s = s.slice(0, m.index);
  } else if ((m = s.match(/([+\-\u2212])(\d+)$/)) && !/[+\-\u2212]/.test(s.slice(0, m.index).slice(-1))) {
    // c) sinal antes do número (Fe+3): convenção antiga, mas comum
    carga = { valor: m[2], sinal: m[1] === '+' ? '+' : '-' };
    s = s.slice(0, m.index);
  } else if ((m = s.match(/(\d*)([+\-\u2212])$/))) {
    // d) número + sinal no fim (Ca2+, NH4+, SO42-): decidir o que é índice
    const digitos = m[1];
    const sinal = m[2] === '+' ? '+' : '-';
    const corpo = s.slice(0, m.index);
    const antes = corpo.slice(-1);
    if (!digitos) {
      carga = { valor: '', sinal };
      s = corpo;
    } else if (antes === ']') {
      // [Fe(CN)6]3-: depois de colchete é sempre carga
      carga = { valor: digitos, sinal };
      s = corpo;
    } else if (digitos.length >= 2) {
      // SO42-, PO43-, O22-, Cr2O72-: o último algarismo é a carga
      carga = { valor: digitos.slice(-1), sinal };
      s = corpo + digitos.slice(0, -1);
    } else {
      // Um algarismo só: Fe3+ (íon de um elemento) é carga 3+;
      // NH4+, H3O+, MnO4- (íon de vários átomos) é índice + carga unitária.
      const base = analisarCorpo(corpo);
      if (base && base.elementos === 1 && !base.partes.some(p => p.tipo !== 'elemento')) {
        carga = { valor: digitos, sinal };
        s = corpo;
      } else {
        carga = { valor: '', sinal };
        s = corpo + digitos;
        ambigua = true;
      }
    }
  }
  if (carga && carga.valor === '1') carga.valor = ''; // carga unitária: o 1 não se escreve

  // ---- 3. Coeficiente estequiométrico no início: 2H2O, 3(NH4)2SO4 ----
  let coeficiente = '';
  m = s.match(/^(\d+)(?=[A-Z([])/);
  if (m) { coeficiente = m[1]; s = s.slice(m[1].length); }

  const corpo = analisarCorpo(s);
  if (!corpo) return null;

  return { coeficiente, partes: corpo.partes, carga, estados, elementos: corpo.elementos, ambigua };
}

/** Lê o "miolo" da fórmula: elementos, índices e grupos. null se não for fórmula. */
function analisarCorpo(s) {
  if (!s) return null;
  const partes = [];
  const pilha = [];
  let elementos = 0;
  let i = 0;
  const chars = [...s];
  while (i < chars.length) {
    const c = chars[i];
    if (ehMaiuscula(c)) {
      const duas = ehMinuscula(chars[i + 1] || '') ? c + chars[i + 1] : null;
      if (duas && SIMBOLOS_ELEMENTOS.has(duas)) { partes.push({ tipo: 'elemento', simbolo: duas }); i += 2; }
      else if (SIMBOLOS_ELEMENTOS.has(c)) { partes.push({ tipo: 'elemento', simbolo: c }); i += 1; }
      else return null;
      elementos++;
    } else if (ehDigito(c) || SUBSCRITOS.includes(c)) {
      let valor = '';
      while (i < chars.length && (ehDigito(chars[i]) || SUBSCRITOS.includes(chars[i]))) {
        valor += ehDigito(chars[i]) ? chars[i] : String(SUBSCRITOS.indexOf(chars[i]));
        i++;
      }
      const anterior = partes[partes.length - 1];
      if (!anterior || (anterior.tipo !== 'elemento' && anterior.tipo !== 'fecha')) return null;
      partes.push({ tipo: 'indice', valor });
    } else if (c === '(' || c === '[') {
      pilha.push(c);
      partes.push({ tipo: 'abre', char: c });
      i++;
    } else if (c === ')' || c === ']') {
      const abre = pilha.pop();
      if (!abre || (abre === '(' && c !== ')') || (abre === '[' && c !== ']')) return null;
      const anterior = partes[partes.length - 1];
      if (!anterior || anterior.tipo === 'abre') return null;
      partes.push({ tipo: 'fecha', char: c });
      i++;
    } else {
      return null;
    }
  }
  if (pilha.length || elementos === 0) return null;
  return { partes, elementos };
}

/**
 * Diz se uma espécie analisada "parece fórmula" num texto corrido. Palavras
 * como "O", "No", "As" e "Os" são símbolos de elementos, mas num texto são
 * artigos e preposições: só contamos como fórmula o que tem índice, carga,
 * estado, coeficiente, grupo ou pelo menos dois elementos.
 */
export function pareceFormula(especie) {
  if (!especie) return false;
  return especie.elementos >= 2 || !!especie.carga || especie.estados.length > 0 || !!especie.coeficiente
    || especie.partes.some(p => p.tipo !== 'elemento');
}

const paraSubscrito = (n) => [...String(n)].map(d => SUBSCRITOS[+d]).join('');
const paraSobrescrito = (n) => [...String(n)].map(d => SOBRESCRITOS[+d]).join('');

/** Fórmula escrita "como no livro" (H₂SO₄, NH₄⁺, SO₄²⁻). Usada para mostrar como o site entendeu. */
export function formatarEspecie(especie) {
  if (!especie) return '';
  let texto = especie.coeficiente;
  especie.partes.forEach(p => {
    if (p.tipo === 'elemento') texto += p.simbolo;
    else if (p.tipo === 'indice') texto += paraSubscrito(p.valor);
    else texto += p.char;
  });
  if (especie.carga) texto += paraSobrescrito(especie.carga.valor) + (especie.carga.sinal === '+' ? '⁺' : '⁻');
  especie.estados.forEach(e => { texto += `(${e})`; });
  return texto;
}

/** Fórmula com dígitos comuns (H2SO4, NH4+, SO4 2-), sem subscritos. */
export function formulaSimples(especie) {
  if (!especie) return '';
  let texto = especie.coeficiente;
  especie.partes.forEach(p => { texto += p.tipo === 'elemento' ? p.simbolo : (p.tipo === 'indice' ? p.valor : p.char); });
  return texto;
}

/** Contagem de átomos por elemento (índices de grupos multiplicados). */
export function contarAtomos(especie) {
  const pilha = [{}];
  const partes = especie.partes;
  for (let i = 0; i < partes.length; i++) {
    const p = partes[i];
    const proxima = partes[i + 1];
    const mult = proxima && proxima.tipo === 'indice' ? parseInt(proxima.valor, 10) : 1;
    if (p.tipo === 'elemento') {
      const topo = pilha[pilha.length - 1];
      topo[p.simbolo] = (topo[p.simbolo] || 0) + mult;
    } else if (p.tipo === 'abre') {
      pilha.push({});
    } else if (p.tipo === 'fecha') {
      const grupo = pilha.pop();
      const topo = pilha[pilha.length - 1];
      Object.entries(grupo).forEach(([el, n]) => { topo[el] = (topo[el] || 0) + n * mult; });
    }
  }
  return pilha[0];
}

/**
 * Nome de arquivo legível e seguro em Windows, macOS e Linux, sem perder os
 * acentos nem a química: "Fe(OH)₂" -> "Fe(OH)2", "SO₄²⁻" -> "SO4(2-)",
 * "Ca2+" -> "Ca(2+)", "2H₂ + O₂ → 2H₂O" -> "2H2_+_O2_-_2H2O" (seta vira "-").
 * Só troca por "_" o que esses sistemas proíbem (\ / : * ? " < > |).
 */
export function nomeArquivoSeguro(texto, { maximo = 60, padrao = 'modelo' } = {}) {
  let nome = String(texto ?? '').normalize('NFC');
  // Carga sobrescrita no fim de uma palavra vira "(2-)"
  nome = nome.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])/g, (_, n, s) => `(${[...n].map(c => SOBRESCRITOS.indexOf(c)).join('')}${s === '⁺' ? '+' : '-'})`);
  nome = nome.replace(/[₀-₉]/g, c => String(SUBSCRITOS.indexOf(c)));
  nome = nome.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => String(SOBRESCRITOS.indexOf(c)));
  nome = nome.replace(/(⇌|⇄|↔|<=>|<->)/g, '=').replace(/(→|->|⟶)/g, '-').replace(/(←|<-)/g, '-');
  // Proibidos no Windows, macOS e Linux, e caracteres de controle.
  nome = [...nome].map(c => (c.charCodeAt(0) < 32 || '\\/:*?"<>|'.includes(c) ? '_' : c)).join('');
  nome = nome.replace(/\s+/g, '_').replace(/_+/g, '_').replace(/^[_.]+|[_.]+$/g, '');
  if ([...nome].length > maximo) nome = [...nome].slice(0, maximo).join('').replace(/[_.]+$/, '');
  return nome || padrao;
}

/**
 * Carga escrita na fórmula de um íon, com sinal: "H⁺" -> 1, "Ca2+" -> 2,
 * "SO₄²⁻" -> -2, "Ca++" -> 2. Aceita as formas que as pessoas digitam, com ou
 * sem sobrescrito. Retorna null quando não há carga escrita ou não dá para
 * entender a fórmula: nesse caso não há o que comparar.
 */
export function cargaDaFormula(formula) {
  const s = String(formula ?? '')
    .replace(/\s+/g, '')
    .replace(/(\((aq|s|l|g|v)\))+$/, '')
    .replace(/[\u2212\u2013]/g, '-');

  // Formas que o analisador geral não lê: sinal repetido (Ca++, O⁻⁻), sinal
  // antes do número em sobrescrito (Fe⁺³), sobrescrito misturado com sinal
  // comum (Ca²+) e algarismo comum depois de um índice (SO₄2-).
  const numero = '([\\d⁰¹²³⁴⁵⁶⁷⁸⁹]+)';
  const formas = [
    [/^(.+?)([+⁺]{2,}|[-⁻]{2,})$/, (m) => [m[2][0], m[2].length]],
    [new RegExp(`^(.+?)([⁺⁻])${numero}$`), (m) => [m[2], m[3]]],
    [/^(.+?)([+-])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (m) => [m[2], m[3]]],
    [/^(.*?[^⁰¹²³⁴⁵⁶⁷⁸⁹])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([+-])$/, (m) => [m[3], m[2]]],
    [/^(.*[₀₁₂₃₄₅₆₇₈₉])(\d+)([+⁺⁻-])$/, (m) => [m[3], m[2]]]
  ];
  for (const [forma, ler] of formas) {
    const m = s.match(forma);
    if (!m || !analisarCorpo(m[1])) continue;
    const [sinal, n] = ler(m);
    const valor = Number([...String(n)].map(c => (SOBRESCRITOS.includes(c) ? SOBRESCRITOS.indexOf(c) : c)).join(''));
    return valor ? (sinal === '+' || sinal === '⁺' ? valor : -valor) : null;
  }

  // Algarismo comum com sinal sobrescrito (Ca2⁺) é lido como se fosse Ca2+.
  const carga = analisarEspecie(s.replace(/(\d)⁺$/, '$1+').replace(/(\d)⁻$/, '$1-'))?.carga;
  if (!carga) return null;
  const valor = Number(carga.valor || 1);
  return valor ? (carga.sinal === '+' ? valor : -valor) : null;
}

export { MENOS };
