// Conversões de cor do seletor (SeletorCor.jsx).
// hex "#rrggbb" · rgb [0–255] · hsv e hsl [0–360, 0–100, 0–100]

const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

export const hexParaRgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
export const rgbParaHex = (rgb) => '#' + rgb.map(v => limitar(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');

/** Aceita "0e52c2", "#0E52C2" e "#abc". Devolve "#rrggbb" ou null. */
export function lerHex(texto) {
  const t = texto.trim().replace(/^#/, '').toLowerCase();
  if (/^[0-9a-f]{6}$/.test(t)) return `#${t}`;
  if (/^[0-9a-f]{3}$/.test(t)) return `#${[...t].map(c => c + c).join('')}`;
  return null;
}

const tomDe = ([r, g, b], max, d) => {
  if (d === 0) return 0;
  const h = max === r ? (g - b) / d : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};

export function rgbParaHsv(rgb) {
  const c = rgb.map(v => v / 255);
  const max = Math.max(...c), d = max - Math.min(...c);
  return [tomDe(c, max, d), max === 0 ? 0 : (d / max) * 100, max * 100];
}

export function hsvParaRgb([h, s, v]) {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return (v / 100) * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1))) * 255;
  };
  return [f(5), f(3), f(1)];
}

export function rgbParaHsl(rgb) {
  const c = rgb.map(v => v / 255);
  const max = Math.max(...c), min = Math.min(...c), d = max - min, l = (max + min) / 2;
  return [tomDe(c, max, d), d === 0 ? 0 : (d / (1 - Math.abs(2 * l - 1))) * 100, l * 100];
}

export function hslParaRgb([h, s, l]) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
  };
  return [f(0), f(8), f(4)];
}

export const hexParaHsv = (hex) => rgbParaHsv(hexParaRgb(hex));
export const hsvParaHex = (hsv) => rgbParaHex(hsvParaRgb(hsv));
