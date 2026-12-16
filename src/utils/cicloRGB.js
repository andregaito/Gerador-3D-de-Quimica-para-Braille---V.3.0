// ============================================================================
// CICLO DE CORES "RGB GAMER"
//
// Percorre o espectro inteiro (vermelho → laranja → amarelo → verde → ciano →
// azul → violeta → magenta → rosa → vermelho) em um ciclo contínuo.
//
// As cores são puras e saturadas, como LEDs RGB. A velocidade com que o ciclo
// anda pela roda é medida no espaço OKLab, que segue a percepção humana: no
// HSL simples o verde e o ciano demoram e o laranja e o violeta passam
// voando. Aqui a cor muda sempre no mesmo ritmo percebido, o que deixa a
// transição suave e bem variada.
//
// A cor depende só do relógio (não de um contador), então o ciclo continua de
// onde deveria estar mesmo que a página troque, o navegador pause a aba ou um
// quadro atrase.
// ============================================================================

/** Duração de uma volta completa pelo espectro, em milissegundos. */
export const DURACAO_CICLO_MS = 14000;

/** Intervalo entre atualizações da cor (o CSS `transition-colors` suaviza entre elas). */
export const INTERVALO_CICLO_MS = 80;

// Cor pura (saturação máxima, como um LED RGB) para um tom do HSL.
const corPuraHsl = (h) => {
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return 0.5 - 0.5 * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  };
  return [f(0), f(8), f(4)];
};

const srgbParaLinear = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));

// Cor sRGB → OKLab (espaço que segue a percepção humana; matrizes de Björn Ottosson).
const oklab = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map(srgbParaLinear);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
};

// Tabela "distância percorrida" → tom HSL. Andando pelo tom HSL em velocidade
// constante, a cor muda devagar no verde e no ciano e salta no laranja, no
// azul e no violeta. Medindo o caminho no OKLab, o ciclo avança sempre com a
// mesma variação de cor percebida: transições suaves e todas as cores com
// tempo parecido na tela.
const PASSOS_TABELA = 1440;
/** Diferença de cor percebida (distância no OKLab) entre duas cores hexadecimais. */
export const diferencaPerceptual = (hexA, hexB) => {
  const [a, b] = [hexA, hexB].map(h => oklab([1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)));
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
};

const TABELA = (() => {
  const pontos = [[0, 0]];
  let anterior = oklab(corPuraHsl(0)), total = 0;
  for (let i = 1; i <= PASSOS_TABELA; i++) {
    const hsl = (i / PASSOS_TABELA) * 360;
    const atual = oklab(corPuraHsl(hsl % 360));
    total += Math.hypot(atual[0] - anterior[0], atual[1] - anterior[1], atual[2] - anterior[2]);
    pontos.push([total, hsl]);
    anterior = atual;
  }
  return pontos.map(([d, h]) => [(d / total) * 360, h]);
})();

const tomHslDoPerceptual = (p) => {
  let lo = 0, hi = TABELA.length - 1;
  while (hi - lo > 1) {
    const meio = (lo + hi) >> 1;
    if (TABELA[meio][0] <= p) lo = meio; else hi = meio;
  }
  const [p0, h0] = TABELA[lo], [p1, h1] = TABELA[hi];
  return p1 === p0 ? h0 : h0 + ((p - p0) / (p1 - p0)) * (h1 - h0);
};

/**
 * Converte uma posição do ciclo (0–360°, distribuída de forma perceptualmente
 * uniforme a partir do vermelho) em cor hexadecimal pura e vibrante.
 */
export const corDoTom = (tom) => {
  const p = ((tom % 360) + 360) % 360;
  return '#' + corPuraHsl(tomHslDoPerceptual(p))
    .map(v => Math.round(v * 255).toString(16).padStart(2, '0'))
    .join('');
};

/** Cor do ciclo em um instante (ms). Começa no vermelho. */
export const corDoCicloRGB = (tempoMs) => corDoTom((tempoMs / DURACAO_CICLO_MS) * 360);
