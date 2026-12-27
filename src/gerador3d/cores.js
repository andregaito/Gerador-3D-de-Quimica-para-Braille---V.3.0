/** Cores da peça colorida (visualizador e arquivo 3MF). */

/** "#rrggbb" -> [r, g, b] de 0 a 1. */
const hexParaRgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Cor dos detalhes (letras, Braille, elétrons, escala): branco, ou cinza-escuro quando a peça é clara. */
export function corDosDetalhes(corPeca) {
  const [r, g, b] = hexParaRgb(corPeca).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminancia > 0.25 ? '#1e293b' : '#ffffff';
}
