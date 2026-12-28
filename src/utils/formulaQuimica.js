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
//   isótopo      ¹⁴C     -> indicador de posição + número antes do símbolo
//   ligação      CH3-CH3 -> simples, dupla (=) ou tripla (≡)
//   hidrato      CuSO4·5H2O -> ponto + coeficiente
//   fórmula geral CnH2n+2 -> indicador de índice inferior + expressão com n
//   radical R    R-OH, RCOOH -> letra R no lugar de uma cadeia carbônica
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
export const LETRAS_SUBSCRITAS = { 'ₙ': 'n', 'ₘ': 'm', 'ₓ': 'x' }; // índices com letra: CₙH₂ₙ₊₂, SiOₓ
const SINAIS_SOBRESCRITOS = { '⁺': '+', '⁻': '-' };
const MENOS = /[-\u2212\u2013]/; // hífen, sinal de menos (−) e meia-risca (–)

// Estados de agregação aceitos entre parênteses logo após a fórmula.
export const ESTADOS_FISICOS = { aq: 'aquoso', s: 'sólido', l: 'líquido', g: 'gasoso', v: 'vapor' };

const ehDigito = (c) => c >= '0' && c <= '9';
const ehMaiuscula = (c) => c >= 'A' && c <= 'Z';
const ehMinuscula = (c) => c >= 'a' && c <= 'z';

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const deSobrescrito = (s) => [...s].map(c => (SOBRESCRITOS.includes(c) ? SOBRESCRITOS.indexOf(c) : c)).join('');
const deSubscrito = (s) => [...s].map(c => (SUBSCRITOS.includes(c) ? SUBSCRITOS.indexOf(c) : c)).join('');

export const FRACOES = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4' };
/** Troca "1/2" por "½" quando existe o caractere pronto. */
export const formatarFracao = (n) => Object.keys(FRACOES).find(f => FRACOES[f] === n) || n;

// Coeficiente: 2, 1/2, ½, 1½, 0,5 - seguido do começo de uma fórmula.
const COEFICIENTE = new RegExp(`^(\\d+/\\d+|\\d+[,.]\\d+|\\d*[½⅓⅔¼¾]|\\d+)(?=[A-Z([${SUP}${SUBSCRITOS}])`);

// ---- Fórmulas gerais da química orgânica (Grafia Química, item 2.1) ----
// Um algarismo ou parêntese antes do n (H2n, (CH2)n) mostra que o n é índice.
const TEM_INDICE_N = /[A-Za-z)\]][\d₀-₉]+n(?![a-z])|[)\]]n(?![a-z])|ₙ/;
const INDICE_COM_N = /([A-Z][a-z]?|[)\]])([\d₀-₉]*)([nₙ])(?![a-z])(?:([+₊\-−–₋])([\d₀-₉]+))?/g;
/** Índice geral completo, em caracteres comuns: n, 2n, 2n+2, 2n-2. */
const INDICE_GERAL = /^\d*[nmx]([+-]\d+)?$/;

/**
 * Passa os índices com a letra n para subscrito: "CnH2n+2" -> "CₙH₂ₙ₊₂".
 * Sem outro índice com n, "Cn", "Mn" e "Zn" continuam sendo elementos.
 */
export function normalizarFormulaGeral(s) {
  if (!TEM_INDICE_N.test(s)) return s;
  return s.replace(INDICE_COM_N, (tudo, antes, digitos, n, sinal, numero) => {
    // ZnCl2n: o "Zn" é o zinco. Só "Cn" vira carbono com índice (o copernício não forma cadeias).
    if (n === 'n' && !digitos && antes !== 'C' && SIMBOLOS_ELEMENTOS.has(`${antes}n`)) return tudo;
    const soma = sinal ? ('+₊'.includes(sinal) ? '₊' : '₋') + paraSubscrito(deSubscrito(numero)) : '';
    return `${antes}${paraSubscrito(deSubscrito(digitos))}ₙ${soma}`;
  });
}

// Grupo R escrito sem o traço da ligação: ROH, RCOOH, RNH2.
const RADICAL_SEM_TRACO = /^R(COOH|COOR|COO|CHO|CONH[2₂]|OH|NH[2₂]|SH)$/;

const PONTO_DE_ADICAO = /[·•∙⋅.]/; // CuSO4·5H2O (também digitado com ponto comum)
const LIGACOES = { '-': 1, '−': 1, '–': 1, '=': 2, '≡': 3 };

/**
 * Analisa uma palavra como espécie química. Retorna null se a palavra não for
 * uma fórmula (ex.: "Olá", "Bem-vindo", "pH"). Quando é fórmula, retorna:
 *
 * {
 *   coeficiente: '2' | '1/2' | '',
 *   partes: [ { tipo: 'elemento', simbolo }, { tipo: 'indice', valor },
 *             { tipo: 'indiceGeral', valor: '2n+2' },                        // CnH2n+2
 *             { tipo: 'abre', char }, { tipo: 'fecha', char },
 *             { tipo: 'massa', valor, depois, metaestavel }, { tipo: 'atomico', valor }, // ¹⁴C, ₆C, antes do elemento
 *             { tipo: 'ligacao', ordem: 1|2|3, char },                       // CH3-CH3, C=O, C≡C
 *             { tipo: 'adicao' }, { tipo: 'coeficiente', valor } ],          // CuSO4·5H2O
 *   carga: { valor: '2', sinal: '+' } | null,   // valor '' = carga unitária
 *   literal: { sinal: '-', numero: '14' } | null, // C-14: sinal e número comuns, sem ser carga
 *   radical: 'inicio' | 'fim' | null,           // •OH, H3C•
 *   estados: ['aq'],
 *   seta: '↑' | '↓' | null,    // gás e precipitado
 *   elementos: 2,              // quantos símbolos de elemento
 *   ambigua: true|false        // NH4+ (índice 4 + carga +) poderia ser NH4+ com carga 4+?
 * }
 *
 * Regra da carga: com sobrescritos vale em qualquer ordem (C⁻¹⁴ = C¹⁴⁻); com
 * caracteres comuns, só quando o sinal vem no fim (Na+, Ca2+). O sinal antes do
 * número (C-14, Fe+3) fica como está escrito. Com `ionico: true` (Blocos
 * Iônicos, onde toda fórmula é um íon), Fe+3 também é lido como carga.
 */
export function analisarEspecie(palavra, { ionico = false } = {}) {
  if (!palavra) return null;
  let s = normalizarFormulaGeral(palavra);
  let m;

  // ---- 1. Seta de gás/precipitado e estado(s) físico(s) no fim ----
  const estados = [];
  let seta = null;
  while ((m = s.match(/(?:\((aq|s|l|g|v)\)|([↑↓]))$/))) {
    if (m[1]) estados.unshift(m[1]);
    else if (seta) return null;
    else seta = m[2];
    s = s.slice(0, m.index);
  }

  // ---- 2. Radical livre: •OH, H3C• ----
  let radical = null;
  if (/^[·•∙⋅]./.test(s)) { radical = 'inicio'; s = s.slice(1); }
  else if (/.[·•∙⋅]$/.test(s)) { radical = 'fim'; s = s.slice(0, -1); }

  // ---- 3. Carga no fim ----
  let carga = null;
  let literal = null;
  let ambigua = false;
  const sinalDe = (c) => (c === '+' || c === '⁺' ? '+' : '-');
  // Algarismo comum com sinal sobrescrito (Ca2⁺, SO42⁻) segue a regra de Ca2+.
  s = s.replace(/(\d)([⁺⁻])$/, (_, d, c) => d + SINAIS_SOBRESCRITOS[c]);
  if ((m = s.match(/(⁺{2,}|⁻{2,})$/))) {
    // sinal repetido: Ca⁺⁺
    carga = { valor: String(m[1].length), sinal: sinalDe(m[1][0]) };
    s = s.slice(0, m.index);
  } else if ((m = s.match(new RegExp(`([⁺⁻])([${SUP}]+)$`)))) {
    // sobrescrito com o sinal antes: C⁻¹⁴, Ca⁺²
    carga = { valor: deSobrescrito(m[2]), sinal: sinalDe(m[1]) };
    s = s.slice(0, m.index);
  } else if ((m = s.match(new RegExp(`([${SUP}]*)([⁺⁻])$`))) || (m = s.match(new RegExp(`([${SUP}]+)([+\\-\\u2212])$`)))) {
    // sobrescrita: ²⁺, ⁺, ³⁻ (inequívoca), também com o sinal comum (Ca²+)
    carga = { valor: deSobrescrito(m[1]), sinal: sinalDe(m[2]) };
    s = s.slice(0, m.index);
  } else if ((m = s.match(/\^(\d*)([+\-\u2212])$/))) {
    // notação de calculadora: Fe^3+
    carga = { valor: m[1], sinal: sinalDe(m[2]) };
    s = s.slice(0, m.index);
  } else if ((m = s.match(/([+\-\u2212\u2013])(\d+)$/)) && !/[+\-\u2212\u2013]/.test(s.slice(0, m.index).slice(-1))) {
    // sinal antes do número, em caracteres comuns: C-14, Fe+3
    if (ionico) carga = { valor: m[2], sinal: sinalDe(m[1]) };
    else literal = { sinal: m[1] === '+' ? '+' : '-', numero: m[2] };
    s = s.slice(0, m.index);
  } else if ((m = s.match(/(\d*)([+\-\u2212])$/))) {
    // número + sinal no fim (Ca2+, NH4+, SO42-): decidir o que é índice
    const digitos = m[1];
    const sinal = sinalDe(m[2]);
    const corpo = s.slice(0, m.index);
    const antes = corpo.slice(-1);
    if (!digitos) {
      carga = { valor: '', sinal };
      s = corpo;
    } else if (antes === ']' || (antes && SUBSCRITOS.includes(antes))) {
      // [Fe(CN)6]3- e SO₄2-: depois de colchete ou de subscrito é sempre carga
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
      if (base && base.elementos === 1 && base.partes.every(p => ['elemento', 'massa', 'atomico'].includes(p.tipo))) {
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

  // ---- 4. Coeficiente estequiométrico no início: 2H2O, 3(NH4)2SO4, ½O2 ----
  let coeficiente = '';
  if ((m = s.match(COEFICIENTE))) { coeficiente = lerCoeficiente(m[1]); s = s.slice(m[1].length); }

  const corpo = analisarCorpo(s);
  if (!corpo) return null;
  // Siglas (COVID-19) não são fórmulas, mesmo quando todas as letras são símbolos de elementos.
  if (literal && corpo.elementos >= 3 && corpo.partes.every(p => p.tipo === 'elemento')) return null;

  return { coeficiente, partes: corpo.partes, carga, literal, radical, estados, seta, elementos: corpo.elementos, ambigua };
}

const lerCoeficiente = (texto) => FRACOES[texto] || texto;

/** Lê o "miolo" da fórmula: elementos, índices, grupos, isótopos, ligações e hidratos. null se não for fórmula. */
function analisarCorpo(s) {
  if (!s) return null;
  const partes = [];
  const pilha = [];
  const temGrupoR = RADICAL_SEM_TRACO.test(s) || /(^|[^A-Za-z])R[₀-₉\d]*[-−–=≡]|[-−–=≡]R(?![a-z])/.test(s);
  let elementos = 0;
  let pendentes = []; // número atômico e de massa à espera do elemento
  let i = 0;
  const chars = [...s];
  const lerEnquanto = (teste) => { let t = ''; while (i < chars.length && teste(chars[i])) t += chars[i++]; return t; };
  const comecaFormula = (c) => !!c && (ehMaiuscula(c) || '(['.includes(c) || SOBRESCRITOS.includes(c) || SUBSCRITOS.includes(c));
  while (i < chars.length) {
    const c = chars[i];
    const anterior = partes[partes.length - 1];
    const depoisDeAtomo = anterior && ['elemento', 'indice', 'indiceGeral', 'fecha'].includes(anterior.tipo);
    if (pendentes.length && !ehMaiuscula(c) && !SOBRESCRITOS.includes(c) && !SUBSCRITOS.includes(c)) return null;
    if (ehMaiuscula(c)) {
      const duas = ehMinuscula(chars[i + 1] || '') ? c + chars[i + 1] : null;
      let simbolo;
      if (duas && SIMBOLOS_ELEMENTOS.has(duas)) simbolo = duas;
      else if (SIMBOLOS_ELEMENTOS.has(c) || (c === 'R' && temGrupoR) || (c === 'X' && temGrupoR)) simbolo = c; // R-X: X é um halogênio qualquer
      else return null;
      i += simbolo.length;
      // Grafia Química, cap. 3: número atômico primeiro, depois o de massa.
      partes.push(...pendentes.filter(p => p.tipo === 'atomico'), ...pendentes.filter(p => p.tipo === 'massa'), { tipo: 'elemento', simbolo });
      pendentes = [];
      if (simbolo !== 'R') elementos++;
    } else if (SOBRESCRITOS.includes(c)) {
      const valor = deSobrescrito(lerEnquanto(x => SOBRESCRITOS.includes(x)));
      // ⁹⁹ᵐTc: o m marca o isótopo metaestável
      const metaestavel = chars[i] === 'ᵐ' ? { metaestavel: true } : {};
      if (metaestavel.metaestavel) i++;
      if (pendentes.some(p => p.tipo === 'massa')) return null;
      if (i < chars.length) { pendentes.push({ tipo: 'massa', valor, ...metaestavel }); continue; }
      // No fim (Cl³⁵) é a massa do elemento anterior: a norma escreve sempre antes do símbolo.
      if (!anterior || anterior.tipo !== 'elemento' || partes[partes.length - 2]?.tipo === 'massa') return null;
      partes.splice(partes.length - 1, 0, { tipo: 'massa', valor, depois: true, ...metaestavel });
    } else if (SUBSCRITOS.includes(c) && (pendentes.length || !depoisDeAtomo)) {
      const valor = deSubscrito(lerEnquanto(x => SUBSCRITOS.includes(x)));
      if (pendentes.some(p => p.tipo === 'atomico')) return null;
      pendentes.push({ tipo: 'atomico', valor });
    } else if (chars.slice(i).join('').match(/^[₀-₉]*[ₙₘₓ]/)) {
      const valor = deIndiceGeral(lerEnquanto(x => SUBSCRITOS.includes(x) || LETRAS_SUBSCRITAS[x] || x === '₊' || x === '₋'));
      if (!anterior || (anterior.tipo !== 'elemento' && anterior.tipo !== 'fecha') || !INDICE_GERAL.test(valor)) return null;
      partes.push({ tipo: 'indiceGeral', valor });
    } else if (ehDigito(c) || SUBSCRITOS.includes(c)) {
      const valor = deSubscrito(lerEnquanto(x => ehDigito(x) || SUBSCRITOS.includes(x)));
      if (!anterior || (anterior.tipo !== 'elemento' && anterior.tipo !== 'fecha')) return null;
      partes.push({ tipo: 'indice', valor });
    } else if (c === '(' || c === '[') {
      pilha.push(c);
      partes.push({ tipo: 'abre', char: c });
      i++;
    } else if (c === ')' || c === ']') {
      const abre = pilha.pop();
      if (!abre || (abre === '(' && c !== ')') || (abre === '[' && c !== ']')) return null;
      if (!depoisDeAtomo) return null;
      partes.push({ tipo: 'fecha', char: c });
      i++;
    } else if (LIGACOES[c]) {
      // Entre dois átomos (CH3-CH3), logo depois de "(" (C(=O)) ou solta na ponta (H₃C–, -OH).
      const proximo = chars[i + 1];
      const solta = (!anterior && comecaFormula(proximo)) || (depoisDeAtomo && !proximo);
      if (!solta && !((depoisDeAtomo || anterior?.tipo === 'abre') && comecaFormula(proximo))) return null;
      partes.push({ tipo: 'ligacao', ordem: LIGACOES[c], char: c });
      i++;
    } else if (PONTO_DE_ADICAO.test(c)) {
      if (!depoisDeAtomo || pilha.length) return null;
      i++;
      const resto = chars.slice(i).join('');
      const m = resto.match(COEFICIENTE) || resto.match(/^([nx])(?=[A-Z(])/);
      if (!m && !comecaFormula(chars[i])) return null;
      partes.push({ tipo: 'adicao' });
      if (m) { partes.push({ tipo: 'coeficiente', valor: lerCoeficiente(m[1]) }); i += [...m[1]].length; }
    } else {
      return null;
    }
  }
  if (pilha.length || pendentes.length || elementos === 0) return null;
  // Uma ligação solta na ponta só faz sentido num grupo (H₃C–, -OH), não em "-C".
  if (partes[0].tipo === 'ligacao' && elementos < 2) return null;
  // Hidrato junta substâncias (CuSO4·5H2O); "W·K" e "N·m" são unidades de medida.
  if (partes.some(p => p.tipo === 'adicao')) {
    const porParte = separarAdicoes(partes).map(({ partes: ps }) => ps.filter(p => p.tipo === 'elemento').length);
    if (porParte.some(n => n < 2)) return null;
  }
  return { partes, elementos };
}

/** Divide CuSO4·5H2O em [{ fator: 1, partes: CuSO4 }, { fator: 5, partes: H2O }]. */
function separarAdicoes(partes) {
  const grupos = [{ fator: 1, partes: [] }];
  partes.forEach(p => {
    if (p.tipo === 'adicao') grupos.push({ fator: 1, partes: [] });
    else if (p.tipo === 'coeficiente') grupos[grupos.length - 1].fator = valorNumerico(p.valor);
    else grupos[grupos.length - 1].partes.push(p);
  });
  return grupos;
}

function valorNumerico(texto) {
  const [n, d] = String(texto).replace(',', '.').split('/').map(Number);
  return (d ? n / d : n) || 1;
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
const deIndiceGeral = (s) => [...deSubscrito(s)].map(c => LETRAS_SUBSCRITAS[c] || { '₊': '+', '₋': '-' }[c] || c).join('');
const paraIndiceGeral = (valor) => valor.replace(/\d+/g, paraSubscrito).replace('+', '₊').replace('-', '₋')
  .replace(/[nmx]/, l => Object.keys(LETRAS_SUBSCRITAS).find(k => LETRAS_SUBSCRITAS[k] === l));
const paraSobrescrito = (n) => [...String(n)].map(d => SOBRESCRITOS[+d]).join('');

const numeroDeMassa = (p) => paraSobrescrito(p.valor) + (p.metaestavel ? 'ᵐ' : '');

/** Fórmula escrita "como no livro" (H₂SO₄, NH₄⁺, SO₄²⁻). Usada para mostrar como o site entendeu. */
export function formatarEspecie(especie) {
  if (!especie) return '';
  let texto = (especie.radical === 'inicio' ? '•' : '') + formatarFracao(especie.coeficiente);
  especie.partes.forEach((p, i) => {
    if (p.tipo === 'elemento') texto += p.simbolo;
    else if (p.tipo === 'indice') texto += paraSubscrito(p.valor);
    else if (p.tipo === 'indiceGeral') texto += paraIndiceGeral(p.valor);
    else if (p.tipo === 'atomico') {
      // Em tinta a massa vem primeiro (¹⁴₆C); nas celas, o número atômico.
      const massa = especie.partes[i + 1].tipo === 'massa' ? numeroDeMassa(especie.partes[i + 1]) : '';
      texto += massa + paraSubscrito(p.valor);
    } else if (p.tipo === 'massa') {
      if (especie.partes[i - 1]?.tipo !== 'atomico') texto += numeroDeMassa(p);
    }
    else if (p.tipo === 'adicao') texto += '·';
    else if (p.tipo === 'coeficiente') texto += formatarFracao(p.valor);
    else texto += p.char;
  });
  if (especie.carga) texto += paraSobrescrito(especie.carga.valor) + (especie.carga.sinal === '+' ? '⁺' : '⁻');
  if (especie.literal) texto += especie.literal.sinal + especie.literal.numero;
  if (especie.radical === 'fim') texto += '•';
  especie.estados.forEach(e => { texto += `(${e})`; });
  return texto + (especie.seta || '');
}

/** Contagem de átomos por elemento (índices de grupos multiplicados). */
export function contarAtomos(especie) {
  const total = {};
  separarAdicoes(especie.partes).forEach(({ fator, partes }) => {
    Object.entries(contarPartes(partes)).forEach(([el, n]) => { total[el] = (total[el] || 0) + n * fator; });
  });
  return total;
}

function contarPartes(partes) {
  const pilha = [{}];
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
  // Carga sobrescrita no fim de uma palavra vira "(2-)", também com o sinal antes (C⁻¹⁴)
  nome = nome.replace(/([\p{L})\]₀-₉])([⁺⁻])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/gu, '$1$3$2');
  nome = nome.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])/g, (_, n, s) => `(${[...n].map(c => SOBRESCRITOS.indexOf(c)).join('')}${s === '⁺' ? '+' : '-'})`);
  // ¹⁴₆C -> 14_6C; sinais que alguns sistemas não aceitam no nome viram texto
  nome = nome.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹])(?=[₀-₉])/g, '$1_').replace(/[·•∙⋅]/g, '.').replace(/≡/g, '(tripla)');
  nome = nome.replace(/[ₙₘₓ]/g, c => LETRAS_SUBSCRITAS[c]).replace(/₊/g, '+').replace(/₋/g, '-').replace(/ᵐ/g, 'm');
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

  const carga = analisarEspecie(s, { ionico: true })?.carga;
  if (!carga) return null;
  const valor = Number(carga.valor || 1);
  return valor ? (carga.sinal === '+' ? valor : -valor) : null;
}

export { MENOS };
