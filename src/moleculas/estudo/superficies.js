import { MOPAC7_BOHR_PER_ANGSTROM as BOHR, deorthogonalizeCoefficients, mopac7Basis, mopac7OverlapMatrix } from 'mopac7-wasm';
import { elemento } from '../elementos';
import { camadasDe } from './camadas';
import { agrupar, densidadeGeral, esfericos, matrizDensidade, somaDeHermite } from './gaussianas';

// ============================================================================
// SUPERFÍCIES DOS ORBITAIS E DO POTENCIAL ELETROSTÁTICO
// As contas são feitas em bohr, nas posições do MOPAC. Cada superfície volta em
// Å, no lugar do desenho: { vertices, normais, indices } e, no potencial, `valores`.
// ============================================================================

const DENTRO_DA_NUVEM = 0.8; // parte da probabilidade que fica dentro da superfície do orbital
export const DENSIDADE = 0.002; // elétrons/bohr³: a "pele" da molécula, perto do raio de van der Waals
const HARTREE_KJ = 2625.5; // kJ/mol

/** Prepara a base (gaussianas), os coeficientes e a grade de pontos em volta da molécula. */
export function preparar({ bruto, encaixe, ocupacao, atomos }) {
  const base = mopac7Basis(bruto);
  const C = deorthogonalizeCoefficients(bruto.coefficients, base, mopac7OverlapMatrix(base));
  const camadas = base.shells.map((c, i) => ({ ...c, l: base.functions.find(f => f.shell === i).powers.includes(1) ? 1 : 0 }));
  const centros = Array.from({ length: base.centers.length / 3 }, (_, i) => Array.from(base.centers.slice(i * 3, i * 3 + 3)));
  const funcoes = base.functions.map(f => ({ atomIndex: f.atomIndex, centro: centros[f.atomIndex], polinomio: [[1, ...f.powers]], camada: camadas[f.shell] }));
  const nucleos = centros.map((p, i) => ({ p, carga: Math.round(bruto.electronDensities[i] + bruto.charges[i]) }));
  // O MOPAC guarda só a valência: nos metais (Li, Mg, Zn...), a camada de baixo também faz parte da pele do átomo.
  const internas = atomos.flatMap(({ z }, atomIndex) => (elemento(z).valencia >= 3 || z <= 2 ? [] : camadasDe(z).filter(c => c.n < elemento(z).periodo)
    .flatMap(camada => esfericos(camada.l).map(polinomio => ({ atomIndex, centro: centros[atomIndex], camada, polinomio })))));
  return { funcoes, nucleos, C, ocupacao, n: base.functions.length, encaixe, internas };
}

/** Parte radial de cada camada em uma tabela por r², para não repetir seis exponenciais em cada ponto. */
const tabelas = new WeakMap();
function tabelar(camada) {
  if (tabelas.has(camada)) return tabelas.get(camada);
  const { exponents, coefficients, l } = camada;
  const valor = (r2) => exponents.reduce((s, a, k) => s + coefficients[k] * Math.exp(-a * r2), 0);
  let alcance = 3;
  while (alcance < 30 && Math.abs(valor(alcance * alcance)) * alcance ** Math.max(1, l) > 1e-4) alcance += 0.5;
  const N = Math.max(3000, Math.ceil(alcance * alcance / 0.03)); const passo = (alcance * alcance) / N;
  const tabela = { alcance, passo, valores: Float64Array.from({ length: N + 2 }, (_, i) => valor(i * passo)) };
  tabelas.set(camada, tabela);
  return tabela;
}

const MARGEM = 6.5; // bohr: basta para os orbitais do MOPAC
/** Espaço em volta dos núcleos: até onde vai 99% do orbital atômico mais espalhado entre os usados. */
function margemDe({ funcoes, C, n }, orbitais) {
  let margem = MARGEM;
  new Set(funcoes.filter((_, i) => orbitais.some(k => Math.abs(C[k * n + i]) > 0.1)).map(f => f.camada)).forEach(camada => {
    const { alcance, passo, valores } = tabelar(camada);
    const peso = (r) => (valores[Math.floor(r * r / passo)] * r ** (camada.l + 1)) ** 2;
    const raios = Array.from({ length: Math.floor(alcance / 0.1) }, (_, i) => (i + 0.5) * 0.1);
    const total = raios.reduce((s, r) => s + peso(r), 0);
    let soma = 0; const fim = raios.find(r => { soma += peso(r); return soma > total * 0.99; });
    margem = Math.max(margem, fim ?? alcance);
  });
  return margem;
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
  funcoes.forEach(({ centro, polinomio, camada }, f) => {
    const c = C[k * nf + f];
    if (Math.abs(c) < 1e-5) return;
    const { alcance, passo, valores } = tabelar(camada);
    const k0 = new Float64Array(4); // o polinômio em x, com y e z da linha
    const [de, ate] = [0, 1].map(l => [0, 1, 2].map(e => (l ? Math.min(n[e] - 1, Math.floor((centro[e] + alcance - min[e]) / h)) : Math.max(0, Math.ceil((centro[e] - alcance - min[e]) / h)))));
    const limite = alcance * alcance;
    for (let iz = de[2]; iz <= ate[2]; iz++) {
      const z = min[2] + iz * h - centro[2];
      for (let iy = de[1]; iy <= ate[1]; iy++) {
        const y = min[1] + iy * h - centro[1];
        const r0 = z * z + y * y;
        if (r0 > limite) continue;
        k0.fill(0);
        polinomio.forEach(([p, i, j, l]) => { k0[i] += c * p * y ** j * z ** l; });
        const [a0, a1, a2, a3] = k0;
        let i = (iz * n[1] + iy) * n[0] + de[0];
        for (let ix = de[0]; ix <= ate[0]; ix++, i++) {
          const x = min[0] + ix * h - centro[0];
          const r2 = r0 + x * x;
          if (r2 >= limite) continue;
          const t = r2 / passo; const j = t | 0;
          const radial = valores[j] + (t - j) * (valores[j + 1] - valores[j]);
          campo[i] += radial * (a0 + x * (a1 + x * (a2 + x * a3)));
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
  const grade = criarGrade(preparo.nucleos, margemDe(preparo, [k]), 0.3, 420_000);
  const campo = orbitalNaGrade(preparo, grade, k);
  const corte = corteDaNuvem(campo);
  return { positiva: noLugar(superficie(campo, grade, corte), preparo.encaixe), negativa: noLugar(superficie(campo, grade, corte, -1), preparo.encaixe) };
}

/** Densidade eletrônica (elétrons de valência) na grade. */
export function densidadeNaGrade(preparo, grade = criarGrade(preparo.nucleos, MARGEM, 0.3, 260_000)) {
  const campo = new Float32Array(grade.total);
  preparo.ocupacao.forEach((o, k) => {
    if (!o) return;
    const orbital = orbitalNaGrade(preparo, grade, k);
    for (let i = 0; i < campo.length; i++) campo[i] += o * orbital[i] * orbital[i];
  });
  (preparo.internas ?? []).forEach(f => {
    const camada = orbitalNaGrade({ funcoes: [f], C: [1], n: 1 }, grade, 0);
    for (let i = 0; i < campo.length; i++) campo[i] += 2 * camada[i] * camada[i];
  });
  return { campo, grade };
}

// --- Potencial eletrostático --------------------------------------------------
// V(r) = Σ Z/|r − R| − ∫ ρ(r')/|r − r'| dr', com a densidade escrita em
// gaussianas de Hermite (McMurchie e Davidson) e a função de Boys até a ordem 2.

const PASSO_BOYS = 0.05; const FIM_BOYS = 35;
const ORDENS = 10;
const BOYS = (() => { // F0 a F9 em cada ponto da tabela (as três últimas servem à interpolação)
  const N = Math.round(FIM_BOYS / PASSO_BOYS) + 2; const t = new Float64Array(N * ORDENS);
  for (let i = 0; i < N; i++) {
    const T = i * PASSO_BOYS; const e = Math.exp(-T);
    let termo = 1 / 19; let soma = termo;
    for (let k = 1; k < 200 && termo > 1e-17 * soma; k++) { termo *= T / (9.5 + k); soma += termo; }
    t[i * ORDENS + 9] = e * soma;
    for (let m = 8; m >= 0; m--) t[i * ORDENS + m] = (2 * T * t[i * ORDENS + m + 1] + e) / (2 * m + 1);
  }
  return t;
})();

const FBOYS = new Float64Array(7);
/** Função de Boys de 0 a `ordem` (até 6). */
function boys(ordem, T) {
  const F = FBOYS;
  if (T >= FIM_BOYS) {
    F[0] = 0.5 * Math.sqrt(Math.PI / T);
    for (let m = 1; m <= ordem; m++) F[m] = (2 * m - 1) * F[m - 1] / (2 * T);
  } else {
    const j = Math.round(T / PASSO_BOYS); const u = j * PASSO_BOYS - T; const t = j * ORDENS;
    for (let m = 0; m <= ordem; m++) F[m] = BOYS[t + m] + u * (BOYS[t + m + 1] + u * 0.5 * (BOYS[t + m + 2] + u / 3 * BOYS[t + m + 3]));
  }
  return F;
}

/** A densidade das camadas s e p como lista de gaussianas de Hermite: [p, Px, Py, Pz, H000, H100, H010, H001, H200, H020, H002, H110, H101, H011]. */
function densidadeEmHermite(grupos, P) {
  const lista = grupos.filter(g => g.l < 2).map(g => ({ ...g, funcoes: g.funcoes.map(({ i, polinomio: [[peso, ...potencias]] }) => ({ i, peso, eixo: potencias.indexOf(1) })) }));
  const saida = [];
  lista.forEach((A, x) => lista.slice(0, x + 1).forEach((B, y) => {
    const dobro = x === y ? 1 : 2;
    const AB = [0, 1, 2].map(e => A.centro[e] - B.centro[e]);
    const r2 = AB[0] ** 2 + AB[1] ** 2 + AB[2] ** 2;
    const pares = A.funcoes.flatMap(f => B.funcoes.map(g => ({ a: f.eixo, b: g.eixo, p: dobro * f.peso * g.peso * P(f.i, g.i) })));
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
  const grupos = agrupar(preparo.funcoes); const P = matrizDensidade(preparo);
  const D = densidadeEmHermite(grupos, P);
  const altas = densidadeGeral(grupos, P, (A, B) => A.l > 1 || B.l > 1); // pares com camadas d ou f
  const V = new Float64Array(pontos.length / 3);
  for (let i = 0; i < V.length; i++) {
    const [x, y, z] = [pontos[i * 3], pontos[i * 3 + 1], pontos[i * 3 + 2]];
    let soma = 0;
    for (let d = 0; d < D.length; d += 14) {
      const p = D[d]; const [X, Y, Z] = [x - D[d + 1], y - D[d + 2], z - D[d + 3]];
      const T = p * (X * X + Y * Y + Z * Z);
      let F0; let F1; let F2;
      if (T >= FIM_BOYS) { F0 = 0.5 * Math.sqrt(Math.PI / T); F1 = F0 / (2 * T); F2 = 3 * F1 / (2 * T); } else {
        const j = Math.round(T / PASSO_BOYS); const u = j * PASSO_BOYS - T; const t = j * ORDENS;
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
    altas.forEach(({ p, centro, ordem, H }) => {
      const d = [centro[0] - x, centro[1] - y, centro[2] - z];
      soma += 2 * Math.PI / p * somaDeHermite(ordem, H, p, d, boys(ordem, p * (d[0] * d[0] + d[1] * d[1] + d[2] * d[2])));
    });
    V[i] = preparo.nucleos.reduce((s, { p, carga }) => s + carga / Math.hypot(x - p[0], y - p[1], z - p[2]), 0) - soma;
  }
  return V;
}

/**
 * Os elétrons internos ficam fora da conta, e a densidade cai junto do núcleo: sem
 * isto, uma segunda superfície apareceria dentro dos átomos. Só fica rarefeito o
 * que tem caminho até a borda da grade. Os pontos já densos não mudam: é o valor
 * deles que dá a posição exata da superfície entre um ponto e outro.
 */
function encherOcos(campo, { n }) {
  const fora = new Uint8Array(campo.length); const pilha = [0];
  const passos = [1, n[0], n[0] * n[1]];
  fora[0] = 1; // um canto da grade
  while (pilha.length) {
    const i = pilha.pop();
    const lugar = [i % n[0], Math.floor(i / n[0]) % n[1], Math.floor(i / passos[2])];
    for (let e = 0; e < 3; e++) for (const s of [-1, 1]) {
      const j = i + s * passos[e];
      if (lugar[e] + s < 0 || lugar[e] + s >= n[e] || fora[j] || campo[j] > DENSIDADE) continue;
      fora[j] = 1; pilha.push(j);
    }
  }
  for (let i = 0; i < campo.length; i++) if (!fora[i] && campo[i] <= DENSIDADE) campo[i] = 0.05;
}

/** Superfície de densidade colorida pelo potencial, em kJ/mol. */
export function mapaDoPotencial(preparo) {
  const { campo, grade } = densidadeNaGrade(preparo);
  encherOcos(campo, grade);
  const pele = superficie(campo, grade, DENSIDADE);
  const valores = Float32Array.from(potencialEm(preparo, pele.vertices), v => v * HARTREE_KJ);
  return { ...noLugar(pele, preparo.encaixe), valores, minimo: Math.min(...valores), maximo: Math.max(...valores) };
}
