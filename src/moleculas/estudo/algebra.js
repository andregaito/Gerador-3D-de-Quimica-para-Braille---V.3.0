// Contas usadas para comparar o desenho com o resultado do MOPAC.

/** Autovalores (em ordem crescente) e autovetores de uma matriz simétrica (método de Jacobi). */
export function autovetores(matriz) {
  const n = matriz.length;
  const M = matriz.map(l => [...l]);
  const V = M.map((_, i) => M.map((__, j) => (i === j ? 1 : 0))); // linhas = vetores
  for (let volta = 0; volta < 60; volta++) {
    let resto = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(M[p][q]) < 1e-14) continue;
      resto += Math.abs(M[p][q]);
      const t = 0.5 * Math.atan2(2 * M[p][q], M[q][q] - M[p][p]);
      const [c, s] = [Math.cos(t), Math.sin(t)];
      for (let k = 0; k < n; k++) { const [x, y] = [M[k][p], M[k][q]]; M[k][p] = c * x - s * y; M[k][q] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const [x, y] = [M[p][k], M[q][k]]; M[p][k] = c * x - s * y; M[q][k] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const [x, y] = [V[p][k], V[q][k]]; V[p][k] = c * x - s * y; V[q][k] = s * x + c * y; }
    }
    if (resto < 1e-12) break;
  }
  return M.map((l, i) => ({ valor: l[i], vetor: V[i] })).sort((a, b) => a.valor - b.valor);
}

const centroDe = (pontos) => [0, 1, 2].map(e => pontos.reduce((s, p) => s + p[e], 0) / pontos.length);

/**
 * Giro e deslocamento que levam os pontos `de` para cima dos pontos `para`
 * (quatérnio de Horn). Nunca espelha. Devolve { ponto(p), direcao(v) }.
 */
export function encaixar(de, para) {
  const [c, d] = [centroDe(de), centroDe(para)];
  const S = [0, 1, 2].map(i => [0, 1, 2].map(j => de.reduce((s, p, k) => s + (p[i] - c[i]) * (para[k][j] - d[j]), 0)));
  const [[xx, xy, xz], [yx, yy, yz], [zx, zy, zz]] = S;
  const [w, x, y, z] = autovetores([
    [xx + yy + zz, yz - zy, zx - xz, xy - yx],
    [yz - zy, xx - yy - zz, xy + yx, zx + xz],
    [zx - xz, xy + yx, yy - xx - zz, yz + zy],
    [xy - yx, zx + xz, yz + zy, zz - xx - yy]
  ])[3].vetor;
  const R = [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]
  ];
  const direcao = (v) => R.map(l => l[0] * v[0] + l[1] * v[1] + l[2] * v[2]);
  return { direcao, ponto: (p) => direcao([p[0] - c[0], p[1] - c[1], p[2] - c[2]]).map((v, i) => v + d[i]) };
}
