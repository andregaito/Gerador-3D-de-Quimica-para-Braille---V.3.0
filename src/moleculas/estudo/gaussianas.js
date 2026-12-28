// Integrais de orbitais escritos em gaussianas (McMurchie e Davidson, 1978).
// Função = { atomIndex, centro (bohr), camada: { l, exponents, coefficients }, polinomio },
// com polinomio = [[coeficiente, potência de x, de y, de z], ...].

const PI = Math.PI;
const f3 = (k) => Math.sqrt(k / PI);
// Harmônicos esféricos reais, vezes r^l.
const HARMONICOS = [
  [[[f3(1 / 4), 0, 0, 0]]],
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(p => [[f3(3 / 4), ...p]]),
  [
    [[f3(15 / 4), 1, 1, 0]], [[f3(15 / 4), 0, 1, 1]], [[f3(15 / 4), 1, 0, 1]],
    [[f3(5 / 16) * 2, 0, 0, 2], [-f3(5 / 16), 2, 0, 0], [-f3(5 / 16), 0, 2, 0]],
    [[f3(15 / 16), 2, 0, 0], [-f3(15 / 16), 0, 2, 0]]
  ],
  [
    [[f3(7 / 16) * 2, 0, 0, 3], [-f3(7 / 16) * 3, 2, 0, 1], [-f3(7 / 16) * 3, 0, 2, 1]],
    [[f3(21 / 32) * 4, 1, 0, 2], [-f3(21 / 32), 3, 0, 0], [-f3(21 / 32), 1, 2, 0]],
    [[f3(21 / 32) * 4, 0, 1, 2], [-f3(21 / 32), 2, 1, 0], [-f3(21 / 32), 0, 3, 0]],
    [[f3(105 / 16), 2, 0, 1], [-f3(105 / 16), 0, 2, 1]], [[f3(105 / 4), 1, 1, 1]],
    [[f3(35 / 32), 3, 0, 0], [-f3(35 / 32) * 3, 1, 2, 0]], [[f3(35 / 32) * 3, 2, 1, 0], [-f3(35 / 32), 0, 3, 0]]
  ]
];
/** Os 2l + 1 polinômios de uma camada (na d: xy, yz, xz, z², x² − y²). */
export const esfericos = (l) => HARMONICOS[l];

/** Produto de duas gaussianas em uma direção, em gaussianas de Hermite: E[i][j][t]. */
function hermite(la, lb, PA, PB, q) {
  const E = Array.from({ length: la + 1 }, () => Array.from({ length: lb + 1 }, () => new Float64Array(la + lb + 2)));
  E[0][0][0] = 1;
  const subir = (de, para, x, ordem) => { for (let t = 0; t <= ordem + 1; t++) para[t] = (t ? q * de[t - 1] : 0) + x * de[t] + (t + 1) * (de[t + 1] ?? 0); };
  for (let i = 0; i <= la; i++) {
    if (i) subir(E[i - 1][0], E[i][0], PA, i - 1);
    for (let j = 1; j <= lb; j++) subir(E[i][j - 1], E[i][j], PB, i + j - 1);
  }
  return E;
}

/** Junta as funções da mesma camada do mesmo átomo: [{ centro, camada, l, funcoes: [{ i, polinomio }] }]. */
export function agrupar(funcoes) {
  const grupos = [];
  funcoes.forEach((f, i) => {
    const ultimo = grupos[grupos.length - 1];
    const grupo = ultimo?.camada === f.camada && ultimo.atomIndex === f.atomIndex ? ultimo : { atomIndex: f.atomIndex, centro: f.centro, camada: f.camada, funcoes: [] };
    if (grupo !== ultimo) grupos.push(grupo);
    grupo.funcoes.push({ i, polinomio: f.polinomio });
  });
  return grupos.map(g => ({ ...g, l: Math.max(...g.funcoes.flatMap(f => f.polinomio.map(([, x, y, z]) => x + y + z))) }));
}

/** Percorre os pares de gaussianas de duas camadas: usar({ p, centro, fator, E: [Ex, Ey, Ez] }). */
export function paresDeGaussianas(A, B, usar) {
  const r2 = [0, 1, 2].reduce((s, e) => s + (A.centro[e] - B.centro[e]) ** 2, 0);
  A.camada.exponents.forEach((a, k) => B.camada.exponents.forEach((b, l) => {
    const p = a + b;
    const fator = A.camada.coefficients[k] * B.camada.coefficients[l] * Math.exp(-a * b / p * r2);
    if (Math.abs(fator) * (PI / p) ** 1.5 < 1e-8) return;
    const centro = [0, 1, 2].map(e => (a * A.centro[e] + b * B.centro[e]) / p);
    usar({ p, centro, fator, E: [0, 1, 2].map(e => hermite(A.l, B.l, centro[e] - A.centro[e], centro[e] - B.centro[e], 1 / (2 * p))) });
  }));
}

/** Matriz de sobreposição, em sequência. */
export function sobreposicoes(funcoes) {
  const n = funcoes.length; const S = new Float64Array(n * n);
  const grupos = agrupar(funcoes);
  grupos.forEach((A, x) => grupos.slice(0, x + 1).forEach(B => paresDeGaussianas(A, B, ({ p, fator, E }) => {
    const w = fator * (PI / p) ** 1.5;
    A.funcoes.forEach(f => B.funcoes.forEach(g => {
      let s = 0;
      f.polinomio.forEach(([c, i, j, k]) => g.polinomio.forEach(([d, l, m, o]) => { s += c * d * E[0][i][l][0] * E[1][j][m][0] * E[2][k][o][0]; }));
      S[f.i * n + g.i] += w * s;
    }));
  })));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) { const s = S[i * n + j] || S[j * n + i]; S[i * n + j] = s; S[j * n + i] = s; }
  }
  return S;
}

/**
 * Densidade eletrônica em gaussianas de Hermite, para camadas de qualquer tipo:
 * [{ p, centro, ordem, H }], com H na ordem de LISTAS. `serve(A, B)` escolhe os pares.
 */
export function densidadeGeral(grupos, P, serve = () => true) {
  const saida = [];
  grupos.forEach((A, x) => grupos.slice(0, x + 1).forEach((B, y) => {
    if (!serve(A, B)) return;
    const pares = A.funcoes.flatMap(f => B.funcoes.map(g => [f, g, (x === y ? 1 : 2) * P(f.i, g.i)])).filter(([, , w]) => Math.abs(w) > 1e-7);
    if (!pares.length) return;
    const ordem = A.l + B.l; const lado = ordem + 1;
    paresDeGaussianas(A, B, ({ p, centro, fator, E }) => {
      const H = new Float64Array(lado ** 3);
      pares.forEach(([f, g, w]) => f.polinomio.forEach(([c, i, j, k]) => g.polinomio.forEach(([d, l, m, o]) => {
        const base = w * fator * c * d;
        for (let t = 0; t <= i + l; t++) for (let u = 0; u <= j + m; u++) for (let v = 0; v <= k + o; v++) H[(t * lado + u) * lado + v] += base * E[0][i][l][t] * E[1][j][m][u] * E[2][k][o][v];
      })));
      if (H.every(h => Math.abs(h) * (PI / p) ** 1.5 < 3e-6)) return;
      saida.push({ p, centro, ordem, H: Float64Array.from(LISTAS[ordem], ([t, u, v]) => H[(t * lado + u) * lado + v]) });
    });
  }));
  return saida;
}

export const matrizDensidade = ({ C, ocupacao, n }) => {
  const cheios = ocupacao.flatMap((o, k) => (o ? [[o, k * n]] : []));
  return (i, j) => cheios.reduce((s, [o, k]) => s + o * C[k + i] * C[k + j], 0);
};

// Índices (t, u, v) até cada ordem e a receita para calcular R de cada um:
// R(t, u, v) = distância no eixo · R(anterior) + (n − 1) · R(o de antes).
const LISTAS = Array.from({ length: 7 }, (_, ordem) => {
  const lista = [];
  for (let s = 0; s <= ordem; s++) for (let t = s; t >= 0; t--) for (let u = s - t; u >= 0; u--) lista.push([t, u, s - t - u]);
  return lista;
});
const onde = (lista, alvo) => lista.findIndex(x => x.every((v, e) => v === alvo[e]));
const RECEITAS = LISTAS.map((lista, ordem) => ({
  passos: lista.map((x, i) => {
    if (!i) return null;
    const eixo = x.findIndex(Boolean);
    const menos = (k) => x.map((v, e) => (e === eixo ? v - k : v));
    return [eixo, onde(lista, menos(1)), x[eixo] > 1 ? onde(lista, menos(2)) : 0, x[eixo] - 1];
  }),
  ate: Array.from({ length: ordem + 1 }, (_, s) => lista.filter(([t, u, v]) => t + u + v <= s).length)
}));
const [R1, R2] = [new Float64Array(84), new Float64Array(84)];

/** Soma de H(t, u, v)·R(t, u, v) para a carga em um ponto; H na ordem de LISTAS e F = função de Boys de 0 a `ordem`. */
export function somaDeHermite(ordem, H, p, d, F) {
  const { passos, ate } = RECEITAS[ordem];
  let [R, N] = [R1, R2];
  for (let m = ordem; m >= 0; m--) { // R de ordem m sai do de ordem m + 1
    N[0] = (-2 * p) ** m * F[m];
    for (let i = 1; i < ate[ordem - m]; i++) { const s = passos[i]; N[i] = d[s[0]] * R[s[1]] + s[3] * R[s[2]]; }
    [R, N] = [N, R];
  }
  let soma = 0;
  for (let i = 0; i < H.length; i++) soma += H[i] * R[i];
  return soma;
}
