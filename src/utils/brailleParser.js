import { BRAILLE_MAP } from '../data/brailleMap';
import { analisarEspecie, normalizarFormulaGeral, pareceFormula, formatarEspecie, ESTADOS_FISICOS, FRACOES, SOBRESCRITOS, SUBSCRITOS } from './formulaQuimica';
import { notaDeSubniveis, notasDaEspecie } from './notasDeLeitura';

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
//   2.1     fórmula geral (CnH2n+2): 34 + índice, com 26 e 35 em volta da soma
//   cap. 3  número atômico (34) e depois número de massa (16), antes do símbolo
//   item 4  coeficiente com sinal de número, colado na fórmula
//   item 5  estado físico entre parênteses, colado na fórmula
//   item 6  carga: ponto 5 + sinal de número + algarismo + sinal (235 ou 36)
//   6.3     elétron: 15 5 36, separado do coeficiente por uma cela vazia
//   cap. 7  setas entre espaços
//   cap. 8  ligações simples (5 2), dupla (56 23) e tripla (456 123)
//   18.2    °C, °F, Å e K colados no número
//   orient. 5  fórmula no meio de um texto: duas celas vazias antes e depois
//   orient. 8  sinais de operação e de relação entre celas vazias
// ============================================================================

const { letters, lowerNumbers, standardNumbers, symbols, multiSymbols, sinaisMatematicos, letrasGregas, prefixoGrego } = BRAILLE_MAP;

const DESCRICAO_SIMBOLO = {
  '(': 'Abre parêntese', ')': 'Fecha parêntese', '[': 'Abre colchete', ']': 'Fecha colchete',
  '.': 'Ponto', ',': 'Vírgula', ';': 'Ponto e vírgula', ':': 'Dois pontos', '!': 'Exclamação', '?': 'Interrogação',
  '-': 'Hífen', '"': 'Aspas', '“': 'Aspas', '”': 'Aspas', "'": 'Apóstrofo', '*': 'Asterisco',
  '%': 'Por cento', '—': 'Travessão', '…': 'Reticências', '/': 'Barra', 'Å': 'Angström', '•': 'Círculo',
  '↑': 'Seta para cima (gás)', '↓': 'Seta para baixo (precipitado)',
  '×': 'Multiplicado por', '÷': 'Dividido por', '<': 'Menor que', '>': 'Maior que', '·': 'Ponto de multiplicação', '°': 'Grau'
};

const DESCRICAO_LIGACAO = { 1: 'Ligação simples', 2: 'Ligação dupla', 3: 'Ligação tripla' };

// Caracteres diferentes com o mesmo sentido (mu e micro, delta e incremento, grau e ordinal).
const EQUIVALENTES = [
  [/℃/g, '°C'], [/℉/g, '°F'], [/º(?=\s*[CF](?![\p{L}]))/gu, '°'], [/\u00B5/g, 'μ'], [/\u2206/g, 'Δ'], [/\u2126/g, 'Ω'], [/\u212B/g, 'Å'],
  // 10^23, m^2, 10^-3: expoente. Com o sinal depois (Fe^3+) é carga, lida em formulaQuimica.js.
  [/(?<=[\p{L}\d)])\^([+\-−]?)(\d+)(?![\d+\-−])/gu, (_, sinal, n) => (sinal ? (sinal === '+' ? '⁺' : '⁻') : '') + [...n].map(d => SOBRESCRITOS[+d]).join('')],
  [/ς/g, 'σ'], [/ϕ/g, 'φ'], [/ϵ/g, 'ε'], [/[⋅∙]/g, '·']
];

// Partículas das equações nucleares: ¹₀n, ⁰₋₁e, ⁴₂α.
const PARTICULA = /^\d*[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+[₀₁₂₃₄₅₆₇₈₉₊₋]*[a-zα-ω][⁺⁻]?$/;
// Número de massa e atômico antes de uma partícula, na ordem da escrita em tinta.
const INDICES_DA_PARTICULA = /^([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)([₀₁₂₃₄₅₆₇₈₉₊₋]+)(?=[a-zα-ω])/;
// Substâncias genéricas de uma equação: A + B → C, aA + bB ⇌ cC.
const GENERICA = /^(\d+|[a-z])?[A-Z]$/;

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

/** Índice com letra: Cₙ = 34 n; H₂ₙ₊₂ = 34 (26) 2n+2 (35), com os parênteses auxiliares só na soma. */
const celasDoIndiceGeral = (valor, q) => {
  const [, digitos, letra, sinal, numero] = valor.match(/^(\d*)([a-z])(?:([+-])(\d+))?$/);
  const out = [cela(BRAILLE_MAP.indicadorInferior, '↓', 'Indicador de índice inferior', q)];
  if (sinal) out.push(cela(BRAILLE_MAP.parentesesAuxiliares.abre, '(', 'Abre parêntese auxiliar', q));
  if (digitos) out.push(...numeroCima(digitos, undefined, q));
  out.push(cela(letters[letra], letra, `Letra ${letra}`, q));
  if (sinal) {
    out.push(sinal === '+' ? cela(BRAILLE_MAP.plus, '+', 'Sinal de mais', q) : cela(BRAILLE_MAP.minus, '-', 'Sinal de menos', q));
    out.push(...numeroCima(numero, undefined, q), cela(BRAILLE_MAP.parentesesAuxiliares.fecha, ')', 'Fecha parêntese auxiliar', q));
  }
  return out;
};

/** Fração abreviada: numerador na parte de baixo da cela, denominador na de cima (½ = 3456 2 12). */
const fracao = (valor, extra = {}) => {
  const [n, d] = valor.split('/');
  return [
    cela(BRAILLE_MAP.numberSign, '#', 'Sinal de número (fração)', extra),
    ...[...n].map(x => cela(lowerNumbers[x], x, `Numerador ${x}`, extra)),
    ...[...d].map(x => cela(standardNumbers[x], x, `Denominador ${x}`, extra))
  ];
};

/** Coeficiente: 2, 0,5, 1/2 ou 1½. */
const celasDoCoeficiente = (valor, q) => {
  if (/^[nx]$/.test(valor)) return [cela(letters[valor], valor, `Letra ${valor}`, q)];
  if (valor.includes('/')) return fracao(valor, q);
  const out = [cela(BRAILLE_MAP.numberSign, '#', 'Coeficiente (sinal de número)', q)];
  for (const c of valor) {
    if (FRACOES[c]) out.push(...fracao(FRACOES[c], q));
    else out.push(symbols[c] ? cela(symbols[c], c, 'Vírgula decimal', q) : cela(standardNumbers[c], c, `Número ${c}`, q));
  }
  return out;
};

const ehSobrescrito = (c) => SOBRESCRITOS.includes(c) || c === '⁺' || c === '⁻';
const CARGA_SOBRESCRITA = /^[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]$/;
const ehSubscrito = (c) => SUBSCRITOS.includes(c) || c === '₊' || c === '₋';

/** Carga elétrica dentro de um texto: ponto 5 + número + sinal (Grafia Química, cap. 6). */
function celasDaCarga(trecho) {
  const chars = [...trecho];
  const valor = chars.slice(0, -1).map(c => SOBRESCRITOS.indexOf(c)).join('');
  const positiva = '⁺+'.includes(chars[chars.length - 1]);
  return [
    cela(BRAILLE_MAP.chargeIndicator, '⠐', 'Indicador de carga'),
    ...(valor && valor !== '1' ? numeroCima(valor) : []),
    positiva ? cela(BRAILLE_MAP.plus, '+', 'Carga positiva') : cela(BRAILLE_MAP.minus, '-', 'Carga negativa')
  ];
}

/** Expoente ou índice com indicador de posição: 10²³ = 16 + número; mol⁻¹ = 16 + sinal + número. */
function celasDePosicao(trecho, superior) {
  const nome = superior ? 'Expoente' : 'Índice inferior';
  const out = [cela(superior ? BRAILLE_MAP.indicadorSuperior : BRAILLE_MAP.indicadorInferior, superior ? '↑' : '↓', `Indicador de posição (${nome.toLowerCase()})`)];
  let digitos = '';
  const fechar = () => { if (digitos) out.push(...numeroCima(digitos)); digitos = ''; };
  for (const c of trecho) {
    const n = (superior ? SOBRESCRITOS : SUBSCRITOS).indexOf(c);
    if (n >= 0) { digitos += n; continue; }
    fechar();
    out.push('⁺₊'.includes(c) ? cela(BRAILLE_MAP.plus, '+', 'Sinal de mais') : cela(BRAILLE_MAP.minus, '-', 'Sinal de menos'));
  }
  fechar();
  return out;
}

// ---------------------------------------------------------------------------
// Fórmula química
// ---------------------------------------------------------------------------
function celasDaEspecie(especie) {
  const q = { modo: 'quimica' };
  const out = [];
  const radical = () => cela(BRAILLE_MAP.radical, '•', 'Radical livre', q);
  if (especie.radical === 'inicio') out.push(radical());
  if (especie.coeficiente) out.push(...celasDoCoeficiente(especie.coeficiente, q));
  especie.partes.forEach(p => {
    if (p.tipo === 'elemento') {
      out.push(cela(BRAILLE_MAP.uppercaseIndicator, '⠨', 'Maiúscula', q));
      const [maiuscula, minuscula] = p.simbolo;
      out.push(cela(letters[maiuscula.toLowerCase()], maiuscula, `Letra ${maiuscula}`, q));
      if (minuscula) out.push(cela(letters[minuscula], minuscula, `Letra ${minuscula}`, q));
    } else if (p.tipo === 'indice') {
      for (const d of p.valor) out.push(cela(lowerNumbers[d], d, `Índice ${d}`, q));
    } else if (p.tipo === 'indiceGeral') {
      out.push(...celasDoIndiceGeral(p.valor, q));
    } else if (p.tipo === 'atomico') {
      out.push(cela(BRAILLE_MAP.indicadorInferior, '↓', 'Indicador de número atômico', q), ...numeroCima(p.valor, undefined, q));
    } else if (p.tipo === 'massa') {
      out.push(cela(BRAILLE_MAP.indicadorSuperior, '↑', 'Indicador de número de massa', q), ...numeroCima(p.valor, undefined, q));
      if (p.metaestavel) out.push(cela(letters.m, 'm', 'Letra m (isótopo metaestável)', q));
    } else if (p.tipo === 'ligacao') {
      out.push(...sinalComposto(BRAILLE_MAP.ligacoes[p.ordem], p.char, DESCRICAO_LIGACAO[p.ordem], q));
    } else if (p.tipo === 'adicao') {
      out.push(cela(sinaisMatematicos['·'], '·', 'Ponto (hidrato)', q));
    } else if (p.tipo === 'coeficiente') {
      out.push(...celasDoCoeficiente(p.valor, q));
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
  if (especie.literal) {
    out.push(especie.literal.sinal === '+'
      ? cela(BRAILLE_MAP.plus, '+', 'Sinal de mais', q)
      : cela(BRAILLE_MAP.minus, '-', 'Hífen', q));
    out.push(...numeroCima(especie.literal.numero, undefined, q));
  }
  if (especie.radical === 'fim') out.push(radical());
  especie.estados.forEach(e => {
    out.push(cela(symbols['('], '(', `Abre parêntese (estado ${ESTADOS_FISICOS[e]})`, q));
    for (const l of e) out.push(cela(letters[l], l, `Letra ${l}`, q));
    out.push(cela(symbols[')'], ')', 'Fecha parêntese', q));
  });
  if (especie.seta) out.push(...sinalComposto(multiSymbols[especie.seta], especie.seta, DESCRICAO_SIMBOLO[especie.seta], q));
  return out;
}

// ---------------------------------------------------------------------------
// Texto comum (Língua Portuguesa)
// ---------------------------------------------------------------------------
// As letras de a a j têm as mesmas celas dos algarismos: coladas num número, levam o
// ponto 5 (3d⁴: Grafia Química, cap. 11; 17a: Grafia da Língua Portuguesa, §16c).
const LETRA_COM_CELA_DE_ALGARISMO = /^[a-j]$/;
const ehAlgarismo = (celula) => /^(Número|Denominador) \d$/.test(celula?.description || '');

const ehLetra = (c) => !!letters[c.toLowerCase()] && c.toLowerCase() !== c.toUpperCase();

function celasDoTexto(palavra, ignorados) {
  const out = [];
  const chars = [...palavra];
  const soLetras = chars.filter(ehLetra);
  // Palavra inteira em maiúsculas (UFRJ, QUÍMICA): sinal de caixa alta (46 46) uma vez só.
  const temDipolo = /δ[⁺⁻]/.test(palavra); // Hδ⁺-Oδ⁻ são símbolos de elementos, não uma sigla
  const caixaAlta = soLetras.length >= 2 && !palavra.includes('·') && soLetras.every(c => c === c.toUpperCase()) && !temDipolo;
  if (caixaAlta) {
    const grupo = novoGrupo();
    BRAILLE_MAP.capsWordIndicator.forEach((dots, i) => out.push(cela(dots, i === 0 ? '⠨⠨' : '', 'Caixa alta', { grupo })));
  }

  let i = 0;
  let inicioDoSimbolo = -1; // símbolo da partícula (⁰₋₁e): fica sem o ponto 5 até a revisão do IBC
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
    if (ehSobrescrito(c) || ehSubscrito(c)) {
      const doMesmoTipo = ehSobrescrito(c) ? ehSobrescrito : ehSubscrito;
      let trecho = '';
      const antes = chars[i - 1] || '';
      // Partícula (⁴₂α, ¹₀n): o número de baixo vem primeiro, como nos elementos (Grafia Química, cap. 3).
      const daParticula = !ehLetra(antes) && !letrasGregas[antes] && !/[)\]]/.test(antes) && chars.slice(i).join('').match(INDICES_DA_PARTICULA);
      if (daParticula) {
        const [tudo, massa, atomico] = daParticula;
        out.push(...celasDePosicao(atomico, false), ...celasDePosicao(massa, true));
        i += [...tudo].length;
        inicioDoSimbolo = i;
        continue;
      }
      while (i < chars.length && doMesmoTipo(chars[i])) trecho += chars[i++];
      // Número antes do sinal, depois de um símbolo (A⁻, X²⁺), é carga; sinal antes do número (mol⁻¹) é expoente.
      const ehCarga = CARGA_SOBRESCRITA.test(trecho) && (ehLetra(antes) || !!letrasGregas[antes.toLowerCase()] || ehSubscrito(antes) || antes === ')' || antes === ']');
      out.push(...(ehCarga ? celasDaCarga(trecho) : celasDePosicao(trecho, ehSobrescrito(c))));
      continue;
    }
    if (c === 'δ' && /[⁺⁻]/.test(chars[i + 1] || '')) {
      // Dipolo (Hδ⁺): o indicador de carga vem antes do delta (Grafia Química, 6.4).
      const [indicador, sinal] = celasDaCarga(chars[i + 1]);
      out.push(indicador, ...sinalComposto([prefixoGrego.minuscula, letrasGregas['δ']], c, `Letra grega ${c}`), sinal);
      i += 2;
      if (/[-−–]/.test(chars[i] || '') && /[A-Z]/.test(chars[i + 1] || '')) {
        out.push(...sinalComposto(BRAILLE_MAP.ligacoes[1], chars[i], DESCRICAO_LIGACAO[1]));
        i++;
      }
      continue;
    }
    if (c === '°' && i > 0 && ehLetra(chars[i - 1])) {
      // ΔH°: a norma escreve como expoente zero (Grafia Química, cap. 18).
      out.push(...celasDePosicao('⁰', true));
    } else if (FRACOES[c]) {
      out.push(...fracao(FRACOES[c]));
    } else if (letrasGregas[c.toLowerCase()]) {
      const minuscula = c.toLowerCase();
      const prefixo = c === minuscula ? prefixoGrego.minuscula : prefixoGrego.maiuscula;
      out.push(...sinalComposto([prefixo, letrasGregas[minuscula]], c, `Letra grega ${c}`));
    } else if (sinaisMatematicos[c]) {
      out.push(cela(sinaisMatematicos[c], c, DESCRICAO_SIMBOLO[c]));
    } else if (c === '≡') {
      out.push(...sinalComposto(BRAILLE_MAP.ligacoes[3], c, DESCRICAO_LIGACAO[3]));
    } else if (ehLetra(c)) {
      const minuscula = c.toLowerCase();
      if (c !== minuscula && !caixaAlta) out.push(cela(BRAILLE_MAP.uppercaseIndicator, '⠨', 'Maiúscula'));
      if (LETRA_COM_CELA_DE_ALGARISMO.test(c) && i !== inicioDoSimbolo && ehAlgarismo(out[out.length - 1])) {
        out.push(cela(BRAILLE_MAP.sinalDeMinuscula, '⠐', 'Sinal de letra minúscula'));
      }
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
function lerEspecieComPontuacao(palavra, opcoes) {
  const direta = analisarEspecie(palavra, opcoes);
  if (direta) return { especie: direta, bruto: palavra, antes: '', depois: '' };
  let antes = ''; let depois = ''; let miolo = palavra;
  const fim = miolo.match(PONTUACAO_FINAL);
  if (fim) { depois = fim[0]; miolo = miolo.slice(0, -depois.length); }
  const ini = miolo.match(PONTUACAO_INICIAL);
  if (ini) { antes = ini[0]; miolo = miolo.slice(antes.length); }
  if (!miolo || (!antes && !depois)) return null;
  // Devolve ao miolo os parênteses que fazem parte da fórmula: "(Fe(OH)2)" -> "Fe(OH)2" entre parênteses.
  const especie = analisarEspecie(miolo, opcoes);
  if (!especie) return null;
  return { especie, bruto: miolo, antes, depois };
}

/**
 * Separa íons escritos juntos, para cada carga sair com o indicador de carga:
 * "Na⁺Cl⁻" -> ["Na⁺", "Cl⁻"], "Fe²⁺/Fe³⁺" -> ["Fe²⁺", "/", "Fe³⁺"],
 * "[H⁺][OH⁻]" -> ["[H⁺]", "[OH⁻]"]. null se algum pedaço não for fórmula.
 */
function separarIonsColados(palavra) {
  const partes = palavra.split('/')
    .flatMap((p, i) => (i ? ['/', p] : [p]))
    .flatMap(p => p.replace(/([⁺⁻])(?=[A-Z]|[[(][A-Z[])/g, '$1\n').replace(/\](?=\[)/g, ']\n').split('\n'));
  if (partes.length < 2) return null;
  const lidas = partes.filter(p => p !== '/').map(p => lerEspecieComPontuacao(p));
  return lidas.every(Boolean) && lidas.some(l => l.especie.carga) ? partes : null;
}

/**
 * Separa operadores colados: "2H2+O2" -> ["2H2", "+", "O2"], "A=B" -> ["A", "=", "B"].
 * Não separa a carga (H+, H+(aq)) nem o que está escrito como C-14 e Fe+3. Numa
 * equação com seta, o = colado é ligação dupla (CH2=CH2+H2→CH3-CH3).
 */
function separarOperadoresColados(palavra, temSeta) {
  if (analisarEspecie(palavra)) return [palavra];
  const ions = separarIonsColados(palavra);
  if (ions) return ions;
  const partes = [];
  let atual = '';
  const chars = [...normalizarFormulaGeral(palavra)]; // o + de CnH2n+2 faz parte do índice
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const resto = chars.slice(i + 1).join('');
    const ehOperador = (c === '+' || (c === '=' && !temSeta)) && atual && /^[A-Z([0-9⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉½⅓⅔¼¾]|^[a-z][A-Z](?![A-Za-z])/.test(resto)
      && !/^\((aq|s|l|g|v)\)/.test(resto) && !/^\d+$/.test(resto);
    if (ehOperador) { partes.push(atual, c); atual = ''; } else atual += c;
  }
  if (atual) partes.push(atual);
  if (partes.length === 1) return partes;
  // Só aceita a separação se todas as partes forem fórmulas ou operadores.
  const valida = partes.every(p => p === '+' || p === '=' || PARTICULA.test(p) || (temSeta && GENERICA.test(p)) || analisarEspecie(p));
  return valida ? partes : [palavra];
}

function classificar(palavra, opcoes) {
  if (DESCRICAO_SETA[palavra]) return { tipo: 'seta', seta: palavra };
  if (palavra === '+') return { tipo: 'operador', op: '+' };
  if (palavra === '=') return { tipo: 'operador', op: '=' };
  if (palavra === '-' || palavra === '−' || palavra === '–') return { tipo: 'operador', op: '-' };
  let m = palavra.match(/^(\d*)e[-−⁻]$/);
  if (m) return { tipo: 'eletron', coeficiente: m[1] };
  m = palavra.match(/^(\d+)([+\-−]|[⁺⁻])$/);
  if (m) return { tipo: 'cargaSolta', valor: m[1] === '1' ? '' : m[1], sinal: m[2] === '+' || m[2] === '⁺' ? '+' : '-' };
  const especie = lerEspecieComPontuacao(palavra, opcoes);
  if (especie) return { tipo: 'especie', ...especie };
  return { tipo: 'texto', texto: palavra };
}

// ---------------------------------------------------------------------------
// Tradução de uma linha
// ---------------------------------------------------------------------------
function traduzirLinha(linha, { ignorados, interpretacoes, leitura, notas, opcoes }) {
  // 1. Palavras e espaços, com as setas separadas por espaços.
  let normal = linha;
  SETAS_DIGITADAS.forEach(([re, troca]) => { normal = normal.replace(re, troca); });
  // Setas entre exatamente uma cela vazia de cada lado (Grafia Química, orientação 9).
  normal = normal.replace(/[ \t]*(→|←|⇌|↔)[ \t]*/g, (_, seta, pos) => `${pos === 0 ? '' : ' '}${seta} `).replace(/ +$/, '');
  const brutas = normal.split(/(\s+)/).filter(t => t !== '');
  const temSeta = brutas.some(t => DESCRICAO_SETA[t]);
  const tokens = [];
  brutas.forEach(t => {
    if (/^\s+$/.test(t)) { tokens.push({ tipo: 'espaco', n: t.replace(/\t/g, '  ').length }); return; }
    separarOperadoresColados(t, temSeta).forEach(p => tokens.push(classificar(p, opcoes)));
  });

  // 2. Carga digitada separada da fórmula ("SO4 2-"): junta na espécie anterior.
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.tipo !== 'cargaSolta') continue;
    const anterior = tokens[i - 1]?.tipo === 'espaco' ? tokens[i - 2] : tokens[i - 1];
    if (anterior && anterior.tipo === 'especie' && !anterior.especie.carga && !anterior.especie.literal && !anterior.depois && !anterior.especie.estados.length) {
      anterior.especie = { ...anterior.especie, carga: { valor: t.valor, sinal: t.sinal }, ambigua: false };
      tokens.splice(tokens[i - 1]?.tipo === 'espaco' ? i - 1 : i, tokens[i - 1]?.tipo === 'espaco' ? 2 : 1);
      i--;
    } else {
      tokens[i] = { tipo: 'texto', texto: `${t.valor}${t.sinal}` };
    }
  }

  // 3. Fórmula no meio de texto: duas celas vazias em volta (orientação 5).
  const formulaNoTexto = (t) => t && t.tipo === 'especie' && pareceFormula(t.especie);
  const temTexto = tokens.some(t => t.tipo === 'texto' && !EXPRESSAO.test(t.texto) && /\p{L}{2,}/u.test(t.texto) && !lerEspecieComPontuacao(t.texto));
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
      // °C, °F, Å e K ficam colados no número (Grafia Química, 18.2); na tela o espaço continua.
      const unidadeColada = ehNumero(anterior) && ehUnidadeColada(t);
      if (ehSinalEquacao(t) || ehSinalEquacao(anterior)) n = Math.max(n, 1); // sinais sempre entre celas vazias
      if (temTexto && (formulaNoTexto(t) || formulaNoTexto(anterior)) && n > 0) n = Math.max(n, 2);
      for (let s = 0; s < n && !unidadeColada; s++) out.push(espaco());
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
      notas.push(...notasDaEspecie(t.especie, t.bruto));
      const { coeficiente, carga, literal, radical, estados, seta, partes } = t.especie;
      if (coeficiente || carga || literal || radical || seta || estados.length || partes.some(p => p.tipo !== 'elemento')) {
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
      if (t.texto !== '/' && EXPRESSAO.test(t.texto)) interpretacoes.push({ formatada: t.texto, ambigua: false });
    }
  });

  leitura.push(lida);
  const subniveis = notaDeSubniveis(linha);
  if (subniveis) notas.push(subniveis);

  // Espaços no fim da linha também viram celas vazias.
  const ultimo = tokens[tokens.length - 1];
  if (ultimo && ultimo.tipo === 'espaco' && palavras.length) for (let s = 0; s < ultimo.n; s++) out.push(espaco());
  return out;
}

// Medidas e expressões (kJ/mol, 10²³, ΔH, 25°C): não contam como texto corrido.
const EXPRESSAO = /[/⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉₊₋×÷°·α-ωΑ-Ω]/;
const ehNumero = (t) => t.tipo === 'texto' && /^[-−+]?\d+([.,]\d+)*$/.test(t.texto);
const ehUnidadeColada = (t) => (t.tipo === 'texto' ? /^(°[CF]|Å)(?!\p{L})/u.test(t.texto) : t.tipo === 'especie' && t.bruto === 'K');

/** Como um pedaço da linha foi entendido, escrito em tinta: "H₂O(l)", "→", "+". */
function textoEntendido(t) {
  if (t.tipo === 'especie') return `${t.antes}${formatarEspecie(t.especie)}${t.depois}`;
  if (t.tipo === 'seta') return t.seta;
  if (t.tipo === 'operador') return t.op;
  if (t.tipo === 'eletron') return `${t.coeficiente}e⁻`;
  return t.texto;
}

/**
 * Tradução completa: { celas, ignorados, interpretacoes, leitura, notas }.
 * - celas: lista de { dots, label, description, isNewline?, grupo?, modo? }
 * - ignorados: caracteres digitados que não têm representação e ficaram de fora
 * - interpretacoes: como cada fórmula foi entendida (ex.: "NH₄⁺"), para conferir na tela
 * - leitura: o texto inteiro como foi entendido, com os sinais e as setas da equação
 * - notas: explicações das leituras que dependem da formatação, com trocas sugeridas
 * Opção `ionico`: Fe+3 vale como carga (Blocos Iônicos, onde toda fórmula é um íon).
 */
export function traduzirParaBraille(rawText, opcoes) {
  const ignorados = new Set();
  const interpretacoes = [];
  const notas = [];
  const texto = EQUIVALENTES.reduce((t, [de, para]) => t.replace(de, para), (rawText || '').replace(/\r/g, ''));
  if (!texto.trim()) return { celas: [], ignorados: [], interpretacoes: [], leitura: '', notas: [] };

  const celas = [];
  const leitura = [];
  texto.split('\n').forEach((linha, i) => {
    if (i > 0) celas.push({ isNewline: true, dots: [], label: '↵', description: 'Parágrafo' });
    celas.push(...traduzirLinha(linha, { ignorados, interpretacoes, leitura, notas, opcoes }));
  });
  return { celas, ignorados: [...ignorados], interpretacoes, leitura: leitura.join('\n'), notas };
}

/** Converte um texto em lista de celas Braille (compatível com a versão anterior). */
export const parseBraille = (rawText, opcoes) => traduzirParaBraille(rawText, opcoes).celas;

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
