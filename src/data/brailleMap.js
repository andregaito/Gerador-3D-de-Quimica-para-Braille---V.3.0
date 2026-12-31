// ============================================================================
// TABELA BRAILLE DO SITE
// Fontes (conferidas nos PDFs oficiais, ver links no README):
// - Grafia Química Braille para Uso no Brasil (MEC/SECADI, 3ª ed., 2017)
// - Grafia Braille para a Língua Portuguesa e Código Matemático Unificado (CMU)
// - Normas Técnicas para a Produção de Textos em Braille (MEC/SECADI, 2018)
// Para adicionar um novo símbolo/letra, basta editar os mapas abaixo e
// incluir um caso em src/utils/__tests__/braille.test.js.
// ============================================================================

export const BRAILLE_MAP = {
  uppercaseIndicator: [4, 6],          // maiúscula (uma letra)
  capsWordIndicator: [[4, 6], [4, 6]], // caixa alta (palavra inteira em maiúsculas)
  letters: {
    'a': [1], 'b': [1, 2], 'c': [1, 4], 'd': [1, 4, 5], 'e': [1, 5],
    'f': [1, 2, 4], 'g': [1, 2, 4, 5], 'h': [1, 2, 5], 'i': [2, 4], 'j': [2, 4, 5],
    'k': [1, 3], 'l': [1, 2, 3], 'm': [1, 3, 4], 'n': [1, 3, 4, 5], 'o': [1, 3, 5],
    'p': [1, 2, 3, 4], 'q': [1, 2, 3, 4, 5], 'r': [1, 2, 3, 5], 's': [2, 3, 4], 't': [2, 3, 4, 5],
    'u': [1, 3, 6], 'v': [1, 2, 3, 6], 'w': [2, 4, 5, 6], 'x': [1, 3, 4, 6], 'y': [1, 3, 4, 5, 6], 'z': [1, 3, 5, 6],
    // Letras acentuadas (Grafia Braille para a Língua Portuguesa).
    // "à" é 1-2-4-6. Até a versão 3.8 estava como 1-2-3-4-6, que é o "ç".
    'á': [1, 2, 3, 5, 6], 'à': [1, 2, 4, 6], 'â': [1, 6], 'ã': [3, 4, 5],
    'é': [1, 2, 3, 4, 5, 6], 'ê': [1, 2, 6],
    'í': [3, 4],
    'ó': [3, 4, 6], 'ô': [1, 4, 5, 6], 'õ': [2, 4, 6],
    'ú': [2, 3, 4, 5, 6], 'ü': [1, 2, 5, 6],
    'ç': [1, 2, 3, 4, 6]
  },
  // Algarismos na parte de baixo da cela: índices das fórmulas (sem sinal de número).
  lowerNumbers: {
    '1': [2], '2': [2, 3], '3': [2, 5], '4': [2, 5, 6], '5': [2, 6],
    '6': [2, 3, 5], '7': [2, 3, 5, 6], '8': [2, 3, 6], '9': [3, 5], '0': [3, 5, 6]
  },
  // Algarismos na parte de cima (a-j), sempre depois do sinal de número.
  standardNumbers: {
    '1': [1], '2': [1, 2], '3': [1, 4], '4': [1, 4, 5], '5': [1, 5],
    '6': [1, 2, 4], '7': [1, 2, 4, 5], '8': [1, 2, 5], '9': [2, 4], '0': [2, 4, 5]
  },
  // Pontuação e sinais de uma cela (Língua Portuguesa).
  symbols: {
    '(': [1, 2, 6], ')': [3, 4, 5], '[': [1, 2, 3, 5, 6], ']': [2, 3, 4, 5, 6],
    '.': [3], ',': [2], ';': [2, 3], ':': [2, 5], '!': [2, 3, 5], '?': [2, 6],
    '-': [3, 6], '"': [2, 3, 6], '“': [2, 3, 6], '”': [2, 3, 6], "'": [3], '*': [3, 5]
  },
  // Sinais de mais de uma cela.
  multiSymbols: {
    '%': [[4, 5, 6], [3, 5, 6]],      // CMU
    '—': [[3, 6], [3, 6]],            // travessão
    '…': [[3], [3], [3]],             // reticências
    '/': [[6], [2]],                  // barra (kcal/mol): Grafia Química, cap. 18
    'Å': [[4, 6], [3, 5, 6]],         // angström: Grafia Química, 18.2
    '•': [[2, 4, 6], [1, 3, 5]],      // círculo: Grafia da Língua Portuguesa, §38
    // Setas verticais. A 3ª edição da Grafia Química prefere (g) e (s) para gás e
    // precipitado; as celas são as da edição anterior, iguais às da ligação dativa (8.5).
    '↑': [[4, 5, 6], [1]], '↓': [[4, 5, 6], [3]]
  },
  // Sinais do CMU de uma cela, usados em contas e medidas.
  sinaisMatematicos: { '×': [2, 3, 6], '÷': [2, 5, 6], '<': [2, 4, 6], '>': [1, 3, 5], '·': [3], '°': [3, 5, 6] },
  // Indicadores de posição (Grafia Química, cap. 3; CMU): número de massa e
  // expoente em cima, número atômico e índice geral embaixo.
  indicadorSuperior: [1, 6], indicadorInferior: [3, 4],
  // Parênteses auxiliares do CMU, usados no índice das fórmulas gerais (Grafia Química, 2.1).
  parentesesAuxiliares: { abre: [2, 6], fecha: [3, 5] },
  // Grafia Química, 8.1: ligações horizontais.
  ligacoes: { 1: [[5], [2]], 2: [[5, 6], [2, 3]], 3: [[4, 5, 6], [1, 2, 3]] },
  // Grafia Química, cap. 10 (radical livre).
  radical: [4],
  // Grafia Química, anexo (alfabeto grego): prefixo + letra.
  prefixoGrego: { minuscula: [4], maiuscula: [4, 5] },
  letrasGregas: {
    'α': [1], 'β': [1, 2], 'γ': [1, 2, 4, 5], 'δ': [1, 4, 5], 'ε': [1, 5], 'ζ': [1, 3, 5, 6], 'η': [1, 5, 6], 'θ': [1, 4, 5, 6],
    'ι': [2, 4], 'κ': [1, 3], 'λ': [1, 2, 3], 'μ': [1, 3, 4], 'ν': [1, 3, 4, 5], 'ξ': [1, 3, 4, 6], 'ο': [1, 3, 5], 'π': [1, 2, 3, 4],
    'ρ': [1, 2, 3, 5], 'σ': [2, 3, 4], 'τ': [2, 3, 4, 5], 'υ': [1, 3, 6], 'φ': [1, 2, 4], 'χ': [1, 2, 3, 4, 6], 'ψ': [1, 3, 4, 5, 6], 'ω': [2, 4, 5, 6]
  },
  sinalDeMinuscula: [5], // entre um número e uma letra de a a j: 3d, 17a
  chargeIndicator: [5], numberSign: [3, 4, 5, 6], plus: [2, 3, 5], minus: [3, 6],
  equals: [2, 3, 5, 6],
  // Grafia Química, cap. 7 (setas) e item 6.3 (elétron).
  arrows: {
    '→': [[2, 5], [1, 2, 3, 5]],            // 7.1 reação para a direita
    '←': [[2, 4, 5, 6], [2, 5]],            // 7.2 reação para a esquerda
    '⇌': [[2, 5, 6], [2, 5], [1, 2, 5]],    // 7.3 reversibilidade (meia ponta ou ponta inteira)
    '↔': [[2, 4, 6], [2, 5], [1, 3, 5]]     // 7.9 seta de ressonância (duas pontas inteiras)
  },
  electron: [[1, 5], [5], [3, 6]]
};

// Converte um array de pontos (ex: [1,2,4]) no caractere Unicode Braille correspondente.
export const getU = (dots) => {
  let code = 10240;
  if (dots) { dots.forEach(d => { if (d >= 1 && d <= 6) code += Math.pow(2, d - 1); }); }
  return String.fromCharCode(code);
};

/** Pontos de um caractere Unicode Braille (⠓ -> [1, 2, 5]). */
export const pontosDoUnicode = (char) => {
  const code = char.charCodeAt(0) - 10240;
  const pontos = [];
  for (let d = 1; d <= 6; d++) if (code & (1 << (d - 1))) pontos.push(d);
  return pontos;
};

// Mapas reversos (Unicode Braille -> caractere) usados pelo tradutor reverso.
export const REVERSE_LETTER_MAP = {};
Object.entries(BRAILLE_MAP.letters).forEach(([char, dots]) => { REVERSE_LETTER_MAP[getU(dots)] = char; });

export const REVERSE_SYM_MAP = {};
Object.entries(BRAILLE_MAP.symbols).forEach(([char, dots]) => {
  const u = getU(dots);
  if (!REVERSE_SYM_MAP[u]) REVERSE_SYM_MAP[u] = char;
});

export const REVERSE_LOW_NUM_MAP = {};
Object.entries(BRAILLE_MAP.lowerNumbers).forEach(([char, dots]) => { REVERSE_LOW_NUM_MAP[getU(dots)] = char; });

export const REVERSE_UPPER_NUM_MAP = {};
Object.entries(BRAILLE_MAP.standardNumbers).forEach(([char, dots]) => { REVERSE_UPPER_NUM_MAP[getU(dots)] = char; });

export const UPPER_INDICATOR = getU(BRAILLE_MAP.uppercaseIndicator);
export const NUMBER_INDICATOR = getU(BRAILLE_MAP.numberSign);
export const CHARGE_INDICATOR = getU(BRAILLE_MAP.chargeIndicator);
