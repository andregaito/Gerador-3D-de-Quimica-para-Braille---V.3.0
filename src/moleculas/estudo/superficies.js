import { MOPAC7_BOHR_PER_ANGSTROM as BOHR, deorthogonalizeCoefficients, mopac7Basis, mopac7OverlapMatrix } from 'mopac7-wasm';

// ============================================================================
// SUPERFÍCIES DOS ORBITAIS E DO POTENCIAL ELETROSTÁTICO
// As contas são feitas em bohr, nas posições do MOPAC. Cada superfície volta em
// Å, no lugar do desenho: { vertices, normais, indices } e, no potencial, `valores`.
// ============================================================================

const DENTRO_DA_NUVEM = 0.8; // parte da probabilidade que fica dentro da superfície do orbital
export const DENSIDADE = 0.002; // elétrons/bohr³: a "pele" da molécula, perto do raio de van der Waals
const HARTREE_KJ = 2625.5; // kJ/mol

/** Prepara a base (gaussianas), os coeficientes e a grade de pontos em volta da molécula. */
export function preparar({ bruto, encaixe, ocupacao }) {
  const base = mopac7Basis(bruto);
  const C = deorthogonalizeCoefficients(bruto.coefficients, base, mopac7OverlapMatrix(base));
  const tabelas = base.shells.map(tabelar);
  const centros = Array.from({ length: base.centers.length / 3 }, (_, i) => Array.from(base.centers.slice(i * 3, i * 3 + 3)));
  const funcoes = base.functions.map(f => ({ ...f, centro: centros[f.atomIndex], eixo: f.powers.indexOf(1), tabela: tabelas[f.shell], camada: base.shells[f.shell] }));
  const nucleos = centros.map((p, i) => ({ p, carga: Math.round(bruto.electronDensities[i] + bruto.charges[i]) }));
  return { funcoes, nucleos, C, ocupacao, n: base.functions.length, encaixe };
}

/** Parte radial de cada camada em uma tabela por r², para não repetir seis exponenciais em cada ponto. */
function tabelar({ exponents, coefficients }) {
  const valor = (r2) => exponents.reduce((s, a, k) => s + coefficients[k] * Math.exp(-a * r2), 0);
  let alcance = 3;
  while (alcance < 14 && Math.abs(valor(alcance * alcance)) * alcance > 1e-4) alcance += 0.5;
  const N = 3000; const passo = (alcance * alcance) / N;
  return { alcance, passo, valores: Float64Array.from({ length: N + 2 }, (_, i) => valor(i * passo)) };
}

function criarGrade(nucleos, margem, passoMinimo, maximo) {
  const min = [0, 1, 2].map(e => Math.min(...nucleos.map(n => n.p[e])) - margem);
  const lados = [0, 1, 2].map(e => Math.max(...nucleos.map(n => n.p[e])) + margem - min[e]);
  const h = Math.max(passoMinimo, Math.cbrt(lados[0] * lados[1] * lados[2] / maximo));
  const n = lados.map(l => Math.ceil(l / h) + 1);
  return { min, h, n, total: n[0] * n[1] * n[2] };
}

/** Valor do orbital `k` em cada ponto da grade. */
function orbitalNaGrade({ funcoes, C, n: nf }, grade, k) {
  const { min, h, n } = grade;
  const campo = new Float32Array(grade.total);
  funcoes.forEach(({ centro, eixo, tabela }, f) => {
    const c = C[k * nf + f];
    if (Math.abs(c) < 1e-5) return;
    const { alcance, passo, valores } = tabela;
    const [de, ate] = [0, 1].map(l => [0, 1, 2].map(e => (l ? Math.min(n[e] - 1, Math.floor((centro[e] + alcance - min[e]) / h)) : Math.max(0, Math.ceil((centro[e] - alcance - min[e]) / h)))));
    const limite = alcance * alcance;
    for (let iz = de[2]; iz <= ate[2]; iz++) {
      const z = min[2] + iz * h - centro[2];
      for (let iy = de[1]; iy <= ate[1]; iy++) {
        const y = min[1] + iy * h - centro[1];
        const r0 = z * z + y * y;
        if (r0 > limite) continue;
        let i = (iz * n[1] + iy) * n[0] + de[0];
        for (let ix = de[0]; ix <= ate[0]; ix++, i++) {
          const x = min[0] + ix * h - centro[0];
          const r2 = r0 + x * x;
          if (r2 >= limite) continue;
          const t = r2 / passo; const j = t | 0;
          const radial = valores[j] + (t - j) * (valores[j + 1] - valores[j]);
          campo[i] += c * radial * (eixo < 0 ? 1 : eixo === 0 ? x : eixo === 1 ? y : z);
        }
      }
    }
  });
  return campo;
}

/** Valor de corte que deixa a parte pedida da probabilidade dentro da superfície. */
function corteDaNuvem(campo) {
  const maior = campo.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  const caixas = new Float64Array(2000);
  let total = 0;
  campo.forEach(v => { const p = v * v; total += p; caixas[Math.min(1999, Math.floor(Math.abs(v) / maior * 2000))] += p; });
  let soma = 0; let i = 1999;
  while (i > 0 && soma + caixas[i] < total * DENTRO_DA_NUVEM) soma += caixas[i--];
  return i / 2000 * maior;
}

/**
 * Superfície onde o campo vale `corte` ("surface nets": um vértice por célula
 * cortada, na média dos cortes das arestas). As normais saem do gradiente.
 */
export function superficie(campo, { min, h, n }, corte, sinal = 1) {
  const [nx, ny, nz] = n;
  const em = (x, y, z) => sinal * campo[(z * ny + y) * nx + x];
  const vertices = []; const indices = [];
  const numero = new Int32Array(campo.length).fill(-1);
  const cantos = [];
  for (let i = 0; i < 8; i++) cantos.push([i & 1, (i >> 1) & 1, i >> 2]);
  const arestas = [];
  for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) arestas.push([i, i | b]);
  const v = new Float64Array(8);
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    let dentro = 0;
    for (let i = 0; i < 8; i++) { v[i] = em(x + cantos[i][0], y + cantos[i][1], z + cantos[i][2]) - corte; if (v[i] > 0) dentro++; }
    if (dentro === 0 || dentro === 8) continue;
    let k = 0; const p = [0, 0, 0];
    arestas.forEach(([a, b]) => {
      if ((v[a] > 0) === (v[b] > 0)) return;
      const t = v[a] / (v[a] - v[b]); k++;
      for (let e = 0; e < 3; e++) p[e] += cantos[a][e] + t * (cantos[b][e] - cantos[a][e]);
    });
    numero[(z * ny + y) * nx + x] = vertices.length / 3;
    vertices.push(min[0] + (x + p[0] / k) * h, min[1] + (y + p[1] / k) * h, min[2] + (z + p[2] / k) * h);
  }
  const passo = [1, nx, nx * ny];
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const i = (z * ny + y) * nx + x;
    const aqui = sinal * campo[i] > corte;
    for (let e = 0; e < 3; e++) {
      if (aqui === sinal * campo[i + passo[e]] > corte) continue;
      const [u, w] = [passo[(e + 1) % 3], passo[(e + 2) % 3]];
      const [a, b, c, d] = [numero[i], numero[i - u], numero[i - u - w], numero[i - w]];
      if (aqui) indices.push(a, b, c, a, c, d); else indices.push(a, c, b, a, d, c);
    }
  }
  const normais = new Float32Array(vertices.length);
  for (let i = 0; i < vertices.length; i += 3) {
    const g = [0, 1, 2].map(e => {
      const valor = (s) => {
        const q = [0, 1, 2].map(k => Math.min(n[k] - 1.001, Math.max(0, (vertices[i + k] - min[k]) / h + (k === e ? s : 0))));
        const [x, y, z] = q.map(Math.floor); const [fx, fy, fz] = [q[0] - x, q[1] - y, q[2] - z];
        const linha = (yy, zz) => em(x, yy, zz) * (1 - fx) + em(x + 1, yy, zz) * fx;
        return (linha(y, z) * (1 - fy) + linha(y + 1, z) * fy) * (1 - fz) + (linha(y, z + 1) * (1 - fy) + linha(y + 1, z + 1) * fy) * fz;
      };
      return valor(-0.7) - valor(0.7);
    });
    const t = Math.hypot(...g) || 1;
    normais.set(g.map(x => x / t), i);
  }
  return { vertices, normais, indices: Uint32Array.from(indices) };
}

/** Leva a superfície de bohr para Å, no lugar do desenho. */
function noLugar({ vertices, normais, indices }, { ponto, direcao }) {
  const [v, n] = [new Float32Array(vertices.length), new Float32Array(vertices.length)];
  for (let i = 0; i < vertices.length; i += 3) {
    v.set(ponto([vertices[i] * BOHR, vertices[i + 1] * BOHR, vertices[i + 2] * BOHR]), i);
    n.set(direcao([normais[i], normais[i + 1], normais[i + 2]]), i);
  }
  return { vertices: v, normais: n, indices };
}

/** As duas fases do orbital: { positiva, negativa }. */
export function nuvemDoOrbital(preparo, k) {
  const grade = criarGrade(preparo.nucleos, 6.5, 0.3, 420_000);
  const campo = orbitalNaGrade(preparo, grade, k);
  const corte = corteDaNuvem(campo);
  return { positiva: noLugar(superficie(campo, grade, corte), preparo.encaixe), negativa: noLugar(superficie(campo, grade, corte, -1), preparo.encaixe) };
}

/** Densidade eletrônica (elétrons de valência) na grade. */
export function densidadeNaGrade(preparo, grade = criarGrade(preparo.nucleos, 6.5, 0.3, 260_000)) {
  const campo = new Float32Array(grade.total);
  preparo.ocupacao.forEach((o, k) => {
    if (!o) return;
    const orbital = orbitalNaGrade(preparo, grade, k);
    for (let i = 0; i < campo.length; i++) campo[i] += o * orbital[i] * orbital[i];
  });
  return { campo, grade };
}

// --- Potencial eletrostático --------------------------------------------------
// V(r) = Σ Z/|r − R| − ∫ ρ(r')/|r − r'| dr', com a densidade escrita em
// gaussianas de Hermite (McMurchie e Davidson) e a função de Boys até a ordem 2.

const PASSO_BOYS = 0.05; const FIM_BOYS = 35;
const BOYS = (() => { // F0 a F4 em cada ponto da tabela (F3 e F4 servem à interpolação)
  const N = Math.round(FIM_BOYS / PASSO_BOYS) + 2; const t = new Float64Array(N * 5);
  for (let i = 0; i < N; i++) {
    const T = i * PASSO_BOYS; const e = Math.exp(-T);
    let termo = 1 / 9; let soma = termo;
    for (let k = 1; k < 200 && termo > 1e-17 * soma; k++) { termo *= T / (4.5 + k); soma += termo; }
    t[i * 5 + 4] = e * soma;
    for (let m = 3; m >= 0; m--) t[i * 5 + m] = (2 * T * t[i * 5 + m + 1] + e) / (2 * m + 1);
  }
  return t;
})();

/** A densidade como lista de gaussianas de Hermite: [p, Px, Py, Pz, H000, H100, H010, H001, H200, H020, H002, H110, H101, H011]. */
function densidadeEmHermite({ funcoes, C, ocupacao, n }) {
  const cheios = ocupacao.flatMap((o, k) => (o ? [[o, k * n]] : []));
  const P = (i, j) => cheios.reduce((s, [o, k]) => s + o * C[k + i] * C[k + j], 0);
  // As funções de cada camada em cada átomo (s: uma; p: três).
  const camadas = new Map();
  funcoes.forEach((f, i) => {
    const chave = `${f.atomIndex} ${f.shell}`;
    if (!camadas.has(chave)) camadas.set(chave, { centro: f.centro, camada: f.camada, funcoes: [] });
    camadas.get(chave).funcoes.push({ i, eixo: f.eixo });
  });
  const lista = [...camadas.values()]; const saida = [];
  lista.forEach((A, x) => lista.slice(0, x + 1).forEach((B, y) => {
    const dobro = x === y ? 1 : 2;
    const AB = [0, 1, 2].map(e => A.centro[e] - B.centro[e]);
    const r2 = AB[0] ** 2 + AB[1] ** 2 + AB[2] ** 2;
    const pares = A.funcoes.flatMap(f => B.funcoes.map(g => ({ a: f.eixo, b: g.eixo, p: dobro * P(f.i, g.i) })));
    A.camada.exponents.forEach((a, k) => B.camada.exponents.forEach((b, l) => {
      const p = a + b;
      const K = A.camada.coefficients[k] * B.camada.coefficients[l] * Math.exp(-a * b / p * r2);
      if (Math.abs(K) * (Math.PI / p) ** 1.5 < 1e-6) return;
      const centro = [0, 1, 2].map(e => (a * A.centro[e] + b * B.centro[e]) / p);
      const H = new Float64Array(10); // 000, x, y, z, xx, yy, zz, xy, xz, yz
      const q = 1 / (2 * p);
      pares.forEach(({ a: i, b: j, p: peso }) => {
        const w = peso * K;
        const [PA, PB] = [i < 0 ? 0 : centro[i] - A.centro[i], j < 0 ? 0 : centro[j] - B.centro[j]];
        if (i < 0 && j < 0) H[0] += w;
        else if (j < 0) { H[0] += w * PA; H[1 + i] += w * q; }
        else if (i < 0) { H[0] += w * PB; H[1 + j] += w * q; }
        else {
          H[0] += w * (PA * PB + (i === j ? q : 0));
          H[1 + i] += w * PB * q; H[1 + j] += w * PA * q;
          H[i === j ? 4 + i : 6 + i + j] += w * q * q;
        }
      });
      if (H.every(h => Math.abs(h) * (Math.PI / p) ** 1.5 < 3e-6)) return;
      saida.push(p, ...centro, ...H);
    }));
  }));
  return Float64Array.from(saida);
}

/** Potencial (hartree por carga unitária) em cada ponto: `pontos` em bohr, em sequência. */
export function potencialEm(preparo, pontos) {
  const D = densidadeEmHermite(preparo);
  const V = new Float64Array(pontos.length / 3);
  for (let i = 0; i < V.length; i++) {
    const [x, y, z] = [pontos[i * 3], pontos[i * 3 + 1], pontos[i * 3 + 2]];
    let soma = 0;
    for (let d = 0; d < D.length; d += 14) {
      const p = D[d]; const [X, Y, Z] = [x - D[d + 1], y - D[d + 2], z - D[d + 3]];
      const T = p * (X * X + Y * Y + Z * Z);
      let F0; let F1; let F2;
      if (T >= FIM_BOYS) { F0 = 0.5 * Math.sqrt(Math.PI / T); F1 = F0 / (2 * T); F2 = 3 * F1 / (2 * T); } else {
        const j = Math.round(T / PASSO_BOYS); const u = j * PASSO_BOYS - T; const t = j * 5;
        F2 = BOYS[t + 2] + u * (BOYS[t + 3] + u * 0.5 * BOYS[t + 4]);
        F1 = BOYS[t + 1] + u * (BOYS[t + 2] + u * 0.5 * (BOYS[t + 3] + u / 3 * BOYS[t + 4]));
        F0 = BOYS[t] + u * (BOYS[t + 1] + u * 0.5 * (BOYS[t + 2] + u / 3 * (BOYS[t + 3] + u / 4 * BOYS[t + 4])));
      }
      const g = 2 * p; const R1 = -g * F1; const R2 = g * g * F2;
      // A derivada em relação ao centro da gaussiana troca o sinal dos termos de ordem ímpar.
      soma += 2 * Math.PI / p * (D[d + 4] * F0 - R1 * (D[d + 5] * X + D[d + 6] * Y + D[d + 7] * Z)
        + (D[d + 8] + D[d + 9] + D[d + 10]) * R1
        + R2 * (D[d + 8] * X * X + D[d + 9] * Y * Y + D[d + 10] * Z * Z + D[d + 11] * X * Y + D[d + 12] * X * Z + D[d + 13] * Y * Z));
    }
    V[i] = preparo.nucleos.reduce((s, { p, carga }) => s + carga / Math.hypot(x - p[0], y - p[1], z - p[2]), 0) - soma;
  }
  return V;
}

/** Superfície de densidade colorida pelo potencial, em kJ/mol. */
export function mapaDoPotencial(preparo) {
  const { campo, grade } = densidadeNaGrade(preparo);
  // Os elétrons internos ficam fora da conta, e a densidade cai junto do núcleo:
  // sem isto, uma segunda superfície apareceria dentro dos átomos maiores.
  const { min, h, n } = grade;
  preparo.nucleos.forEach(({ p }) => {
    const [de, ate] = [-1, 1].map(s => p.map((x, e) => Math.round((x + s - min[e]) / h)));
    for (let z = de[2]; z <= ate[2]; z++) for (let y = de[1]; y <= ate[1]; y++) for (let x = de[0]; x <= ate[0]; x++) {
      const i = (z * n[1] + y) * n[0] + x;
      campo[i] = Math.max(campo[i], 0.05);
    }
  });
  const pele = superficie(campo, grade, DENSIDADE);
  const valores = Float32Array.from(potencialEm(preparo, pele.vertices), v => v * HARTREE_KJ);
  return { ...noLugar(pele, preparo.encaixe), valores, minimo: Math.min(...valores), maximo: Math.max(...valores) };
}
