// Contas com vetores [x, y, z], usadas na geometria das moléculas.

export const soma = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const vezes = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const escalar = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const vetorial = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norma = (a) => Math.hypot(a[0], a[1], a[2]);
export const distancia = (a, b) => norma(sub(a, b));
/** Vetor de tamanho 1. Um vetor nulo vira o eixo X. */
export const unitario = (a) => { const n = norma(a); return n > 1e-9 ? vezes(a, 1 / n) : [1, 0, 0]; };
export const GRAU = Math.PI / 180;

/** Um vetor unitário qualquer, perpendicular a `a`. */
export const perpendicular = (a) => unitario(vetorial(a, Math.abs(a[2]) < 0.8 * norma(a) ? [0, 0, 1] : [1, 0, 0]));

/** Ângulo em b, em graus. */
export const angulo = (a, b, c) => {
  const [u, v] = [unitario(sub(a, b)), unitario(sub(c, b))];
  return Math.acos(Math.min(1, Math.max(-1, escalar(u, v)))) / GRAU;
};

/** Ângulo diedro a-b-c-d, em graus, de -180 a 180. */
export const diedro = (a, b, c, d) => {
  const [b1, b2, b3] = [sub(b, a), sub(c, b), sub(d, c)];
  const [n1, n2] = [vetorial(b1, b2), vetorial(b2, b3)];
  return Math.atan2(norma(b2) * escalar(b1, n2), escalar(n1, n2)) / GRAU;
};

/** Gira o ponto p em volta do eixo que passa por `origem` na direção unitária `eixo` (fórmula de Rodrigues). */
export const girar = (p, origem, eixo, graus) => {
  const v = sub(p, origem);
  const [cos, sen] = [Math.cos(graus * GRAU), Math.sin(graus * GRAU)];
  return soma(origem, soma(soma(vezes(v, cos), vezes(vetorial(eixo, v), sen)), vezes(eixo, escalar(eixo, v) * (1 - cos))));
};
