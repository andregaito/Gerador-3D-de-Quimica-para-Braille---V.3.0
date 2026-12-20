// ============================================================================
// RÉGUAS QUÍMICAS: FORMAS PRÉ-CARREGADAS
// Cada forma é desenhada em SVG já no tamanho final, em milímetros. Assim a
// largura dos traços vazados (cadeias, ligações) fica sempre igual à
// "espessura das linhas" escolhida, qualquer que seja o tamanho da forma.
// Formas "preenchidas" (polígonos, cadeira, vidraria) viram um furo cheio:
// o lápis contorna a borda de dentro. Formas de "traço" viram fendas.
// ============================================================================

import { FORMAS_REGUA_BASE } from './reguaFormasBase';

const f = (n) => Number(n.toFixed(3));
const pontos = (lista) => lista.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');

/** Encaixa pontos (qualquer escala) dentro da caixa [x0, y0, largura, altura]. */
function encaixar(lista, x0, y0, largura, altura) {
  const xs = lista.map(p => p[0]); const ys = lista.map(p => p[1]);
  const minX = Math.min(...xs); const minY = Math.min(...ys);
  const dx = Math.max(...xs) - minX || 1; const dy = Math.max(...ys) - minY || 1;
  return lista.map(([x, y]) => [x0 + ((x - minX) / dx) * largura, y0 + ((y - minY) / dy) * altura]);
}

/** Polígono regular de n lados com uma ponta para cima (Y para baixo, como no SVG). */
function poligonoRegular(n, giroGraus = 0) {
  const lista = [];
  for (let i = 0; i < n; i++) {
    const a = ((-90 + giroGraus + (360 * i) / n) * Math.PI) / 180;
    lista.push([Math.cos(a), Math.sin(a)]);
  }
  return lista;
}

/** Tamanho natural (largura x altura) de um polígono regular de raio R. */
function tamanhoPoligono(n, R, giro = 0) {
  const p = poligonoRegular(n, giro).map(([x, y]) => [x * R, y * R]);
  const xs = p.map(q => q[0]); const ys = p.map(q => q[1]);
  return [f(Math.max(...xs) - Math.min(...xs)), f(Math.max(...ys) - Math.min(...ys))];
}

/**
 * Cicloexano em perspectiva: anel de 6 carbonos em 3D (altura alternada na
 * cadeira; carbonos 1 e 4 erguidos no barco), visto um pouco de cima.
 */
function cicloexano(alturas) {
  const elev = (25 * Math.PI) / 180;
  return alturas.map((z, k) => {
    const a = (k * Math.PI) / 3;
    return [Math.cos(a), -(Math.sin(a) * Math.sin(elev) + z * Math.cos(elev))];
  });
}

const polyPreenchido = (lista) => (w, h) => `<polygon points="${pontos(encaixar(lista, 0, 0, w, h))}"/>`;

/** Desenha várias linhas abertas (traços) na caixa, descontando meia espessura. */
const tracos = (linhasNorm) => (w, h, t) => {
  const iw = Math.max(w - t, 0.01); const ih = Math.max(h - t, 0.01);
  return linhasNorm.map(l => `<polyline points="${pontos(l.map(([x, y]) => [t / 2 + x * iw, t / 2 + y * ih]))}"/>`).join('');
};

// Cadeia em zigue-zague: ligações de 7 mm a 30° da horizontal.
const DX = 7 * Math.cos(Math.PI / 6); const DY = 3.5;
const ZIGUE = [[0, 1], [1, 0], [2, 1], [3, 0], [4, 1]].map(([i, j]) => [i * DX, j * DY]);

/**
 * Anel aromático em estilo estêncil: hexágono e círculo interno vazados, com
 * "pontes" (trechos sem corte) para o miolo não cair da régua.
 */
function anelAromatico(w, h, t) {
  const ponte = t + 1.6; // Comprimento do vão; sobra ~1,6 mm de material entre as pontas arredondadas
  const iw = w - t; const ih = h - t;
  const v = encaixar(poligonoRegular(6), t / 2, t / 2, iw, ih);
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = v[i]; const b = v[(i + 1) % 6];
    if (i % 2 === 0) {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      const meio = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const p1 = [meio[0] - (u[0] * ponte) / 2, meio[1] - (u[1] * ponte) / 2];
      const p2 = [meio[0] + (u[0] * ponte) / 2, meio[1] + (u[1] * ponte) / 2];
      d += `M${f(a[0])},${f(a[1])} L${f(p1[0])},${f(p1[1])} M${f(p2[0])},${f(p2[1])} L${f(b[0])},${f(b[1])} `;
    } else {
      d += `M${f(a[0])},${f(a[1])} L${f(b[0])},${f(b[1])} `;
    }
  }
  // Círculo interno em 3 arcos, com as pontes viradas para os vértices sem vão.
  const cx = w / 2; const cy = h / 2;
  const rx = Math.max((iw / 2) * 0.55, t); const ry = Math.max((ih / 2) * 0.55, t);
  const raioMedio = (rx + ry) / 2;
  const meiaPonte = ((ponte / raioMedio) * 180) / Math.PI / 2;
  for (let k = 0; k < 3; k++) {
    const centroPonte = -90 + 60 + 120 * k; // ângulo das pontes (graus)
    const a0 = ((centroPonte + meiaPonte) * Math.PI) / 180;
    const a1 = ((centroPonte + 120 - meiaPonte) * Math.PI) / 180;
    const x0 = cx + rx * Math.cos(a0); const y0 = cy + ry * Math.sin(a0);
    const x1 = cx + rx * Math.cos(a1); const y1 = cy + ry * Math.sin(a1);
    d += `M${f(x0)},${f(y0)} A${f(rx)},${f(ry)} 0 0 1 ${f(x1)},${f(y1)} `;
  }
  return `<path d="${d.trim()}"/>`;
}

/** Erlenmeyer: gargalo reto e corpo cônico. */
const ERLENMEYER = [[0.36, 0], [0.64, 0], [0.64, 0.36], [1, 0.94], [0.97, 1], [0.03, 1], [0, 0.94], [0.36, 0.36]];
/** Béquer com bico do lado esquerdo. */
const BEQUER = [[0, 0], [0.14, 0.06], [1, 0.06], [1, 0.95], [0.95, 1], [0.15, 1], [0.1, 0.95], [0.1, 0.14]];

function tuboEnsaio(w, h) {
  const r = w / 2;
  return `<path d="M0,0 H${f(w)} V${f(Math.max(h - r, 0))} A${f(r)},${f(r)} 0 0 1 0,${f(Math.max(h - r, 0))} Z"/>`;
}

function balaoVolumetrico(w, h) {
  const r = w / 2; const gw = w * 0.22;
  const cy = h - r;
  return `<rect x="${f(r - gw / 2)}" y="0" width="${f(gw)}" height="${f(Math.max(cy, 0))}"/><ellipse cx="${f(r)}" cy="${f(cy)}" rx="${f(r)}" ry="${f(r)}"/>`;
}

/**
 * Lista das formas da barra deslizante. `tamanho(t)` devolve [largura, altura]
 * padrão em mm (t = espessura dos traços); `desenhar(w, h, t)` devolve o SVG.
 */
export const FORMAS_REGUA = [
  // Geometria
  { id: 'triangulo', nome: 'Triângulo', categoria: 'Geometria', tipo: 'preenchido', tamanho: () => tamanhoPoligono(3, 8.66), desenhar: polyPreenchido(poligonoRegular(3)) },
  { id: 'quadrado', nome: 'Quadrado', categoria: 'Geometria', tipo: 'preenchido', tamanho: () => [12, 12], desenhar: (w, h) => `<rect x="0" y="0" width="${f(w)}" height="${f(h)}"/>` },
  { id: 'pentagono', nome: 'Pentágono', categoria: 'Geometria', tipo: 'preenchido', tamanho: () => tamanhoPoligono(5, 8.66), desenhar: polyPreenchido(poligonoRegular(5)) },
  { id: 'hexagono', nome: 'Hexágono', categoria: 'Geometria', tipo: 'preenchido', tamanho: () => tamanhoPoligono(6, 8.66), desenhar: polyPreenchido(poligonoRegular(6)) },
  { id: 'heptagono', nome: 'Heptágono', categoria: 'Geometria', tipo: 'preenchido', tamanho: () => tamanhoPoligono(7, 8.66), desenhar: polyPreenchido(poligonoRegular(7)) },
  { id: 'octogono', nome: 'Octógono', categoria: 'Geometria', tipo: 'preenchido', tamanho: () => tamanhoPoligono(8, 8.66, 22.5), desenhar: polyPreenchido(poligonoRegular(8, 22.5)) },
  { id: 'circulo', nome: 'Círculo', categoria: 'Geometria', tipo: 'preenchido', tamanho: () => [8, 8], desenhar: (w, h) => `<ellipse cx="${f(w / 2)}" cy="${f(h / 2)}" rx="${f(w / 2)}" ry="${f(h / 2)}"/>` },

  // Estruturas químicas
  { id: 'cadeia', nome: 'Cadeia carbônica simples', categoria: 'Estruturas', tipo: 'traco', tamanho: (t) => [f(4 * DX + t), f(DY + t)], desenhar: tracos([encaixar(ZIGUE, 0, 0, 1, 1)]) },
  {
    id: 'ramificada', nome: 'Ramificação (carbono com 3 ligações)', categoria: 'Estruturas', tipo: 'traco',
    tamanho: (t) => [f(2 * DX + t), f(3 * DY + t)],
    // Centro em (0.5, 2/3): ligação para cima e duas para baixo, a 120°.
    desenhar: tracos([[[0.5, 0], [0.5, 2 / 3]], [[0, 1], [0.5, 2 / 3]], [[1, 1], [0.5, 2 / 3]]])
  },
  { id: 'dupla', nome: 'Ligação dupla', categoria: 'Estruturas', tipo: 'traco', tamanho: (t) => [10, f(2 * t + 1.6)], desenhar: tracos([[[0, 0], [1, 0]], [[0, 1], [1, 1]]]) },
  { id: 'tripla', nome: 'Ligação tripla', categoria: 'Estruturas', tipo: 'traco', tamanho: (t) => [10, f(3 * t + 3.2)], desenhar: tracos([[[0, 0], [1, 0]], [[0, 0.5], [1, 0.5]], [[0, 1], [1, 1]]]) },
  { id: 'aromatico', nome: 'Anel aromático', categoria: 'Estruturas', tipo: 'traco', tamanho: (t) => [f(16 + t), f(18.48 + t)], desenhar: anelAromatico },
  { id: 'cadeira', nome: 'Cicloexano (cadeira)', categoria: 'Estruturas', tipo: 'preenchido', tamanho: () => [20, 11.86], desenhar: polyPreenchido(cicloexano([0.25, -0.25, 0.25, -0.25, 0.25, -0.25])) },
  { id: 'barco', nome: 'Cicloexano (barco)', categoria: 'Estruturas', tipo: 'preenchido', tamanho: () => [20, 7.74], desenhar: polyPreenchido(cicloexano([0.45, 0, 0, 0.45, 0, 0])) },
  { id: 'seta', nome: 'Seta de reação', categoria: 'Estruturas', tipo: 'traco', tamanho: (t) => [16, f(4 + t)], desenhar: tracos([[[0, 0.5], [1, 0.5]], [[0.8, 0], [1, 0.5], [0.8, 1]]]) },

  // Vidraria
  { id: 'erlenmeyer', nome: 'Erlenmeyer', categoria: 'Vidraria', tipo: 'preenchido', tamanho: () => [12, 15], desenhar: polyPreenchido(ERLENMEYER) },
  { id: 'bequer', nome: 'Béquer', categoria: 'Vidraria', tipo: 'preenchido', tamanho: () => [11, 13], desenhar: polyPreenchido(BEQUER) },
  { id: 'tubo', nome: 'Tubo de ensaio', categoria: 'Vidraria', tipo: 'preenchido', tamanho: () => [5, 16], desenhar: tuboEnsaio },
  { id: 'balao', nome: 'Balão volumétrico', categoria: 'Vidraria', tipo: 'preenchido', tamanho: () => [11, 18], desenhar: balaoVolumetrico },

  // Recortes exatos da régua base (contornos tirados do STL do autor)
  ...FORMAS_REGUA_BASE.map(b => ({
    id: b.id, nome: b.nome, categoria: 'Régua base', tipo: 'preenchido',
    tamanho: () => [b.w, b.h],
    posicaoBase: [b.cx, b.cy],
    desenhar: (w, h) => `<path transform="scale(${f(w / b.w)} ${f(h / b.h)})" d="${b.d}"/>`
  }))
];

export const formaPorId = (id) => FORMAS_REGUA.find(fm => fm.id === id) || null;

/** SVG completo de uma forma no tamanho w x h (mm), com a cor pedida. */
export function svgDaForma(id, w, h, t, cor = '#000000') {
  const forma = formaPorId(id);
  if (!forma) return '';
  const corpo = forma.desenhar(w, h, t);
  const estilo = forma.tipo === 'traco'
    ? `fill="none" stroke="${cor}" stroke-width="${f(t)}" stroke-linecap="round" stroke-linejoin="round"`
    : `fill="${cor}" stroke="none"`;
  // width/height em px (10 px por mm) para o navegador conhecer o tamanho natural da imagem.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f(w * 10)}" height="${f(h * 10)}" viewBox="0 0 ${f(w)} ${f(h)}"><g ${estilo}>${corpo}</g></svg>`;
}

export const svgParaDataUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
