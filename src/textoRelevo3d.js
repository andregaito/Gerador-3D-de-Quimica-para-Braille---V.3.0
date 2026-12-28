import { geometries, extrusions, transforms } from '@jscad/modeling';

const { geom2 } = geometries;
const { extrudeLinear } = extrusions;
const { translate } = transforms;

// Pilha de fontes CSS reais usada pelo Canvas 2D do navegador para desenhar
// cada opção do seletor "Fonte do Texto". Como depende do sistema operacional
// do usuário, o navegador usa automaticamente a melhor opção instalada (ou um
// fallback da mesma família, ex: sans-serif) - não há arquivos de fonte
// embutidos no site.
export const MAPA_FONTES_CSS = {
  sans: 'Arial, "Helvetica Neue", sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  mono: '"Courier New", Courier, monospace',
  arial: '"Arial Black", Arial, sans-serif',
  himalaya: '"Microsoft Himalaya", sans-serif',
  helvetica: 'Helvetica, Arial, sans-serif',
  times: '"Times New Roman", Times, serif',
  courier: '"Courier New", Courier, monospace',
  verdana: 'Verdana, Geneva, sans-serif',
  georgia: 'Georgia, serif',
  tahoma: 'Tahoma, Geneva, sans-serif',
  comic: '"Comic Sans MS", "Comic Sans", cursive',
  impact: 'Impact, Haettenschweiler, sans-serif'
};

// Tamanho da fonte (em px) usado para desenhar o texto no canvas. A resolução
// é sempre a mesma em relação à letra, qualquer que seja o tamanho em mm:
// a letra maiúscula ocupa ~170 px de altura e o contorno é extraído com
// precisão de fração de pixel, então o resultado é liso em qualquer tamanho.
const FONTE_PX = 240;
const ENTRELINHA_FATOR = 1.6;    // Distância entre linhas, em múltiplos da altura da maiúscula
const LIMIAR_ALPHA = 128;        // Pixel com cobertura >= 50% conta como "dentro" da letra
const TOLERANCIA_PX = 0.35;      // Simplificação do contorno (Douglas-Peucker), em px

/**
 * Extrai os contornos de uma imagem em tons (canal alpha) com "marching
 * squares" interpolado: a borda passa entre os pixels, no ponto exato onde a
 * cobertura da letra cruza 50%. Isso aproveita a suavização (antialiasing) do
 * navegador e gera curvas lisas, sem o efeito "escada" de pixels.
 *
 * `alpha(x, y)` devolve 0-255. Retorna laços fechados de pontos [x, y] em
 * coordenadas de imagem (y para baixo). Todos os contornos externos giram
 * num sentido e todos os furos (ex: miolo do "O") no sentido oposto.
 */
export function extrairContornos(alpha, largura, altura, limiar = LIMIAR_ALPHA) {
  // Valor com borda de 1 px vazia em volta: garante que todo contorno fecha.
  const valor = (x, y) => (x < 0 || y < 0 || x >= largura || y >= altura ? 0 : alpha(x, y));
  const dentro = (x, y) => valor(x, y) >= limiar;

  // Ponto de cruzamento numa aresta entre os pixels (x0,y0) e (x1,y1).
  const cruzamento = (x0, y0, x1, y1) => {
    const v0 = valor(x0, y0); const v1 = valor(x1, y1);
    const t = v1 === v0 ? 0.5 : (limiar - v0) / (v1 - v0);
    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
  };

  const proximo = new Map(); // chave da aresta de saída -> { prox: chave, ponto }

  for (let y = -1; y < altura; y++) {
    for (let x = -1; x < largura; x++) {
      // Cantos da célula em ordem cíclica: TL -> TR -> BR -> BL
      const cantos = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]];
      const estados = cantos.map(([cx, cy]) => dentro(cx, cy));
      if (estados.every(Boolean) || !estados.some(Boolean)) continue;

      const chavesArestas = [`h${x},${y}`, `v${x + 1},${y}`, `h${x},${y + 1}`, `v${x},${y}`];
      const cruz = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        if (estados[i] === estados[j]) continue;
        cruz.push({
          entrada: !estados[i], // de fora para dentro, no sentido cíclico
          chave: chavesArestas[i],
          ponto: cruzamento(cantos[i][0], cantos[i][1], cantos[j][0], cantos[j][1])
        });
      }

      const ligar = (de, para) => proximo.set(de.chave, { prox: para.chave, ponto: de.ponto });

      if (cruz.length === 2) {
        const [a, b] = cruz;
        if (a.entrada) ligar(b, a); else ligar(a, b);
      } else {
        // Ponto de sela: a média do centro decide se as partes "dentro" se tocam.
        while (!cruz[0].entrada) cruz.push(cruz.shift());
        const [e1, x1, e2, x2] = cruz;
        const media = cantos.reduce((s, [cx, cy]) => s + valor(cx, cy), 0) / 4;
        if (media >= limiar) { ligar(x1, e2); ligar(x2, e1); } else { ligar(x1, e1); ligar(x2, e2); }
      }
    }
  }

  const contornos = [];
  for (const inicio of proximo.keys()) {
    if (!proximo.has(inicio)) continue;
    const laco = [];
    let chave = inicio;
    while (proximo.has(chave)) {
      const { prox, ponto } = proximo.get(chave);
      proximo.delete(chave);
      laco.push(ponto);
      chave = prox;
    }
    if (laco.length >= 3) contornos.push(laco);
  }
  return contornos;
}

/** Simplifica um laço fechado (Douglas-Peucker), mantendo a forma da letra. */
export function simplificarLaco(pontos, tolerancia = TOLERANCIA_PX) {
  if (pontos.length <= 4) return pontos;
  const distSeg = (p, a, b) => {
    const dx = b[0] - a[0]; const dy = b[1] - a[1];
    const len2 = dx * dx + dy * dy;
    let t = len2 === 0 ? 0 : ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    const qx = a[0] + t * dx - p[0]; const qy = a[1] + t * dy - p[1];
    return Math.sqrt(qx * qx + qy * qy);
  };
  const dp = (lista) => {
    const manter = new Uint8Array(lista.length);
    manter[0] = 1; manter[lista.length - 1] = 1;
    const pilha = [[0, lista.length - 1]];
    while (pilha.length) {
      const [i, j] = pilha.pop();
      let maxD = 0; let idx = -1;
      for (let k = i + 1; k < j; k++) {
        const d = distSeg(lista[k], lista[i], lista[j]);
        if (d > maxD) { maxD = d; idx = k; }
      }
      if (idx !== -1 && maxD > tolerancia) { manter[idx] = 1; pilha.push([i, idx], [idx, j]); }
    }
    return lista.filter((_, k) => manter[k]);
  };
  // Divide o laço no ponto mais distante do primeiro para simplificar as duas metades.
  let longe = 0; let maxD = -1;
  pontos.forEach((p, k) => {
    const d = (p[0] - pontos[0][0]) ** 2 + (p[1] - pontos[0][1]) ** 2;
    if (d > maxD) { maxD = d; longe = k; }
  });
  const a = dp(pontos.slice(0, longe + 1));
  const b = dp([...pontos.slice(longe), pontos[0]]);
  const resultado = [...a, ...b.slice(1, -1)];
  return resultado.length >= 3 ? resultado : pontos;
}

const areaAssinada = (laco) => {
  let s = 0;
  for (let i = 0; i < laco.length; i++) {
    const [x0, y0] = laco[i]; const [x1, y1] = laco[(i + 1) % laco.length];
    s += x0 * y1 - x1 * y0;
  }
  return s / 2;
};

/** Deixa os contornos externos no sentido anti-horário e os furos no horário, como o JSCAD espera. */
function orientarContornos(contornos) {
  // O maior contorno é sempre externo.
  const maior = contornos.reduce((m, c) => (Math.abs(areaAssinada(c)) > Math.abs(areaAssinada(m)) ? c : m));
  return areaAssinada(maior) < 0 ? contornos.map(c => [...c].reverse()) : contornos;
}

/**
 * Converte contornos (já em mm, y para cima) numa forma 2D do JSCAD com os
 * furos corretos, pronta para ser extrudada.
 */
export function contornosParaGeom2(contornos) {
  if (!contornos.length) return null;
  const lados = [];
  orientarContornos(contornos).forEach(laco => {
    for (let i = 0; i < laco.length; i++) lados.push([laco[i], laco[(i + 1) % laco.length]]);
  });
  return geom2.create(lados);
}

// Números subscritos (₀-₉) e sobrescritos (⁰-⁹, ⁺, ⁻): desenhados como
// dígitos/sinais menores, rebaixados ou elevados, em vez de depender do glifo
// da fonte (muitas fontes não têm esses caracteres ou os desenham finos
// demais para imprimir).
const SUBSCRITOS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '\u2212', 'ₙ': 'n', 'ₘ': 'm', 'ₓ': 'x' };
const SOBRESCRITOS = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '\u2212', 'ᵐ': 'm' };
const ESCALA_INDICE = 0.62;      // Tamanho do subscrito/sobrescrito em relação ao normal
const DESCIDA_SUBSCRITO = 0.16;  // Quanto o subscrito desce, em frações do tamanho da fonte
const SUBIDA_SOBRESCRITO = 0.32; // Quanto o sobrescrito sobe, em frações do tamanho da fonte
// Índice + carga empilhados (SO₄²⁻): afastados um pouco mais para sobrar um
// vão visível e imprimível entre os dois (~18% da altura da maiúscula).
const DESCIDA_SUB_EMPILHADO = 0.22;
const SUBIDA_SUP_EMPILHADO = 0.36;

/** Divide uma linha em trechos: [{ texto, tipo: 'normal' | 'sub' | 'sup' }]. */
export function dividirIndices(linha) {
  const trechos = [];
  for (const char of linha) {
    let tipo = 'normal';
    let c = char;
    if (SUBSCRITOS[char]) { tipo = 'sub'; c = SUBSCRITOS[char]; } else if (SOBRESCRITOS[char]) { tipo = 'sup'; c = SOBRESCRITOS[char]; }
    const ultimo = trechos[trechos.length - 1];
    if (ultimo && ultimo.tipo === tipo) ultimo.texto += c; else trechos.push({ texto: c, tipo });
  }
  return trechos;
}

/**
 * Posição horizontal (x) de cada trecho e largura total da linha. Uma carga
 * (sobrescrito) logo depois de um índice (subscrito) fica empilhada acima
 * dele, alinhada à esquerda, como na escrita química: SO₄²⁻, NH₄⁺. Antes do
 * símbolo (¹⁴₆C, ₆¹⁴C), massa e número atômico também se empilham, alinhados à
 * direita, junto do elemento.
 */
export function posicionarTrechos(trechos, larguras) {
  const xs = [];
  const empilhado = trechos.map(() => false);
  let x = 0;
  let fimPilha = 0;
  trechos.forEach((t, k) => {
    const anterior = trechos[k - 1];
    const par = anterior && t.tipo !== 'normal' && anterior.tipo !== 'normal' && !empilhado[k - 1];
    const antesDoSimbolo = par && trechos[k + 1]?.tipo === 'normal' && /^\p{L}/u.test(trechos[k + 1].texto)
      && (k === 1 || /[\s\d([]$/.test(trechos[k - 2].texto));
    // H₂¹⁸O: o 18 é a massa do O que vem depois, não a carga do H₂.
    const massaDoProximo = /^\d+$/.test(t.texto) && /^\p{L}/u.test(trechos[k + 1]?.texto || '');
    if (antesDoSimbolo) {
      const inicio = xs[k - 1];
      const maior = Math.max(larguras[k - 1], larguras[k]);
      xs[k - 1] = inicio + maior - larguras[k - 1];
      xs.push(inicio + maior - larguras[k]);
      empilhado[k - 1] = true; empilhado[k] = true;
      x = inicio + maior;
    } else if (t.tipo === 'sup' && anterior && anterior.tipo === 'sub' && !massaDoProximo) {
      xs.push(xs[k - 1]);
      empilhado[k - 1] = true; empilhado[k] = true;
      x = Math.max(x, xs[k - 1] + larguras[k]);
    } else {
      xs.push(x);
      x += larguras[k];
    }
    fimPilha = Math.max(fimPilha, x);
  });
  return { xs, empilhado, largura: fimPilha };
}

/**
 * Canvas para desenhar o texto: na página usa um <canvas> comum; dentro do
 * Web Worker (geração 3D fora da tela principal) usa o OffscreenCanvas, que
 * enxerga as mesmas fontes do sistema. Sem nenhum dos dois, avisa quem chamou
 * para refazer a geração na tela principal.
 */
function criarCanvas() {
  if (typeof document !== 'undefined' && document.createElement) return document.createElement('canvas');
  if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(1, 1);
  const erro = new Error('Este navegador não desenha texto fora da tela principal.');
  erro.name = 'SemCanvas';
  throw erro;
}

/** Desenha o texto no canvas e devolve os contornos em mm (y para cima). */
function vetorizarTexto(linhas, fontFamily, alturaMaiusculaMM) {
  const canvas = criarCanvas();
  const ctx = canvas.getContext('2d');
  const fonteCss = `bold ${FONTE_PX}px ${fontFamily}`;
  ctx.font = fonteCss;

  // Altura real da letra maiúscula nesta fonte: é ela que vira o "Tamanho do Texto" em mm.
  const metricaH = ctx.measureText('H');
  const alturaMaiusculaPx = metricaH.actualBoundingBoxAscent || FONTE_PX * 0.72;
  const mmPorPx = alturaMaiusculaMM / alturaMaiusculaPx;

  const fonteIndiceCss = `bold ${Math.round(FONTE_PX * ESCALA_INDICE)}px ${fontFamily}`;
  const trechosPorLinha = linhas.map(dividirIndices);
  const medirTrechos = (trechos) => trechos.map(t => {
    ctx.font = t.tipo === 'normal' ? fonteCss : fonteIndiceCss;
    return ctx.measureText(t.texto).width;
  });
  const largurasTrechos = trechosPorLinha.map(medirTrechos);
  const posicoes = trechosPorLinha.map((trechos, i) => posicionarTrechos(trechos, largurasTrechos[i]));
  const larguras = posicoes.map(p => p.largura);
  const margemPx = Math.ceil(FONTE_PX * 0.3);
  const passoLinhaPx = alturaMaiusculaPx * ENTRELINHA_FATOR;
  const largura = Math.ceil(Math.max(...larguras)) + margemPx * 2;
  const altura = Math.ceil(passoLinhaPx * (linhas.length - 1) + FONTE_PX * 1.3) + margemPx * 2;

  canvas.width = largura;
  canvas.height = altura;
  // Redimensionar o canvas reseta o contexto 2D: a fonte precisa ser reaplicada.
  ctx.font = fonteCss;
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  linhas.forEach((linha, i) => {
    // Cada linha é centralizada; os trechos são desenhados lado a lado
    // (ou empilhados, no caso de índice + carga).
    const x0 = (largura - larguras[i]) / 2;
    const yBase = margemPx + FONTE_PX * 0.95 + i * passoLinhaPx;
    trechosPorLinha[i].forEach((t, k) => {
      ctx.font = t.tipo === 'normal' ? fonteCss : fonteIndiceCss;
      const pilha = posicoes[i].empilhado[k];
      const desloc = t.tipo === 'sub'
        ? FONTE_PX * (pilha ? DESCIDA_SUB_EMPILHADO : DESCIDA_SUBSCRITO)
        : (t.tipo === 'sup' ? -FONTE_PX * (pilha ? SUBIDA_SUP_EMPILHADO : SUBIDA_SOBRESCRITO) : 0);
      ctx.fillText(t.texto, x0 + posicoes[i].xs[k], yBase + desloc);
    });
  });

  const { data } = ctx.getImageData(0, 0, largura, altura);
  const contornosPx = extrairContornos((x, y) => data[(y * largura + x) * 4 + 3], largura, altura);

  // Converte px -> mm e inverte o eixo Y (imagem tem y para baixo).
  return contornosPx
    .map(c => simplificarLaco(c))
    .map(c => c.map(([x, y]) => [x * mmPorPx, (altura - y) * mmPorPx]));
}

/**
 * Gera a malha 3D (JSCAD) de um bloco de texto em relevo, com contornos
 * vetoriais lisos, usando a fonte do sistema escolhida pelo usuário.
 * `alturaTextoMM` é a altura da letra maiúscula (ex: o "F" de "Fe(OH)2").
 * Suporta várias linhas (separadas por "\n"), centralizadas entre si.
 * A espessura ao longo de Z é sempre `Math.abs(espessura)`, centrada em Z=0 -
 * quem chama decide para qual lado posicionar o relevo (união ou subtração).
 *
 * Retorna { geometria, lacos, largura, altura } em milímetros (medidas reais da
 * tinta das letras), com origem no canto inferior esquerdo do bloco - ou null
 * se não houver texto. `lacos` são os contornos das letras; a `geometria` só é
 * calculada quando alguém a lê.
 */
export function gerarTextoRelevo({ texto, fonte = 'sans', alturaTextoMM = 6, espessura = 1.0 }) {
  if (espessura === 0) return null;
  const contorno = gerarTextoContorno2D({ texto, fonte, alturaTextoMM });
  if (!contorno) return null;

  const zSize = Math.abs(espessura);
  let geometria = null;

  return {
    // extrudeLinear cria de Z=0 a Z=altura; centraliza em Z=0 como antes.
    get geometria() {
      geometria ??= translate([0, 0, -zSize / 2], extrudeLinear({ height: zSize }, contorno.forma));
      return geometria;
    },
    lacos: contorno.lacos,
    largura: contorno.largura,
    altura: contorno.altura
  };
}

/**
 * Igual ao gerarTextoRelevo, mas devolve só o contorno 2D (geom2 do JSCAD),
 * sem extrudar: { forma, lacos, largura, altura } em mm, origem no canto inferior
 * esquerdo da tinta das letras. Serve para juntar vários textos e marcas
 * numa forma só antes de extrudar (ex.: números da escala da régua).
 */
export function gerarTextoContorno2D({ texto, fonte = 'sans', alturaTextoMM = 6 }) {
  const textoLimpo = (texto || '').replace(/\r/g, '');
  if (!textoLimpo.trim() || !(alturaTextoMM > 0)) return null;

  const fontFamily = MAPA_FONTES_CSS[fonte] || MAPA_FONTES_CSS.sans;
  const linhas = textoLimpo.split('\n');
  const contornos = vetorizarTexto(linhas, fontFamily, alturaTextoMM);
  if (!contornos.length) return null;

  // Leva o bloco para a origem (canto inferior esquerdo da tinta).
  let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
  contornos.forEach(c => c.forEach(([x, y]) => {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }));
  const lacos = orientarContornos(contornos.map(c => c.map(([x, y]) => [x - minX, y - minY])));

  return { forma: contornosParaGeom2(lacos), lacos, largura: maxX - minX, altura: maxY - minY };
}
