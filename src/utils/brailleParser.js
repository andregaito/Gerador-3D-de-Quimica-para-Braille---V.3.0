import { BRAILLE_MAP } from '../data/brailleMap';
import { analisarEspecie, pareceFormula, formatarEspecie, ESTADOS_FISICOS } from './formulaQuimica';

// ============================================================================
// TRADUTOR TEXTO -> CELAS BRAILLE (função pura: não lê nem escreve estado do React)
//
// Cada linha é dividida em palavras. Cada palavra é lida como:
//   - fórmula/espécie química (formulaQuimica.js): 2H2O, NH4+, SO4²⁻, Fe3+(aq)
//   - elétron (e-), sinal de equação (+, =) ou seta (→, ←, ⇌, ↔)
//   - número (2024, 3,5, 10%)
//   - texto comum em português (com acentos, hífen e pontuação)
//
// Regras da Grafia Química Braille (MEC, 2017) aplicadas aqui:
//   item 2  índices na parte de baixo da cela, sem sinal de número
//   item 4  coeficiente com sinal de número, colado na fórmula
//   item 5  estado físico entre parênteses, colado na fórmula
//   item 6  carga: ponto 5 + sinal de número + algarismo + sinal (235 ou 36)
//   6.3     elétron: 15 5 36, separado do coeficiente por uma cela vazia
//   cap. 7  setas entre espaços
//   orient. 5  fórmula no meio de um texto: duas celas vazias antes e depois
//   orient. 8  sinais de operação e de relação entre celas vazias
// ============================================================================

const { letters, lowerNumbers, standardNumbers, symbols, multiSymbols } = BRAILLE_MAP;

const DESCRICAO_SIMBOLO = {
  '(': 'Abre parêntese', ')': 'Fecha parêntese', '[': 'Abre colchete', ']': 'Fecha colchete',
  '.': 'Ponto', ',': 'Vírgula', ';': 'Ponto e vírgula', ':': 'Dois pontos', '!': 'Exclamação', '?': 'Interrogação',
  '-': 'Hífen', '"': 'Aspas', '“': 'Aspas', '”': 'Aspas', "'": 'Apóstrofo', '*': 'Asterisco',
  '%': 'Por cento', '—': 'Travessão', '…': 'Reticências'
};

const DESCRICAO_SETA = {
  '→': 'Seta para a direita', '←': 'Seta para a esquerda',
  '⇌': 'Seta de reversibilidade', '↔': 'Seta de ressonância'
};

// Variações de seta digitadas no teclado -> seta da Grafia Química.
const SETAS_DIGITADAS = [
  [/<=>|⇄|⇋|⇌/g, ' ⇌ '],
  [/<->|<-->|↔|⟷/g, ' ↔ '],
  [/-->|->|⟶|→|=>/g, ' → '],
  [/<--|<-|⟵|←/g, ' ← ']
];

const PONTUACAO_FINAL = /[.,;:!?…"”')\]]+$/;
const PONTUACAO_INICIAL = /^["“'([]+/;

let proximoGrupo = 1;
const novoGrupo = () => `g${proximoGrupo++}`;

const cela = (dots, label, description, extra = {}) => ({ dots, label, description, ...extra });
const espaco = (extra = {}) => cela([], ' ', 'Espaço', extra);

/** Celas de um sinal de várias celas (seta, %, travessão...), ligadas pelo mesmo grupo. */
const sinalComposto = (lista, label, description, extra = {}) => {
  const grupo = novoGrupo();
  return lista.map((dots, i) => cela(dots, i === 0 ? label : '', description, { grupo, ...extra }));
};

const numeroCima = (digitos, descricaoSinal = 'Sinal de número', extra = {}) => {
  const out = [cela(BRAILLE_MAP.numberSign, '#', descricaoSinal, extra)];
  for (const d of digitos) out.push(cela(standardNumbers[d], d, `Número ${d}`, extra));
  return out;
};

// ---------------------------------------------------------------------------
// Fórmula química
// ---------------------------------------------------------------------------
function celasDaEspecie(especie) {
  const q = { modo: 'quimica' };
  const out = [];
  if (especie.coeficiente) out.push(...numeroCima(especie.coeficiente, 'Coeficiente (sinal de número)', q));
  especie.partes.forEach(p => {
    if (p.tipo === 'elemento') {
      out.push(cela(BRAILLE_MAP.uppercaseIndicator, '⠨', 'Maiúscula', q));
      const [maiuscula, minuscula] = p.simbolo;
      out.push(cela(letters[maiuscula.toLowerCase()], maiuscula, `Letra ${maiuscula}`, q));
      if (minuscula) out.push(cela(letters[minuscula], minuscula, `Letra ${minuscula}`, q));
    } else if (p.tipo === 'indice') {
      for (const d of p.valor) out.push(cela(lowerNumbers[d], d, `Índice ${d}`, q));
    } else {
      out.push(cela(symbols[p.char], p.char, DESCRICAO_SIMBOLO[p.char], q));
    }
  });
  if (especie.carga) {
    out.push(cela(BRAILLE_MAP.chargeIndicator, '⠐', 'Indicador de carga', q));
    if (especie.carga.valor) out.push(...numeroCima(especie.carga.valor, 'Sinal de número', q));
    out.push(especie.carga.sinal === '+'
      ? cela(BRAILLE_MAP.plus, '+', 'Carga positiva', q)
      : cela(BRAILLE_MAP.minus, '-', 'Carga negativa', q));
  }
  especie.estados.forEach(e => {
    out.push(cela(symbols['('], '(', `Abre parêntese (estado ${ESTADOS_FISICOS[e]})`, q));
    for (const l of e) out.push(cela(letters[l], l, `Letra ${l}`, q));
    out.push(cela(symbols[')'], ')', 'Fecha parêntese', q));
  });
  return out;
}

// ---------------------------------------------------------------------------
// Texto comum (Língua Portuguesa)
// ---------------------------------------------------------------------------
const ehLetra = (c) => !!letters[c.toLowerCase()] && c.toLowerCase() !== c.toUpperCase();

function celasDoTexto(palavra, ignorados) {
  const out = [];
  const chars = [...palavra];
  const soLetras = chars.filter(ehLetra);
  // Palavra inteira em maiúsculas (UFRJ, QUÍMICA): sinal de caixa alta (46 46) uma vez só.
  const caixaAlta = soLetras.length >= 2 && soLetras.every(c => c === c.toUpperCase());
  if (caixaAlta) {
    const grupo = novoGrupo();
    BRAILLE_MAP.capsWordIndicator.forEach((dots, i) => out.push(cela(dots, i === 0 ? '⠨⠨' : '', 'Caixa alta', { grupo })));
  }

  let i = 0;
  while (i < chars.length) {
    const c = chars[i];
    if (c >= '0' && c <= '9') {
      // Número: sinal de número uma vez; vírgula decimal (2) e ponto de milhar (3) não repetem o sinal.
      const celasNumero = [cela(BRAILLE_MAP.numberSign, '#', 'Sinal de número')];
      while (i < chars.length) {
        const d = chars[i];
        if (d >= '0' && d <= '9') { celasNumero.push(cela(standardNumbers[d], d, `Número ${d}`)); i++; }
        else if ((d === ',' || d === '.') && /[0-9]/.test(chars[i + 1] || '')) { celasNumero.push(cela(symbols[d], d, d === ',' ? 'Vírgula decimal' : 'Ponto (milhar)')); i++; }
        else break;
      }
      out.push(...celasNumero);
      continue;
    }
    if (ehLetra(c)) {
      const minuscula = c.toLowerCase();
      if (c !== minuscula && !caixaAlta) out.push(cela(BRAILLE_MAP.uppercaseIndicator, '⠨', 'Maiúscula'));
      out.push(cela(letters[minuscula], c, `Letra ${c}`));
    } else if (multiSymbols[c]) {
      out.push(...sinalComposto(multiSymbols[c], c, DESCRICAO_SIMBOLO[c]));
    } else if (symbols[c]) {
      out.push(cela(symbols[c], c, DESCRICAO_SIMBOLO[c] || 'Símbolo'));
    } else if (c === '+') {
      out.push(cela(BRAILLE_MAP.plus, '+', 'Sinal de mais'));
    } else if (c === '=') {
      out.push(cela(BRAILLE_MAP.equals, '=', 'Sinal de igual'));
    } else if (c === '−' || c === '–') {
      out.push(cela(BRAILLE_MAP.minus, '-', 'Sinal de menos'));
    } else {
      ignorados.add(c);
    }
    i++;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Classificação das palavras
// ---------------------------------------------------------------------------

/** Tenta ler a palavra como espécie, aceitando parênteses/aspas em volta e pontuação no fim. */
function lerEspecieComPontuacao(palavra) {
  const direta = analisarEspecie(palavra);
  if (direta) return { especie: direta, antes: '', depois: '' };
  let antes = ''; let depois = ''; let miolo = palavra;
  const fim = miolo.match(PONTUACAO_FINAL);
  if (fim) { depois = fim[0]; miolo = miolo.slice(0, -depois.length); }
  const ini = miolo.match(PONTUACAO_INICIAL);
  if (ini) { antes = ini[0]; miolo = miolo.slice(antes.length); }
  if (!miolo || (!antes && !depois)) return null;
  // Devolve ao miolo os parênteses que fazem parte da fórmula: "(Fe(OH)2)" -> "Fe(OH)2" entre parênteses.
  const especie = analisarEspecie(miolo);
  if (!especie) return null;
  return { especie, antes, depois };
}

/**
 * Separa operadores colados: "2H2+O2" -> ["2H2", "+", "O2"], "A=B" -> ["A", "=", "B"].
 * Não separa a carga (H+, H+(aq), Fe+3).
 */
function separarOperadoresColados(palavra) {
  if (analisarEspecie(palavra)) return [palavra];
  const partes = [];
  let atual = '';
  const chars = [...palavra];
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const resto = chars.slice(i + 1).join('');
    const ehOperador = (c === '+' || c === '=') && atual && /^[A-Z([0-9]/.test(resto)
      && !/^\((aq|s|l|g|v)\)/.test(resto) && !/^\d+$/.test(resto);
    if (ehOperador) { partes.push(atual, c); atual = ''; } else atual += c;
  }
  if (atual) partes.push(atual);
  if (partes.length === 1) return partes;
  // Só aceita a separação se todas as partes forem fórmulas ou operadores.
  const valida = partes.every(p => p === '+' || p === '=' || analisarEspecie(p));
  return valida ? partes : [palavra];
}

function classificar(palavra) {
  if (DESCRICAO_SETA[palavra]) return { tipo: 'seta', seta: palavra };
  if (palavra === '+') return { tipo: 'operador', op: '+' };
  if (palavra === '=') return { tipo: 'operador', op: '=' };
  if (palavra === '-' || palavra === '−' || palavra === '–') return { tipo: 'operador', op: '-' };
  let m = palavra.match(/^(\d*)e[-−⁻]$/);
  if (m) return { tipo: 'eletron', coeficiente: m[1] };
  m = palavra.match(/^(\d+)([+\-−]|[⁺⁻])$/);
  if (m) return { tipo: 'cargaSolta', valor: m[1] === '1' ? '' : m[1], sinal: m[2] === '+' || m[2] === '⁺' ? '+' : '-' };
  const especie = lerEspecieComPontuacao(palavra);
  if (especie) return { tipo: 'especie', ...especie };
  return { tipo: 'texto', texto: palavra };
}

// ---------------------------------------------------------------------------
// Tradução de uma linha
// ---------------------------------------------------------------------------
function traduzirLinha(linha, ignorados, interpretacoes, leitura) {
  // 1. Palavras e espaços, com as setas separadas por espaços.
  let normal = linha;
  SETAS_DIGITADAS.forEach(([re, troca]) => { normal = normal.replace(re, troca); });
  // Setas entre exatamente uma cela vazia de cada lado (Grafia Química, orientação 9).
  normal = normal.replace(/[ \t]*(→|←|⇌|↔)[ \t]*/g, (_, seta, pos) => `${pos === 0 ? '' : ' '}${seta} `).replace(/ +$/, '');
  const brutas = normal.split(/(\s+)/).filter(t => t !== '');
  const tokens = [];
  brutas.forEach(t => {
    if (/^\s+$/.test(t)) { tokens.push({ tipo: 'espaco', n: t.replace(/\t/g, '  ').length }); return; }
    separarOperadoresColados(t).forEach(p => tokens.push(classificar(p)));
  });

  // 2. Carga digitada separada da fórmula ("SO4 2-"): junta na espécie anterior.
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.tipo !== 'cargaSolta') continue;
    const anterior = tokens[i - 1]?.tipo === 'espaco' ? tokens[i - 2] : tokens[i - 1];
    if (anterior && anterior.tipo === 'especie' && !anterior.especie.carga && !anterior.depois && !anterior.especie.estados.length) {
      anterior.especie = { ...anterior.especie, carga: { valor: t.valor, sinal: t.sinal }, ambigua: false };
      tokens.splice(tokens[i - 1]?.tipo === 'espaco' ? i - 1 : i, tokens[i - 1]?.tipo === 'espaco' ? 2 : 1);
      i--;
    } else {
      tokens[i] = { tipo: 'texto', texto: `${t.valor}${t.sinal}` };
    }
  }

  // 3. Fórmula no meio de texto: duas celas vazias em volta (orientação 5).
  const formulaNoTexto = (t) => t && t.tipo === 'especie' && pareceFormula(t.especie);
  const temTexto = tokens.some(t => t.tipo === 'texto' && /\p{L}{2,}/u.test(t.texto) && !lerEspecieComPontuacao(t.texto));
  const ehSinalEquacao = (t) => t && (t.tipo === 'seta' || t.tipo === 'operador');

  const out = [];
  let lida = ''; // a linha inteira como foi entendida, com sinais e setas
  const palavras = tokens.filter(t => t.tipo !== 'espaco');
  palavras.forEach((t, k) => {
    if (k > 0) {
      // Quantos espaços o usuário digitou entre esta palavra e a anterior.
      const idx = tokens.indexOf(t);
      const espacoDigitado = tokens[idx - 1]?.tipo === 'espaco' ? tokens[idx - 1].n : 0;
      const anterior = palavras[k - 1];
      let n = espacoDigitado;
      if (ehSinalEquacao(t) || ehSinalEquacao(anterior)) n = Math.max(n, 1); // sinais sempre entre celas vazias
      if (temTexto && (formulaNoTexto(t) || formulaNoTexto(anterior)) && n > 0) n = Math.max(n, 2);
      for (let s = 0; s < n; s++) out.push(espaco());
      if (n > 0) lida += ' ';
    } else {
      const idx = tokens.indexOf(t);
      if (tokens[idx - 1]?.tipo === 'espaco') for (let s = 0; s < tokens[idx - 1].n; s++) out.push(espaco());
    }

    lida += textoEntendido(t);
    if (t.tipo === 'especie') {
      if (t.antes) out.push(...celasDoTexto(t.antes, ignorados));
      out.push(...celasDaEspecie(t.especie));
      if (t.depois) out.push(...celasDoTexto(t.depois, ignorados));
      if (t.especie.coeficiente || t.especie.carga || t.especie.estados.length || t.especie.partes.some(p => p.tipo === 'indice')) {
        interpretacoes.push({ formatada: formatarEspecie(t.especie), ambigua: t.especie.ambigua });
      }
    } else if (t.tipo === 'seta') {
      out.push(...sinalComposto(BRAILLE_MAP.arrows[t.seta], t.seta, DESCRICAO_SETA[t.seta], { modo: 'quimica' }));
    } else if (t.tipo === 'operador') {
      if (t.op === '+') out.push(cela(BRAILLE_MAP.plus, '+', 'Sinal de mais', { modo: 'quimica' }));
      else if (t.op === '=') out.push(cela(BRAILLE_MAP.equals, '=', 'Sinal de igual', { modo: 'quimica' }));
      else out.push(cela(BRAILLE_MAP.minus, '-', 'Sinal de menos (traço)'));
    } else if (t.tipo === 'eletron') {
      if (t.coeficiente) { out.push(...numeroCima(t.coeficiente, 'Coeficiente (sinal de número)', { modo: 'quimica' })); out.push(espaco()); }
      out.push(...sinalComposto(BRAILLE_MAP.electron, 'e⁻', 'Elétron', { modo: 'quimica' }));
      interpretacoes.push({ formatada: `${t.coeficiente}e⁻`, ambigua: false });
    } else {
      out.push(...celasDoTexto(t.texto, ignorados));
    }
  });

  leitura.push(lida);

  // Espaços no fim da linha também viram celas vazias.
  const ultimo = tokens[tokens.length - 1];
  if (ultimo && ultimo.tipo === 'espaco' && palavras.length) for (let s = 0; s < ultimo.n; s++) out.push(espaco());
  return out;
}

/** Como um pedaço da linha foi entendido, escrito em tinta: "H₂O(l)", "→", "+". */
function textoEntendido(t) {
  if (t.tipo === 'especie') return `${t.antes}${formatarEspecie(t.especie)}${t.depois}`;
  if (t.tipo === 'seta') return t.seta;
  if (t.tipo === 'operador') return t.op;
  if (t.tipo === 'eletron') return `${t.coeficiente}e⁻`;
  return t.texto;
}

/**
 * Tradução completa: { celas, ignorados, interpretacoes, leitura }.
 * - celas: lista de { dots, label, description, isNewline?, grupo?, modo? }
 * - ignorados: caracteres digitados que não têm representação e ficaram de fora
 * - interpretacoes: como cada fórmula foi entendida (ex.: "NH₄⁺"), para conferir na tela
 * - leitura: o texto inteiro como foi entendido, com os sinais e as setas da equação
 */
export function traduzirParaBraille(rawText) {
  const ignorados = new Set();
  const interpretacoes = [];
  const texto = (rawText || '').replace(/\r/g, '');
  if (!texto.trim()) return { celas: [], ignorados: [], interpretacoes: [], leitura: '' };

  const celas = [];
  const leitura = [];
  texto.split('\n').forEach((linha, i) => {
    if (i > 0) celas.push({ isNewline: true, dots: [], label: '↵', description: 'Parágrafo' });
    celas.push(...traduzirLinha(linha, ignorados, interpretacoes, leitura));
  });
  return { celas, ignorados: [...ignorados], interpretacoes, leitura: leitura.join('\n') };
}

/** Converte um texto em lista de celas Braille (compatível com a versão anterior). */
export const parseBraille = (rawText) => traduzirParaBraille(rawText).celas;

// Converte a lista de celas geradas por parseBraille em uma string Unicode Braille.
export const cellsToBrailleUnicode = (cells) => cells.map(cell => {
  if (cell.isNewline) return '\n';
  let code = 10240;
  if (cell.dots) { cell.dots.forEach(d => { if (d >= 1 && d <= 6) code += Math.pow(2, d - 1); }); }
  return String.fromCharCode(code);
}).join('');

// Lista (sem repetição) os caracteres digitados que não têm representação na
// tabela Braille e por isso não entram na peça 3D. Usado para avisar o usuário
// em vez de descartá-los em silêncio.
export const caracteresIgnorados = (rawText) => (rawText ? traduzirParaBraille(rawText).ignorados : []);

// ---------------------------------------------------------------------------
// Quebra automática de linha (translineação)
// ---------------------------------------------------------------------------

/**
 * Quebra as linhas que passam de `maxCelas`, sempre entre palavras (nunca no
 * meio de uma fórmula ou de uma seta). Na continuação de fórmulas e equações,
 * a linha seguinte começa com duas celas vazias (Grafia Química, orientação 12).
 * Uma palavra maior que a linha inteira é cortada; no texto comum o corte
 * recebe hífen.
 */
export function quebrarLinhas(celas, maxCelas) {
  if (!maxCelas || maxCelas < 4) return celas;
  const linhas = [[]];
  celas.forEach(c => { if (c.isNewline) linhas.push(c, []); else linhas[linhas.length - 1].push(c); });

  const out = [];
  const quebra = () => ({ isNewline: true, automatica: true, dots: [], label: '↵', description: 'Quebra de linha automática' });

  linhas.forEach(item => {
    if (!Array.isArray(item)) { out.push(item); return; }
    if (item.length <= maxCelas) { out.push(...item); return; }
    // Linha só de química (fórmula ou equação): pode cortar a palavra longa sem hífen.
    const quimica = item.some(c => c.modo === 'quimica');
    const ehQuimica = (celasPalavra) => celasPalavra.some(c => c.modo === 'quimica');
    // Recuo de duas celas só quando a quebra cai no meio da parte química
    // (continuação de equação); texto comum continua na margem.
    let recuo = 0;
    let ultimaPalavraQuimica = false;

    // Agrupa em palavras (sequências sem espaço) e espaços.
    const blocos = [];
    item.forEach(c => {
      const ehEspaco = c.description === 'Espaço';
      const ultimo = blocos[blocos.length - 1];
      if (ultimo && ultimo.espaco === ehEspaco) ultimo.celas.push(c); else blocos.push({ espaco: ehEspaco, celas: [c] });
    });

    let linha = [];
    const fecharLinha = () => {
      while (linha.length && linha[linha.length - 1].description === 'Espaço') linha.pop();
      out.push(...linha, quebra());
      linha = Array.from({ length: recuo }, () => espaco({ recuo: true }));
    };
    blocos.forEach(b => {
      if (b.espaco) { if (linha.some(c => !c.recuo)) linha.push(...b.celas); return; }
      let palavra = b.celas;
      const palavraQuimica = ehQuimica(palavra);
      recuo = palavraQuimica && ultimaPalavraQuimica ? 2 : 0;
      if (linha.some(c => !c.recuo) && linha.length + palavra.length > maxCelas) fecharLinha();
      ultimaPalavraQuimica = palavraQuimica;
      while (linha.length + palavra.length > maxCelas) {
        const cabe = Math.max(maxCelas - linha.length - (quimica ? 0 : 1), 1);
        linha.push(...palavra.slice(0, cabe));
        if (!quimica) linha.push(cela(BRAILLE_MAP.minus, '-', 'Hífen (palavra continua na linha seguinte)'));
        palavra = palavra.slice(cabe);
        fecharLinha();
      }
      linha.push(...palavra);
    });
    while (linha.length && linha[linha.length - 1].description === 'Espaço') linha.pop();
    out.push(...linha);
  });
  return out;
}

/** Quantas celas tem a linha mais longa (para estimar o tamanho da placa antes de gerar). */
export function medirLinhas(celas) {
  let maior = 0; let atual = 0; let linhas = celas.length ? 1 : 0;
  celas.forEach(c => {
    if (c.isNewline) { linhas++; atual = 0; } else { atual++; maior = Math.max(maior, atual); }
  });
  return { celasPorLinha: maior, linhas };
}

// ---------------------------------------------------------------------------
// Prévia falada: descreve as celas em voz alta para conferir antes de imprimir
// ---------------------------------------------------------------------------
const pontosFalados = (dots) => {
  if (!dots || !dots.length) return 'cela vazia';
  const ordenados = [...dots].sort((a, b) => a - b);
  return `${ordenados.length === 1 ? 'ponto' : 'pontos'} ${ordenados.join(', ')}`;
};

/**
 * Lista de frases, uma por sinal: "Maiúscula, pontos 4, 6", "Letra F, pontos 1, 2, 4",
 * "Seta para a direita, duas celas: pontos 2, 5; pontos 1, 2, 3, 5".
 * Espaços seguidos viram "espaço" uma vez; quebras de linha viram "nova linha".
 */
export function descreverCelasParaVoz(celas, { comPontos = true } = {}) {
  const frases = [];
  for (let i = 0; i < celas.length; i++) {
    const c = celas[i];
    if (c.isNewline) { frases.push(c.automatica ? 'continua na linha seguinte' : 'nova linha'); continue; }
    if (c.description === 'Espaço') {
      let n = 1;
      while (celas[i + 1] && celas[i + 1].description === 'Espaço') { n++; i++; }
      frases.push(n === 1 ? 'espaço' : `${n} espaços`);
      continue;
    }
    if (c.grupo) {
      const grupo = [c];
      while (celas[i + 1] && celas[i + 1].grupo === c.grupo) { grupo.push(celas[i + 1]); i++; }
      frases.push(comPontos
        ? `${c.description}, ${grupo.length} celas: ${grupo.map(g => pontosFalados(g.dots)).join('; ')}`
        : c.description);
      continue;
    }
    frases.push(comPontos ? `${c.description}, ${pontosFalados(c.dots)}` : c.description);
  }
  return frases;
}
