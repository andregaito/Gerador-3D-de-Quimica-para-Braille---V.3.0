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

/**
 * Autovalores (em ordem crescente) e autovetores de uma matriz simétrica grande, em sequência:
 * { valores, vetores }, com um vetor por linha. Redução de Householder e método QL
 * (rotinas tred2 e tql2 do EISPACK, domínio público).
 */
export function decompor(A, n) {
  const V = Float64Array.from(A); // V[i * n + j], colunas = vetores
  const d = new Float64Array(n); const e = new Float64Array(n);
  for (let j = 0; j < n; j++) d[j] = V[(n - 1) * n + j];
  for (let i = n - 1; i > 0; i--) {
    let escala = 0; let h = 0;
    for (let k = 0; k < i; k++) escala += Math.abs(d[k]);
    if (escala === 0) {
      e[i] = d[i - 1];
      for (let j = 0; j < i; j++) { d[j] = V[(i - 1) * n + j]; V[i * n + j] = 0; V[j * n + i] = 0; }
    } else {
      for (let k = 0; k < i; k++) { d[k] /= escala; h += d[k] * d[k]; }
      let f = d[i - 1]; let g = f > 0 ? -Math.sqrt(h) : Math.sqrt(h);
      e[i] = escala * g; h -= f * g; d[i - 1] = f - g;
      for (let j = 0; j < i; j++) e[j] = 0;
      for (let j = 0; j < i; j++) {
        f = d[j]; V[j * n + i] = f; g = e[j] + V[j * n + j] * f;
        for (let k = j + 1; k < i; k++) { g += V[k * n + j] * d[k]; e[k] += V[k * n + j] * f; }
        e[j] = g;
      }
      f = 0;
      for (let j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; }
      const hh = f / (h + h);
      for (let j = 0; j < i; j++) e[j] -= hh * d[j];
      for (let j = 0; j < i; j++) {
        f = d[j]; g = e[j];
        for (let k = j; k < i; k++) V[k * n + j] -= f * e[k] + g * d[k];
        d[j] = V[(i - 1) * n + j]; V[i * n + j] = 0;
      }
    }
    d[i] = h;
  }
  for (let i = 0; i < n - 1; i++) {
    V[(n - 1) * n + i] = V[i * n + i]; V[i * n + i] = 1;
    const h = d[i + 1];
    if (h !== 0) {
      for (let k = 0; k <= i; k++) d[k] = V[k * n + i + 1] / h;
      for (let j = 0; j <= i; j++) {
        let g = 0;
        for (let k = 0; k <= i; k++) g += V[k * n + i + 1] * V[k * n + j];
        for (let k = 0; k <= i; k++) V[k * n + j] -= g * d[k];
      }
    }
    for (let k = 0; k <= i; k++) V[k * n + i + 1] = 0;
  }
  for (let j = 0; j < n; j++) { d[j] = V[(n - 1) * n + j]; V[(n - 1) * n + j] = 0; }
  V[n * n - 1] = 1; e[0] = 0;

  // Daqui em diante os vetores ficam em linhas, que é mais rápido.
  const L = new Float64Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) L[j * n + i] = V[i * n + j];
  for (let i = 1; i < n; i++) e[i - 1] = e[i];
  e[n - 1] = 0;
  let f = 0; let teste = 0;
  for (let l = 0; l < n; l++) {
    teste = Math.max(teste, Math.abs(d[l]) + Math.abs(e[l]));
    let m = l;
    while (m < n - 1 && Math.abs(e[m]) > 2.2e-16 * teste) m++;
    if (m > l) {
      do {
        let g = d[l]; let p = (d[l + 1] - g) / (2 * e[l]); let r = Math.hypot(p, 1);
        if (p < 0) r = -r;
        d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r);
        const dl1 = d[l + 1]; let h = g - d[l];
        for (let i = l + 2; i < n; i++) d[i] -= h;
        f += h; p = d[m];
        let c = 1; let c2 = c; let c3 = c; const el1 = e[l + 1]; let s = 0; let s2 = 0;
        for (let i = m - 1; i >= l; i--) {
          c3 = c2; c2 = c; s2 = s;
          g = c * e[i]; h = c * p; r = Math.hypot(p, e[i]);
          e[i + 1] = s * r; s = e[i] / r; c = p / r; p = c * d[i] - s * g;
          d[i + 1] = h + s * (c * g + s * d[i]);
          const [a, b] = [i * n, (i + 1) * n];
          for (let k = 0; k < n; k++) { const y = L[b + k]; const x = L[a + k]; L[b + k] = s * x + c * y; L[a + k] = c * x - s * y; }
        }
        p = -s * s2 * c3 * el1 * e[l] / dl1;
        e[l] = s * p; d[l] = c * p;
      } while (Math.abs(e[l]) > 2.2e-16 * teste);
    }
    d[l] += f; e[l] = 0;
  }
  const ordem = Array.from(d, (_, i) => i).sort((a, b) => d[a] - d[b]);
  const vetores = new Float64Array(n * n);
  ordem.forEach((i, k) => vetores.set(L.subarray(i * n, i * n + n), k * n));
  return { valores: Float64Array.from(ordem, i => d[i]), vetores };
}
