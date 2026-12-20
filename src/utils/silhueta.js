// ============================================================================
// SILHUETAS DAS RÉGUAS (só no navegador: usa canvas e Image)
// 1. processarImagemEnviada: transforma o PNG/JPG/SVG do usuário numa
//    silhueta preta em fundo transparente, recortada rente à forma.
// 2. contornosDoElemento: desenha a silhueta no tamanho final (mm) e extrai
//    os contornos vetoriais que viram o furo passante na régua.
// ============================================================================
import { extrairContornos, simplificarLaco } from '../textoRelevo3d';
import { svgDaForma, svgParaDataUrl } from '../reguaFormas';

export const TIPOS_ACEITOS = ['image/png', 'image/jpeg', 'image/svg+xml'];
const LADO_MAX_PX = 1200;  // Resolução máxima guardada da silhueta enviada
const LADO_MIN_SVG = 600;  // SVG é vetorial: desenha grande para sair liso
const PX_POR_MM = 12;      // Resolução usada para extrair o contorno final
const LIMIAR = 128;        // Cobertura >= 50% conta como "furo"
const AREA_MINIMA = 0.1;   // Laços menores que isso (mm²) são sujeira da imagem e são ignorados

const areaPx = (laco) => {
  let s = 0;
  for (let i = 0; i < laco.length; i++) {
    const [x0, y0] = laco[i]; const [x1, y1] = laco[(i + 1) % laco.length];
    s += x0 * y1 - x1 * y0;
  }
  return s / 2;
};

export class ErroSilhueta extends Error {
  constructor(mensagem) { super(mensagem); this.name = 'ErroSilhueta'; }
}

export function carregarImagem(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new ErroSilhueta('Não foi possível abrir a imagem. Confira se o arquivo é PNG, JPG ou SVG.'));
    img.src = src;
  });
}

const lerArquivo = (arquivo, comoTexto) => new Promise((resolve, reject) => {
  const leitor = new FileReader();
  leitor.onload = () => resolve(leitor.result);
  leitor.onerror = () => reject(new ErroSilhueta('Não foi possível ler o arquivo.'));
  if (comoTexto) leitor.readAsText(arquivo); else leitor.readAsDataURL(arquivo);
});

/**
 * SVG sem width/height não tem tamanho natural em alguns navegadores (fica
 * 0 x 0 e não desenha). Aqui o tamanho é tirado do viewBox quando falta.
 */
export function prepararSvg(texto) {
  const doc = new DOMParser().parseFromString(texto, 'image/svg+xml');
  const svg = doc.documentElement;
  if (!svg || svg.nodeName.toLowerCase() !== 'svg' || doc.getElementsByTagName('parsererror').length) {
    throw new ErroSilhueta('O arquivo SVG está corrompido ou não é um SVG.');
  }
  // Remove scripts e eventos: a imagem só é desenhada, nunca executada.
  svg.querySelectorAll('script, foreignObject').forEach(n => n.remove());
  const vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(parseFloat);
  let w = parseFloat(svg.getAttribute('width'));
  let h = parseFloat(svg.getAttribute('height'));
  const temVb = vb.length === 4 && vb[2] > 0 && vb[3] > 0;
  if (!(w > 0) || !(h > 0) || /%$/.test(svg.getAttribute('width') || '')) {
    w = temVb ? vb[2] : 300; h = temVb ? vb[3] : 300;
  }
  // Desenha grande: o SVG é vetorial, então a silhueta sai lisa.
  const escala = Math.max(1, LADO_MIN_SVG / Math.max(w, h));
  if (!temVb) svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('width', String(w * escala));
  svg.setAttribute('height', String(h * escala));
  if (!svg.getAttribute('xmlns')) svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  return svgParaDataUrl(new XMLSerializer().serializeToString(svg));
}

/**
 * Transforma a imagem enviada numa silhueta: partes escuras (ou opacas, num
 * PNG com fundo transparente) viram furo; fundo branco ou transparente fica
 * régua. Com `inverter`, as partes claras é que viram furo (desenho claro em
 * fundo escuro). Devolve { src, proporcao } com a silhueta recortada rente.
 */
export async function processarImagemEnviada(arquivo, { inverter = false } = {}) {
  const ehSvg = arquivo.type === 'image/svg+xml' || /\.svg$/i.test(arquivo.name || '');
  if (!ehSvg && !TIPOS_ACEITOS.includes(arquivo.type)) {
    throw new ErroSilhueta('Formato não aceito. Envie PNG, JPG ou SVG.');
  }
  const src = ehSvg ? prepararSvg(await lerArquivo(arquivo, true)) : await lerArquivo(arquivo, false);
  return silhuetaDeImagem(src, { inverter });
}

/** Mesma conversão de processarImagemEnviada, a partir de um endereço de imagem. */
export async function silhuetaDeImagem(src, { inverter = false } = {}) {
  const img = await carregarImagem(src);
  const nw = img.naturalWidth || 300; const nh = img.naturalHeight || 300;
  const escala = Math.min(1, LADO_MAX_PX / Math.max(nw, nh));
  const w = Math.max(1, Math.round(nw * escala)); const h = Math.max(1, Math.round(nh * escala));

  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const imagem = ctx.getImageData(0, 0, w, h);
  const d = imagem.data;

  // Cobertura de cada pixel (0-255): quanto ele "é furo".
  let x0 = w; let y0 = h; let x1 = -1; let y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      const a = d[i + 3] / 255;
      const cobertura = Math.round(a * (inverter ? lum : 255 - lum));
      d[i] = 0; d[i + 1] = 0; d[i + 2] = 0; d[i + 3] = cobertura;
      if (cobertura >= LIMIAR) {
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) {
    throw new ErroSilhueta(inverter
      ? 'Não encontrei nenhuma parte clara na imagem. Desmarque "Inverter cores".'
      : 'Não encontrei nenhuma forma escura na imagem. Se o desenho for claro em fundo escuro, marque "Inverter cores".');
  }
  ctx.putImageData(imagem, 0, 0);

  // Recorta rente à forma (1 px de folga para a borda suave).
  const bx = Math.max(0, x0 - 1); const by = Math.max(0, y0 - 1);
  const bw = Math.min(w, x1 + 2) - bx; const bh = Math.min(h, y1 + 2) - by;
  const recorte = document.createElement('canvas');
  recorte.width = bw; recorte.height = bh;
  recorte.getContext('2d').drawImage(canvas, bx, by, bw, bh, 0, 0, bw, bh);
  return { src: recorte.toDataURL('image/png'), proporcao: bw / bh };
}

/** Endereço da imagem que representa o elemento (preto = furo). */
export function srcDoElemento(el, traco, cor = '#000000') {
  if (el.tipo === 'forma') return svgParaDataUrl(svgDaForma(el.forma, el.w, el.h, traco, cor));
  return el.src;
}

/**
 * Contornos (mm, sistema do quadro: Y para baixo) do furo de um elemento,
 * já girado e posicionado na régua.
 */
export async function contornosDoElemento(el, traco) {
  const img = await carregarImagem(srcDoElemento(el, traco));
  const pad = 2;
  const pw = Math.max(2, Math.round(el.w * PX_POR_MM));
  const ph = Math.max(2, Math.round(el.h * PX_POR_MM));
  const canvas = document.createElement('canvas');
  canvas.width = pw + 2 * pad; canvas.height = ph + 2 * pad;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, pad, pad, pw, ph);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const largura = canvas.width;
  const brutos = extrairContornos((x, y) => data[(y * largura + x) * 4 + 3], largura, canvas.height, LIMIAR);

  const a = ((el.rot || 0) * Math.PI) / 180;
  const cos = Math.cos(a); const sin = Math.sin(a);
  const sx = el.w / pw; const sy = el.h / ph;
  return brutos
    .map(c => simplificarLaco(c, 0.5))
    .filter(c => c.length >= 3 && Math.abs(areaPx(c)) * sx * sy >= AREA_MINIMA)
    .map(c => c.map(([px, py]) => {
      const u = (px - pad) * sx - el.w / 2;
      const v = (py - pad) * sy - el.h / 2;
      return [el.x + u * cos - v * sin, el.y + u * sin + v * cos];
    }));
}
