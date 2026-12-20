// Mesmas cores dos eixos da malha 3D: X vermelho, Y verde.
export const COR_X = '#dc2626';
export const COR_Y = '#16a34a';

/** 15 -> "15,00 mm" */
export const mmTexto = (n) => `${(Math.round(n * 100) / 100).toFixed(2).replace('.', ',')} mm`;
