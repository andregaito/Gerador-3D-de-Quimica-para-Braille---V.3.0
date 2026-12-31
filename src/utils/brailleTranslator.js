import { BRAILLE_MAP, getU, REVERSE_LETTER_MAP, REVERSE_LOW_NUM_MAP, REVERSE_UPPER_NUM_MAP } from '../data/brailleMap';
import { analisarEspecie, SIMBOLOS_ELEMENTOS, SOBRESCRITOS, SUBSCRITOS, formatarFracao } from './formulaQuimica';

// ============================================================================
// TRADUTOR REVERSO: Braille Unicode -> português / fórmula química
//
// Várias celas têm dois significados (issue #8):
//   ⠣ = "ê" ou "("    ⠜ = "ã" ou ")"    ⠷ = "á" ou "["    ⠾ = "ú" ou "]"
//   ⠆ = índice 2 ou ";"    ⠖ = "!" ou "+"    ⠢ = índice 5 ou "?" ...
// Por isso cada palavra é lida inteira: primeiro tentamos lê-la como fórmula
// (gramática da Grafia Química); se não for fórmula, ela é lida como texto,
// e os parênteses/colchetes só valem quando abrem e fecham na mesma linha.
// ============================================================================

const U = (dots) => getU(dots);
const CAPS = U(BRAILLE_MAP.uppercaseIndicator);
const NUM = U(BRAILLE_MAP.numberSign);
const CARGA = U(BRAILLE_MAP.chargeIndicator);
const MINUSCULA = U(BRAILLE_MAP.sinalDeMinuscula);
const MAIS = U(BRAILLE_MAP.plus);
const MENOS = U(BRAILLE_MAP.minus);
const IGUAL = U(BRAILLE_MAP.equals);
const ABRE = U(BRAILLE_MAP.symbols['(']);
const FECHA = U(BRAILLE_MAP.symbols[')']);
const ABRE_C = U(BRAILLE_MAP.symbols['[']);
const FECHA_C = U(BRAILLE_MAP.symbols[']']);

const ACIMA = U(BRAILLE_MAP.indicadorSuperior);
const ABAIXO = U(BRAILLE_MAP.indicadorInferior);
const PONTO = U([3]);
const RADICAL = U(BRAILLE_MAP.radical);
const GRAU = U([3, 5, 6]);
const VEZES = U([2, 3, 6]);
const LIGACOES = [[1, '-'], [2, '='], [3, '≡']].map(([ordem, char]) => [BRAILLE_MAP.ligacoes[ordem].map(U), char]);
const SETAS_VERTICAIS = ['↑', '↓'].map(s => [BRAILLE_MAP.multiSymbols[s].map(U), s]);
const GREGAS = {};
Object.entries(BRAILLE_MAP.letrasGregas).forEach(([letra, dots]) => {
  GREGAS[U(BRAILLE_MAP.prefixoGrego.minuscula) + U(dots)] = letra;
  GREGAS[U(BRAILLE_MAP.prefixoGrego.maiuscula) + U(dots)] = letra.toUpperCase();
});

const emPosicao = (n, digitos) => [...n].map(d => digitos[+d]).join('');
const casaPar = (cs, i, [a, b]) => cs[i] === a && cs[i + 1] === b;

/** Número a partir do sinal de número em cs[i]: { texto, fim } (inteiro, 0,5 ou fração abreviada). */
function lerNumero(cs, i) {
  let j = i + 1; let baixo = ''; let cima = '';
  while (REVERSE_LOW_NUM_MAP[cs[j]]) baixo += REVERSE_LOW_NUM_MAP[cs[j++]];
  while (REVERSE_UPPER_NUM_MAP[cs[j]] || (cima && cs[j] === U([2]) && REVERSE_UPPER_NUM_MAP[cs[j + 1]])) cima += REVERSE_UPPER_NUM_MAP[cs[j++]] || ',';
  if (!cima) return null;
  return { texto: baixo ? formatarFracao(`${baixo}/${cima}`) : cima, fim: j };
}

// Índice das fórmulas gerais: ⠌⠝ (ₙ), ⠌⠼⠃⠝ (₂ₙ) ou ⠌⠢⠼⠃⠝⠖⠼⠃⠔ (₂ₙ₊₂).
const ALGARISMO = `[${Object.keys(REVERSE_UPPER_NUM_MAP).join('')}]`;
const LETRA_DE_INDICE = { [U(BRAILLE_MAP.letters.n)]: 'ₙ', [U(BRAILLE_MAP.letters.m)]: 'ₘ', [U(BRAILLE_MAP.letters.x)]: 'ₓ' };
const TERMO = `(?:${NUM}(${ALGARISMO}+))?([${Object.keys(LETRA_DE_INDICE).join('')}])`;
const INDICE_SIMPLES = new RegExp(`^${ABAIXO}${TERMO}`);
const INDICE_COM_SOMA = new RegExp(`^${ABAIXO}${U(BRAILLE_MAP.parentesesAuxiliares.abre)}${TERMO}([${MAIS}${MENOS}])${NUM}(${ALGARISMO}+)${U(BRAILLE_MAP.parentesesAuxiliares.fecha)}`);
// Carga depois de uma partícula: ponto 5, número (se houver) e sinal.
const CARGA_SOLTA = new RegExp(`^${CARGA}(?:${NUM}(${ALGARISMO}+))?([${MAIS}${MENOS}])`);
// Partícula com os dois números: ⁴₂α, ¹₀n, ⁰₋₁e. A última cela é sempre o símbolo, mesmo
// quando ela também poderia ser um algarismo (o "e" tem as celas do 5).
const PARTICULA = new RegExp(`^(?:${NUM}(${ALGARISMO}+))?${ABAIXO}([${MAIS}${MENOS}]?)${NUM}(${ALGARISMO}+)${ACIMA}([${MAIS}${MENOS}]?)${NUM}(${ALGARISMO}+)([^${CAPS}]{1,2}?)(${CARGA}.*)?$`);
/** Lê uma palavra como partícula das equações nucleares, com o número de massa primeiro, como em tinta. */
function lerParticula(palavra) {
  const m = palavra.match(PARTICULA);
  if (!m) return null;
  const algarismos = (celas = '') => [...celas].map(c => REVERSE_UPPER_NUM_MAP[c]).join('');
  const [, coeficiente, sinalBaixo, baixo, sinalCima, cima, celasDoSimbolo, celasDaCarga] = m;
  const simbolo = GREGAS[celasDoSimbolo] || REVERSE_LETTER_MAP[celasDoSimbolo];
  if (!simbolo || !/^[a-zα-ω]$/.test(simbolo)) return null;
  const carga = celasDaCarga ? celasDaCarga.match(CARGA_SOLTA) : null;
  if (celasDaCarga && carga?.[0] !== celasDaCarga) return null;
  const sinal = (cela, mais, menos) => (cela ? (cela === MAIS ? mais : menos) : '');
  return algarismos(coeficiente) + sinal(sinalCima, '⁺', '⁻') + emPosicao(algarismos(cima), SOBRESCRITOS)
    + sinal(sinalBaixo, '₊', '₋') + emPosicao(algarismos(baixo), SUBSCRITOS) + simbolo
    + (carga ? emPosicao(algarismos(carga[1]), SOBRESCRITOS) + sinal(carga[2], '⁺', '⁻') : '');
}
/** Lê um índice geral no começo de `cs`: { texto, tamanho } ou null. */
function lerIndiceGeral(cs) {
  const s = cs.join('');
  const m = s.match(INDICE_COM_SOMA) || s.match(INDICE_SIMPLES);
  if (!m) return null;
  const sub = (celas = '') => [...celas].map(c => SUBSCRITOS[+REVERSE_UPPER_NUM_MAP[c]]).join('');
  const [tudo, fator, letra, sinal, numero] = m;
  return { texto: sub(fator) + LETRA_DE_INDICE[letra] + (sinal ? (sinal === MAIS ? '₊' : '₋') + sub(numero) : ''), tamanho: tudo.length };
}

// Número de oxidação colado ao nome: ferro(III).
const ROMANO = [U(BRAILLE_MAP.letters.i), U(BRAILLE_MAP.letters.v), U(BRAILLE_MAP.letters.x)].join('');
const NOX_ROMANO = new RegExp(`^${ABRE}((?:${CAPS}[${ROMANO}])+|${CAPS}${CAPS}[${ROMANO}]+)${FECHA}`);

const SINAIS_PALAVRA = new Map([
  [BRAILLE_MAP.arrows['→'].map(U).join(''), '→'],
  [BRAILLE_MAP.arrows['←'].map(U).join(''), '←'],
  [BRAILLE_MAP.arrows['⇌'].map(U).join(''), '⇌'],
  [BRAILLE_MAP.arrows['↔'].map(U).join(''), '↔'],
  [MAIS, '+'], [IGUAL, '='], [MENOS, '-'],
  [GRAU, '°'], [VEZES, '×'], [U([2, 5, 6]), '÷'], [U([2, 4, 6]), '<'],
  [BRAILLE_MAP.electron.map(U).join(''), 'e-']
]);

// Pontuação no texto comum (as celas de baixo têm outro sentido nas fórmulas).
const PONTUACAO_TEXTO = {
  [U([2])]: ',', [U([2, 3])]: ';', [U([2, 5])]: ':', [U([2, 3, 5])]: '!', [U([2, 6])]: '?',
  [U([3])]: '.', [U([3, 6])]: '-', [U([2, 3, 6])]: '"', [U([3, 5])]: '*', [U([2, 3, 5, 6])]: '='
};

const ESTADOS = new Set(['aq', 's', 'l', 'g', 'v']);

/** Lê uma palavra como fórmula. Devolve o texto ou null se a gramática não fecha. */
function lerFormula(cs) {
  let i = 0;
  let out = '';
  let elementos = 0;
  let temIndiceOuCarga = false;
  let temGrupoR = false;
  let temX = false;
  const lerNumeroCima = () => {
    let n = '';
    while (i < cs.length && REVERSE_UPPER_NUM_MAP[cs[i]]) { n += REVERSE_UPPER_NUM_MAP[cs[i]]; i++; }
    return n;
  };
  if (cs[0] === RADICAL && cs[1] === CAPS) { out = '•'; i = 1; temIndiceOuCarga = true; }
  // Coeficiente
  if (cs[i] === NUM) {
    const n = lerNumero(cs, i);
    if (!n || ![CAPS, ACIMA, ABAIXO, ABRE, ABRE_C].includes(cs[n.fim])) return null;
    out += n.texto; i = n.fim; temIndiceOuCarga = true;
  }
  let profundidade = 0;
  while (i < cs.length) {
    const c = cs[i];
    const ligacao = LIGACOES.find(([par]) => casaPar(cs, i, par));
    const seta = SETAS_VERTICAIS.find(([par]) => casaPar(cs, i, par));
    const indiceGeral = c === ABAIXO && /[A-Za-z)\]]$/.test(out) ? lerIndiceGeral(cs.slice(i)) : null;
    if (indiceGeral) {
      out += indiceGeral.texto; i += indiceGeral.tamanho; temIndiceOuCarga = true;
    } else if ((c === ABAIXO || c === ACIMA) && cs[i + 1] === NUM) {
      // Número atômico e de massa: em tinta a massa vem primeiro (¹⁴₇N).
      const primeiro = c === ABAIXO ? lerNumero(cs, i + 1) : null;
      if (c === ABAIXO && !primeiro) return null;
      let j = primeiro ? primeiro.fim : i;
      let massa = '';
      if (cs[j] === ACIMA) { const m = lerNumero(cs, j + 1); if (!m) return null; massa = m.texto; j = m.fim; }
      const metaestavel = massa && cs[j] === U(BRAILLE_MAP.letters.m) && cs[j + 1] === CAPS;
      if (metaestavel) j++;
      if (cs[j] !== CAPS) return null;
      out += emPosicao(massa, SOBRESCRITOS) + (metaestavel ? 'ᵐ' : '') + (primeiro ? emPosicao(primeiro.texto, SUBSCRITOS) : '');
      i = j; temIndiceOuCarga = true;
    } else if (ligacao && (elementos || cs[i + 2] === CAPS)) { out += ligacao[1]; i += 2; temIndiceOuCarga = true;
    } else if (seta && elementos && i + 2 === cs.length) { out += seta[1]; i += 2; temIndiceOuCarga = true;
    } else if (c === RADICAL && elementos && i + 1 === cs.length) { out += '•'; i++; temIndiceOuCarga = true;
    } else if (c === PONTO && temGrupoR && i + 1 === cs.length) { out += "'"; i++; // R-COO-R'
    } else if (c === PONTO && elementos && (cs[i + 1] === NUM || cs[i + 1] === CAPS)) {
      out += '·'; i++;
      if (cs[i] === NUM) { const n = lerNumero(cs, i); if (!n) return null; out += n.texto; i = n.fim; }
      if (cs[i] !== CAPS && cs[i] !== ABRE) return null;
    } else if ((c === MENOS || c === MAIS) && cs[i + 1] === NUM && elementos) {
      const n = lerNumero(cs, i + 1);
      if (!n || (n.fim < cs.length && cs[n.fim] !== ABRE)) return null;
      out += (c === MENOS ? '-' : '+') + n.texto; i = n.fim; temIndiceOuCarga = true;
    } else if (c === CAPS) {
      const l1 = REVERSE_LETTER_MAP[cs[i + 1]];
      if (!l1 || !/^[a-z]$/.test(l1)) return null;
      const l2 = REVERSE_LETTER_MAP[cs[i + 2]];
      const duas = l2 && /^[a-z]$/.test(l2) ? l1.toUpperCase() + l2 : null;
      if (duas && SIMBOLOS_ELEMENTOS.has(duas)) { out += duas; i += 3; }
      else if (SIMBOLOS_ELEMENTOS.has(l1.toUpperCase())) { out += l1.toUpperCase(); i += 2; }
      else if (l1 === 'x') { out += 'X'; i += 2; temX = true; } // R-X: conferido no fim
      else if (l1 === 'r') { out += 'R'; i += 2; temGrupoR = true; continue; } // R-OH: conferido no fim
      else return null;
      elementos++;
    } else if (REVERSE_LOW_NUM_MAP[c] && out && /[A-Za-z)\]]$|\d$/.test(out)) {
      out += REVERSE_LOW_NUM_MAP[c]; i++; temIndiceOuCarga = true;
    } else if (c === ABRE && (cs[i + 1] === CAPS || (elementos && LIGACOES.some(([par]) => casaPar(cs, i + 1, par))))) { out += '('; profundidade++; i++;
    } else if (c === ABRE_C && (cs[i + 1] === CAPS || cs[i + 1] === ABRE)) { out += '['; profundidade++; i++;
    } else if ((c === FECHA || c === FECHA_C) && profundidade > 0) { out += c === FECHA ? ')' : ']'; profundidade--; i++;
    } else if (c === CARGA) {
      i++;
      let valor = '';
      if (cs[i] === NUM) { i++; valor = lerNumeroCima(); }
      const positiva = cs[i] === MAIS;
      if (!positiva && cs[i] !== MENOS) return null;
      i++; temIndiceOuCarga = true;
      const barra = cs[i] === U([6]) && cs[i + 1] === U([2]);
      if (barra || cs[i] === CAPS || ((cs[i] === ABRE || cs[i] === ABRE_C) && cs[i + 1] === CAPS)) {
        // Outro íon logo em seguida (Na⁺Cl⁻, Fe²⁺/Fe³⁺): em sobrescrito, para não virar uma soma.
        out += `${emPosicao(valor, SOBRESCRITOS)}${positiva ? '⁺' : '⁻'}${barra ? '/' : ''}`;
        if (barra) i += 2;
      } else out += `${valor}${positiva ? '+' : '-'}`;
    } else if (c === ABRE && profundidade === 0) {
      // Estado físico: ⠣ + abreviatura + ⠜
      let j = i + 1; let ab = '';
      while (j < cs.length && cs[j] !== FECHA && REVERSE_LETTER_MAP[cs[j]]) { ab += REVERSE_LETTER_MAP[cs[j]]; j++; }
      if (cs[j] !== FECHA || !ESTADOS.has(ab)) return null;
      out += `(${ab})`; i = j + 1; temIndiceOuCarga = true;
    } else {
      return null;
    }
  }
  if (!elementos || profundidade !== 0) return null;
  if (temX && !temGrupoR) return null;
  if (temGrupoR && !analisarEspecie(out.replace(/'$/, ''))) return null;
  // "⠨⠋⠑" (Fe) sozinho também é texto válido ("Fe"): o resultado é o mesmo.
  return { texto: out, forte: temIndiceOuCarga || elementos >= 2 };
}

/** Lê uma palavra como texto comum. `parenteses` guarda os abre/fecha pendentes da linha. */
function lerTexto(cs, contexto) {
  let out = '';
  let maiuscula = false;
  let caixaAlta = false;
  let i = 0;
  if (cs[0] === CAPS && cs[1] === CAPS) { caixaAlta = true; i = 2; }
  for (; i < cs.length; i++) {
    const c = cs[i];
    if (c === CAPS) { maiuscula = true; continue; }
    if ((c === ACIMA || c === ABAIXO) && (cs[i + 1] === NUM || ((cs[i + 1] === MENOS || cs[i + 1] === MAIS) && cs[i + 2] === NUM))) {
      // Expoente (10²³, mol⁻¹) e índice com indicador de posição
      const acima = c === ACIMA;
      i++;
      if (cs[i] !== NUM) { out += cs[i] === MENOS ? (acima ? '⁻' : '₋') : (acima ? '⁺' : '₊'); i++; }
      const n = lerNumero(cs, i);
      if (n && /^\d+$/.test(n.texto)) { out += emPosicao(n.texto, acima ? SOBRESCRITOS : SUBSCRITOS); i = n.fim - 1; }
      continue;
    }
    const carga = c === CARGA && out ? cs.slice(i).join('').match(CARGA_SOLTA) : null;
    if (carga) {
      // Carga fora de uma fórmula: β⁻, α²⁺, e⁺
      out += emPosicao([...(carga[1] || '')].map(x => REVERSE_UPPER_NUM_MAP[x]).join(''), SOBRESCRITOS) + (carga[2] === MAIS ? '⁺' : '⁻');
      i += carga[0].length - 1;
      continue;
    }
    if (c === CARGA && GREGAS[cs[i + 1] + cs[i + 2]] === 'δ' && (cs[i + 3] === MAIS || cs[i + 3] === MENOS)) {
      out += `δ${cs[i + 3] === MAIS ? '⁺' : '⁻'}`; i += 3;
      if (cs[i + 1] === CARGA && cs[i + 2] === U([2]) && cs[i + 3] === CAPS) { out += '-'; i += 2; } // ligação simples
      continue;
    }
    // Ponto 5 entre um número e uma letra de a a j (3d, 17a): só avisa que a cela é letra.
    if (c === MINUSCULA && REVERSE_UPPER_NUM_MAP[cs[i + 1]] && /[\d₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹½⅓⅔¼¾]$/.test(out)) continue;
    const vertical = SETAS_VERTICAIS.find(([par]) => casaPar(cs, i, par));
    if (vertical) { out += vertical[1]; i++; continue; }
    if (GREGAS[c + cs[i + 1]]) { out += GREGAS[c + cs[i + 1]]; i++; continue; }
    if (c === U([6]) && cs[i + 1] === U([2])) { out += '/'; i++; continue; }
    if (c === GRAU && (/\d$/.test(out) || (i === 0 && cs[1] === CAPS))) { out += '°'; continue; }
    if (c === VEZES && /\d$/.test(out) && cs[i + 1] === NUM) { out += '×'; continue; }
    if (c === NUM && REVERSE_LOW_NUM_MAP[cs[i + 1]]) {
      const n = lerNumero(cs, i);
      if (n) { out += n.texto; i = n.fim - 1; continue; }
    }
    if (c === NUM) {
      i++;
      while (i < cs.length) {
        if (REVERSE_UPPER_NUM_MAP[cs[i]]) out += REVERSE_UPPER_NUM_MAP[cs[i]];
        else if ((cs[i] === U([2]) || cs[i] === U([3])) && REVERSE_UPPER_NUM_MAP[cs[i + 1]]) out += cs[i] === U([2]) ? ',' : '.';
        else break;
        i++;
      }
      i--;
      continue;
    }
    if (c === U([4, 5, 6]) && cs[i + 1] === U([3, 5, 6])) { out += '%'; i++; continue; }
    const nox = c === ABRE && out ? cs.slice(i).join('').match(NOX_ROMANO) : null;
    if (nox) {
      out += `(${[...nox[1]].filter(x => x !== CAPS).map(x => REVERSE_LETTER_MAP[x].toUpperCase()).join('')})`;
      i += nox[0].length - 1;
      continue;
    }
    // Parênteses e colchetes: só se fecham na mesma linha; senão são letras acentuadas.
    // Abre só no começo da palavra (depois de aspas); fecha só no fim (antes de pontuação).
    const noComeco = cs.slice(caixaAlta ? 2 : 0, i).every(x => x === U([2, 3, 6]));
    const noFim = cs.slice(i + 1).every(x => PONTUACAO_TEXTO[x] || x === FECHA || x === FECHA_C);
    if ((c === ABRE || c === ABRE_C) && noComeco && contexto.temFechamento(c === ABRE ? FECHA : FECHA_C, i)) {
      out += c === ABRE ? '(' : '['; contexto.abertos.push(c); continue;
    }
    if ((c === FECHA || c === FECHA_C) && noFim && contexto.abertos[contexto.abertos.length - 1] === (c === FECHA ? ABRE : ABRE_C)) {
      out += c === FECHA ? ')' : ']'; contexto.abertos.pop(); continue;
    }
    const letra = REVERSE_LETTER_MAP[c];
    if (letra) {
      out += (maiuscula || caixaAlta) ? letra.toUpperCase() : letra;
      maiuscula = false;
      continue;
    }
    if (PONTUACAO_TEXTO[c]) { out += PONTUACAO_TEXTO[c]; continue; }
    out += c; // caractere que não é Braille: mantém como está
  }
  // Partícula seguida de pontuação (⁴₂α.): em tinta o número de massa vem primeiro.
  return out.replace(/^(["(]?\d*)([₀-₉₊₋]+)([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)(?=[a-zα-ω])/, '$1$3$2');
}

/**
 * Traduz um texto em caracteres Unicode Braille de volta para português/fórmula química.
 * Função pura usada pelo tradutor reverso na aba "Gerador Braille".
 */
export const translateBrailleToText = (text) => {
  return (text || '').split('\n').map(linha => {
    const palavras = linha.split(/[ \u2800]+/);
    const todas = palavras.join(' ');
    let deslocamento = 0;
    const contexto = {
      abertos: [],
      // Existe um fechamento correspondente adiante na linha?
      temFechamento: (fecha, i) => todas.indexOf(fecha, deslocamento + i + 1) !== -1
    };
    const saida = palavras.map(p => {
      const cs = [...p];
      let resultado;
      if (!cs.length) resultado = '';
      else if (SINAIS_PALAVRA.has(p)) resultado = SINAIS_PALAVRA.get(p);
      else if (cs[0] === NUM && REVERSE_UPPER_NUM_MAP[cs[1]] && cs.slice(2).every(c => REVERSE_UPPER_NUM_MAP[c]) && cs.length >= 2) {
        resultado = cs.slice(1).map(c => REVERSE_UPPER_NUM_MAP[c]).join('');
        // "⠼⠑ ⠑⠐⠤" = 5e-: o coeficiente do elétron vem separado por uma cela vazia
      } else {
        const formula = lerFormula(cs);
        resultado = formula && formula.forte ? formula.texto : lerParticula(p) || lerTexto(cs, contexto);
      }
      deslocamento += p.length + 1;
      return resultado;
    });
    // Coeficiente do elétron ("5 e-") volta a ficar colado: "5e-".
    return saida.join(' ').replace(/(\d) e-/g, '$1e-');
  }).join('\n');
};
