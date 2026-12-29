import { elemento } from './elementos';
import { aneisPequenos, comprimentoIdeal, dominios, hidrogeniosFaltando, vizinhos, MAX_ATOMOS } from './quimica';
import { GRAU, distancia, escalar, soma, sub, unitario, vetorial, vezes } from './vetores';

// ============================================================================
// GEOMETRIA DAS MOLÉCULAS ("Arrumar geometria")
//
// Procura as posições em que cada ligação tem o comprimento usual e cada átomo
// tem os ângulos da teoria VSEPR, com um campo de força simples feito para este
// site. Serve para montar modelos didáticos: não calcula energias reais, por
// isso a tela não mostra nenhum valor de energia.
// ============================================================================

// Lugares em volta de um átomo com 5, 6 ou 7 domínios. Os pares isolados ocupam
// primeiro os lugares da lista PARES_EM (ex.: equatoriais na bipirâmide).
const noPlano = (n) => Array.from({ length: n }, (_, i) => [Math.cos(2 * Math.PI * i / n), Math.sin(2 * Math.PI * i / n), 0]);
const POLOS = [[0, 0, 1], [0, 0, -1]];
const LUGARES = { 5: [...POLOS, ...noPlano(3)], 6: [...POLOS, ...noPlano(4)], 7: [...POLOS, ...noPlano(5)] };
const PARES_EM = { 5: [2, 3, 4], 6: [0, 1], 7: [0, 1] };

const semente = (n) => () => { // números "aleatórios" sempre iguais: a mesma molécula dá o mesmo resultado
  n = (n + 0x6d2b79f5) | 0;
  let t = Math.imul(n ^ (n >>> 15), 1 | n);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Ângulo ideal entre dois vizinhos quando o átomo tem até 4 domínios. */
function anguloSimples(a, d, vizinhosH) {
  const total = d.n + d.pares;
  if (total <= 2) return 180;
  if (total === 3) return d.pares ? 118 : 120;
  if (!d.pares) return 109.47;
  const soH = vizinhosH === d.n;
  if (elemento(a.z).periodo >= 3) return soH ? 93 : 101; // H2S, PH3, PCl3
  if (d.pares === 1) return soH ? 107 : 109.5;
  return soH ? 104.5 : 110;
}

/** Distribui os vizinhos pelos lugares da bipirâmide ou do octaedro do jeito mais parecido com o desenho atual. */
function escolherLugares(centro, posicoes, d) {
  const total = d.n + d.pares;
  const todos = LUGARES[total];
  if (!todos) return null;
  const livres = todos.map((_, i) => i).filter(i => !PARES_EM[total].slice(0, d.pares).includes(i));
  const direcoes = posicoes.map(p => unitario(sub(p, centro)));
  let melhor = null; let menor = Infinity;
  const tentar = (escolha, custo) => {
    if (custo >= menor) return;
    const k = escolha.length;
    if (k === d.n) { menor = custo; melhor = escolha; return; }
    livres.forEach(l => {
      if (escolha.includes(l)) return;
      let c = custo;
      escolha.forEach((m, j) => { c += (escalar(direcoes[k], direcoes[j]) - escalar(todos[l], todos[m])) ** 2; });
      tentar([...escolha, l], c);
    });
  };
  tentar([], 0);
  return melhor.map(l => todos[l]);
}

/** Tamanho do menor anel (até 6) que passa por i-centro-k, ou 0. */
function anelPor(viz, i, centro, k) {
  let camada = [i]; const vistos = new Set([centro, i]);
  for (let passos = 1; passos <= 4; passos++) {
    camada = camada.flatMap(x => viz.get(x).map(v => v.id)).filter(x => !vistos.has(x) && vistos.add(x));
    if (camada.includes(k)) return passos + 2;
  }
  return 0;
}

/** Monta os termos do campo de força. Os átomos são tratados pelo índice na lista. */
export function montarTermos(mol, posicoes) {
  const viz = vizinhos(mol);
  const dom = dominios(mol, viz);
  const indice = new Map(mol.atomos.map((a, i) => [a.id, i]));
  const porId = new Map(mol.atomos.map(a => [a.id, a]));
  const N = mol.atomos.length;

  // Anéis aromáticos: seis átomos, cada um com uma dupla dentro de algum anel do mesmo tipo.
  const aneis = aneisPequenos(mol, viz);
  const emAnel = new Set(aneis.flatMap(r => r.flatMap((x, i) => { const y = r[(i + 1) % r.length]; return [`${x} ${y}`, `${y} ${x}`]; })));
  const aromaticas = new Set();
  aneis.filter(r => r.length === 6 && r.every(x => viz.get(x).some(l => l.o === 2 && emAnel.has(`${x} ${l.id}`))))
    .forEach(r => r.forEach((x, i) => { const y = r[(i + 1) % 6]; aromaticas.add(`${x} ${y}`).add(`${y} ${x}`); }));
  const triplaEm = (id) => porId.get(id).z === 6 && viz.get(id).some(l => l.o === 3);
  const planoEm = (id) => { const d = dom.get(id); return d.n + d.pares === 3; };

  const ehO = (id) => porId.get(id).z === 8;
  const nitro = (n, x) => porId.get(n).z === 7 && porId.get(n).q === 1 && ehO(x) && viz.get(x).length === 1 && viz.get(n).filter(l => ehO(l.id) && viz.get(l.id).length === 1).length === 2;
  const ozonio = (n, x) => ehO(n) && porId.get(n).q === 1 && ehO(x) && viz.get(n).length === 2;

  const comprimento = new Map();
  const distancias = []; // [i, j, d0, k]
  mol.ligacoes.forEach(({ a, b, o }) => {
    const [za, zb] = [porId.get(a).z, porId.get(b).z];
    let d0 = comprimentoIdeal(za, zb, o);
    if (aromaticas.has(`${a} ${b}`)) d0 = za === 6 && zb === 6 ? 1.395 : (comprimentoIdeal(za, zb, 1) + comprimentoIdeal(za, zb, 2)) / 2;
    else if (nitro(a, b) || nitro(b, a)) d0 = 1.24; // as duas ligações N–O do grupo nitro são iguais
    else if (ozonio(a, b) || ozonio(b, a)) d0 = 1.28; // iguais no ozônio
    else if (o === 1 && triplaEm(a) && triplaEm(b)) d0 = 1.37; // entre duas triplas (ciclocarbono, poli-inos)
    else if (o === 1 && planoEm(a) && planoEm(b) && za > 1 && zb > 1) d0 -= 0.06; // conjugação encurta a ligação simples
    comprimento.set(`${a} ${b}`, d0); comprimento.set(`${b} ${a}`, d0);
    distancias.push([indice.get(a), indice.get(b), d0, 700]);
  });

  const lineares = []; // [i, centro, k, parte]: o centro fica sobre a reta i-k
  const planos = []; // [centro, i, j, k]
  mol.atomos.forEach((a) => {
    const d = dom.get(a.id);
    if (d.n < 2) return;
    const v = viz.get(a.id).map(l => l.id);
    const c = indice.get(a.id);
    const lugares = d.n + d.pares >= 5 ? escolherLugares(posicoes[c], v.map(x => posicoes[indice.get(x)]), d) : null;
    if (d.n + d.pares > 7) return; // sem modelo: só a repulsão espalha os vizinhos
    const simples = anguloSimples(a, d, v.filter(x => porId.get(x).z === 1).length);
    for (let i = 0; i < v.length; i++) for (let k = i + 1; k < v.length; k++) {
      let graus = lugares ? Math.acos(Math.max(-1, Math.min(1, escalar(lugares[i], lugares[k])))) / GRAU : simples;
      const anel = lugares ? 0 : anelPor(viz, v[i], a.id, v[k]);
      if (anel === 3) graus = 60;
      else if (anel === 4) graus = 89;
      else if (anel === 5) graus = elemento(a.z).periodo >= 3 ? 94 : planoEm(a.id) || d.pares === 2 ? 107.5 : 105;
      const [r1, r2] = [comprimento.get(`${v[i]} ${a.id}`), comprimento.get(`${v[k]} ${a.id}`)];
      if (graus > 175) lineares.push([indice.get(v[i]), c, indice.get(v[k]), r1 / (r1 + r2)]);
      distancias.push([indice.get(v[i]), indice.get(v[k]), Math.sqrt(r1 * r1 + r2 * r2 - 2 * r1 * r2 * Math.cos(graus * GRAU)), anel && anel < 6 ? 200 : 140]);
    }
    if (d.n === 3 && d.pares === 0) planos.push([c, ...v.map(x => indice.get(x))]);
  });

  const torcoes = []; // [i, j, k, l, V, n, sinal]: V (1 + sinal cos nφ)
  const cisTrans = []; // para não trocar cis por trans ao procurar uma geometria melhor
  mol.ligacoes.forEach(({ a, b, o }) => {
    const [da, db] = [dom.get(a), dom.get(b)];
    const [sa, sb] = [da.n + da.pares, db.n + db.pares];
    const conjugado = (x, y) => planoEm(x) && viz.get(y).some(l => l.o > 1) === false && dom.get(y).pares > 0;
    let termo = null;
    if (o === 3 || sa < 3 || sb < 3) return;
    if (aromaticas.has(`${a} ${b}`) || o === 2) termo = [8, 2, -1];
    else if (sa === 3 && sb === 3) termo = [da.plano || db.plano ? 4 : 1.5, 2, -1];
    else if (da.pares === 2 && db.pares === 2 && o === 1) termo = [1.5, 2, 1]; // O–O e S–S: um lado cruzado com o outro, como na água oxigenada
    else if (sa === 4 && sb === 4) termo = [0.35, 3, 1];
    else if (conjugado(a, b) || conjugado(b, a)) termo = [1.5, 2, -1]; // fenol, ácidos, ésteres
    // Metila (ou outro carbono sp3) em um átomo plano: um dos H fica na direção da ligação dupla, como na propanona.
    [[a, b, sa, sb], [b, a, sb, sa]].filter(([, , x, y]) => x === 4 && y === 3).forEach(([sp3, plano]) => {
      const outros = viz.get(plano).filter(l => l.id !== sp3);
      const alvo = outros.find(l => l.o === 2) ?? outros[0];
      viz.get(sp3).forEach(x => { if (x.id !== plano && x.id !== alvo?.id && alvo) torcoes.push([...[x.id, sp3, plano, alvo.id].map(id => indice.get(id)), 0.35, 3, -1]); });
    });
    if (!termo) return;
    viz.get(a).forEach(x => viz.get(b).forEach(y => {
      if (x.id === b || y.id === a || x.id === y.id) return;
      const t = [x.id, a, b, y.id].map(id => indice.get(id));
      torcoes.push([...t, ...termo]);
      if (o === 2 && !emAnel.has(`${a} ${b}`)) cisTrans.push(t);
    }));
  });

  // Átomos a três ligações ou mais não podem se atravessar.
  const separacao = Array.from({ length: N }, () => new Uint8Array(N));
  mol.atomos.forEach((a, i) => viz.get(a.id).forEach(({ id: x }) => {
    separacao[i][indice.get(x)] = 1;
    viz.get(x).forEach(({ id: y }) => {
      const j = indice.get(y);
      if (!separacao[i][j]) separacao[i][j] = 2;
      viz.get(y).forEach(({ id: w }) => { const k = indice.get(w); if (!separacao[i][k]) separacao[i][k] = 3; });
    });
  }));
  const repulsoes = []; // [i, j, d mínima]
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const s = separacao[i][j];
    const muitos = s === 2 && [...viz.get(mol.atomos[i].id)].some(l => dom.get(l.id).n + dom.get(l.id).pares > 7 && viz.get(mol.atomos[j].id).some(m => m.id === l.id));
    if (s === 1 || (s === 2 && !muitos)) continue;
    const vdw = elemento(mol.atomos[i].z).vdw + elemento(mol.atomos[j].z).vdw;
    repulsoes.push([i, j, vdw * (s === 3 ? 0.8 : 0.95)]);
  }

  // Centros com quatro vizinhos (até um H): o lado de cada um é mantido.
  const quirais = mol.atomos.filter(a => viz.get(a.id).length === 4 && viz.get(a.id).filter(l => porId.get(l.id).z === 1).length <= 1)
    .map(a => viz.get(a.id).map(l => indice.get(l.id)));
  return { distancias, lineares, planos, torcoes, repulsoes, cisTrans, quirais };
}

/** Energia e gradiente (escrito em g). x = posições em sequência. Exportado para os testes. */
export function energia(t, x, g) {
  g.fill(0);
  let E = 0;
  const empurrar = (i, j, f, dx, dy, dz) => { // f = dE/dd dividido por d
    g[i] += f * dx; g[i + 1] += f * dy; g[i + 2] += f * dz;
    g[j] -= f * dx; g[j + 1] -= f * dy; g[j + 2] -= f * dz;
  };
  const par = (a, b, d0, k, soPerto) => {
    const i = a * 3; const j = b * 3;
    const dx = x[i] - x[j]; const dy = x[i + 1] - x[j + 1]; const dz = x[i + 2] - x[j + 2];
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
    if (soPerto && d >= d0) return;
    E += 0.5 * k * (d - d0) ** 2;
    empurrar(i, j, k * (d - d0) / d, dx, dy, dz);
  };
  t.distancias.forEach(([a, b, d0, k]) => par(a, b, d0, k, false));
  t.repulsoes.forEach(([a, b, d0]) => par(a, b, d0, 25, true));
  t.lineares.forEach(([a, c, b, parte]) => {
    for (let e = 0; e < 3; e++) {
      const erro = x[c * 3 + e] - (x[a * 3 + e] * (1 - parte) + x[b * 3 + e] * parte);
      E += 100 * erro * erro;
      g[c * 3 + e] += 200 * erro; g[a * 3 + e] -= 200 * erro * (1 - parte); g[b * 3 + e] -= 200 * erro * parte;
    }
  });
  const ponto = (i) => [x[i * 3], x[i * 3 + 1], x[i * 3 + 2]];
  const somarEm = (i, v, k) => { g[i * 3] += v[0] * k; g[i * 3 + 1] += v[1] * k; g[i * 3 + 2] += v[2] * k; };
  t.planos.forEach(([c, a, b, d]) => {
    const pc = ponto(c);
    const [u, v, w] = [sub(ponto(a), pc), sub(ponto(b), pc), sub(ponto(d), pc)];
    const [ga, gb, gd] = [vetorial(v, w), vetorial(w, u), vetorial(u, v)];
    const V = escalar(u, ga);
    E += 10 * V * V;
    somarEm(a, ga, 20 * V); somarEm(b, gb, 20 * V); somarEm(d, gd, 20 * V);
    somarEm(c, soma(ga, soma(gb, gd)), -20 * V);
  });
  t.torcoes.forEach(([i, j, k, l, V, n, sinal]) => {
    const [pi, pj, pk, pl] = [ponto(i), ponto(j), ponto(k), ponto(l)];
    const [b1, b2, b3] = [sub(pj, pi), sub(pk, pj), sub(pl, pk)];
    const [n1, n2] = [vetorial(b1, b2), vetorial(b2, b3)];
    const [q1, q2, m2] = [escalar(n1, n1), escalar(n2, n2), escalar(b2, b2)];
    if (q1 < 1e-3 || q2 < 1e-3 || m2 < 1e-3) return; // três átomos em linha: sem diedro
    const m = Math.sqrt(m2);
    const phi = Math.atan2(m * escalar(b1, n2), escalar(n1, n2));
    E += V * (1 + sinal * Math.cos(n * phi));
    const f = -V * sinal * n * Math.sin(n * phi);
    const di = vezes(n1, -m / q1); const dl = vezes(n2, m / q2);
    const s = escalar(b1, b2) / m2; const r = escalar(b3, b2) / m2;
    somarEm(i, di, f); somarEm(l, dl, f);
    somarEm(j, sub(vezes(dl, r), vezes(di, 1 + s)), f);
    somarEm(k, sub(vezes(di, s), vezes(dl, 1 + r)), f);
  });
  return E;
}

/** Minimiza a energia por L-BFGS. `fixos` = índices de átomos que não se mexem. */
function minimizar(t, inicio, fixos, passos = 600) {
  const n = inicio.length;
  let x = Float64Array.from(inicio);
  let g = new Float64Array(n);
  const calcular = (pos, grad) => { const e = energia(t, pos, grad); fixos.forEach(i => { grad[i * 3] = 0; grad[i * 3 + 1] = 0; grad[i * 3 + 2] = 0; }); return e; };
  const interno = (a, b) => { let s = 0; for (let i = 0; i < n; i++) s += a[i] * b[i]; return s; };
  let E = calcular(x, g);
  let memoria = [];
  for (let passo = 0; passo < passos; passo++) {
    if (Math.sqrt(interno(g, g) / n) < 1e-3) break;
    const dir = g.slice();
    const alfas = [];
    for (let m = memoria.length - 1; m >= 0; m--) {
      const { s, y, rho } = memoria[m];
      const alfa = rho * interno(s, dir); alfas[m] = alfa;
      for (let i = 0; i < n; i++) dir[i] -= alfa * y[i];
    }
    const ultimo = memoria[memoria.length - 1];
    const escala = ultimo ? 1 / (ultimo.rho * interno(ultimo.y, ultimo.y)) : 1e-3;
    for (let i = 0; i < n; i++) dir[i] *= escala;
    memoria.forEach(({ s, y, rho }, m) => { const beta = rho * interno(y, dir); for (let i = 0; i < n; i++) dir[i] += (alfas[m] - beta) * s[i]; });
    let descida = -interno(g, dir);
    if (descida >= 0) { memoria = []; dir.set(g.map(v => v * 1e-3)); descida = -interno(g, dir); }
    const maior = dir.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    let tamanho = Math.min(1, 0.3 / (maior || 1)); // nenhum átomo anda mais de 0,3 Å por passo
    let aceito = false;
    for (let tentativa = 0; tentativa < 20; tentativa++) {
      const novo = x.map((v, i) => v - tamanho * dir[i]);
      const gNovo = new Float64Array(n);
      const eNovo = calcular(novo, gNovo);
      if (eNovo <= E + 1e-4 * tamanho * descida) {
        const s = novo.map((v, i) => v - x[i]); const y = gNovo.map((v, i) => v - g[i]);
        const sy = interno(s, y);
        if (sy > 1e-10) memoria = [...memoria.slice(-7), { s, y, rho: 1 / sy }];
        x = novo; g = gNovo; E = eNovo; aceito = true;
        break;
      }
      tamanho /= 2;
    }
    if (!aceito) { if (!memoria.length) break; memoria = []; }
  }
  return { x, E };
}

const emSequencia = (mol) => mol.atomos.flatMap(a => a.p);
const comPosicoes = (mol, x) => ({ ...mol, atomos: mol.atomos.map((a, i) => ({ ...a, p: [x[i * 3], x[i * 3 + 1], x[i * 3 + 2]] })) });

/** Lados dos centros quirais e das duplas, para comparar duas geometrias da mesma molécula. */
function assinatura(t, x) {
  const p = (i) => [x[i * 3], x[i * 3 + 1], x[i * 3 + 2]];
  const volume = ([a, b, c, d]) => escalar(sub(p(b), p(a)), vetorial(sub(p(c), p(a)), sub(p(d), p(a))));
  const lado = ([i, j, k, l]) => escalar(vetorial(sub(p(j), p(i)), sub(p(k), p(j))), vetorial(sub(p(k), p(j)), sub(p(l), p(k))));
  return [...t.quirais.map(volume), ...t.cisTrans.map(lado)].map(Math.sign).join();
}

/**
 * Arruma a geometria da molécula inteira. A mesma entrada dá sempre a mesma saída.
 * `manterLados`: conserva cis/trans e os centros quirais do desenho.
 */
export function arrumarGeometria(mol, { tentativas = mol.atomos.length > 60 ? 3 : 7, manterLados = true } = {}) {
  if (mol.atomos.length < 2) return mol;
  const inicio = emSequencia(mol);
  const sortear = semente(7);
  let melhor = null; let referencia = null;
  for (let k = 0; k < tentativas; k++) {
    // A primeira tentativa parte do desenho (um tremor mínimo o tira do plano); as outras sacodem mais.
    const tremor = k === 0 ? 0.04 : 0.25 + 0.12 * k;
    const x0 = inicio.map(v => v + (sortear() - 0.5) * 2 * tremor);
    const termos = montarTermos(mol, mol.atomos.map((_, i) => x0.slice(i * 3, i * 3 + 3)));
    const r = minimizar(termos, x0, []);
    const lados = assinatura(termos, r.x);
    referencia ??= lados;
    if (!melhor || (r.E < melhor.E - 0.05 && (!manterLados || lados === referencia))) melhor = r;
  }
  return centralizar(comPosicoes(mol, melhor.x));
}

export function centralizar(mol) {
  if (!mol.atomos.length) return mol;
  const c = vezes(mol.atomos.reduce((s, a) => soma(s, a.p), [0, 0, 0]), 1 / mol.atomos.length);
  return { ...mol, atomos: mol.atomos.map(a => ({ ...a, p: sub(a.p, c) })) };
}

// Direções espalhadas por igual em uma esfera (espiral de Fibonacci).
const DIRECOES = Array.from({ length: 200 }, (_, i) => {
  const z = 1 - (2 * i + 1) / 200; const r = Math.sqrt(1 - z * z); const a = i * Math.PI * (3 - Math.sqrt(5));
  return [r * Math.cos(a), r * Math.sin(a), z];
});

/** Direção livre para um vizinho novo: longe dos vizinhos atuais, no ângulo usual e sem bater em outros átomos. */
export function direcaoLivre(mol, id, depoisDaLigacao = null, comprimento = 1.2) {
  const atomo = mol.atomos.find(a => a.id === id);
  const provisoria = depoisDaLigacao ?? mol;
  const d = dominios(provisoria).get(id);
  const ligados = vizinhos(mol).get(id).map(l => unitario(sub(mol.atomos.find(a => a.id === l.id).p, atomo.p)));
  if (!ligados.length) return [1, 0, 0];
  const total = d.n + d.pares;
  const alvo = Math.cos((total <= 2 ? 180 : total === 3 ? 120 : total === 4 ? 109.47 : 90) * GRAU);
  const outros = mol.atomos.filter(a => a.id !== id);
  let melhor = DIRECOES[0]; let menor = Infinity;
  DIRECOES.forEach(dir => {
    let custo = 0;
    ligados.forEach(l => { const c = escalar(dir, l); custo += 4 * (total >= 5 ? Math.max(0, c - alvo) : c - alvo) ** 2; });
    const ponta = soma(atomo.p, vezes(dir, comprimento));
    outros.forEach(o => { custo += 0.15 / Math.max(0.05, distancia(ponta, o.p) ** 2); });
    if (custo < menor) { menor = custo; melhor = dir; }
  });
  return melhor;
}

const proximoId = (mol) => mol.atomos.reduce((m, a) => Math.max(m, a.id), 0) + 1;

/** Completa a valência de cada átomo com hidrogênios, sem mexer nos átomos que já existem. */
export function adicionarHidrogenios(mol) {
  const viz = vizinhos(mol);
  const faltam = mol.atomos.map(a => [a, hidrogeniosFaltando(a, viz.get(a.id).reduce((s, l) => s + l.o, 0))]);
  const total = faltam.reduce((s, [, n]) => s + n, 0);
  if (!total) return mol;
  if (mol.atomos.length + total > MAX_ATOMOS) throw new Error(`A molécula passaria de ${MAX_ATOMOS} átomos com os hidrogênios.`);
  let nova = mol;
  const completa = { atomos: [...mol.atomos], ligacoes: [...mol.ligacoes] };
  let id = proximoId(mol);
  const novos = faltam.flatMap(([a, n]) => Array.from({ length: n }, () => ({ de: a, id: id++ })));
  novos.forEach(h => { completa.atomos.push({ id: h.id, z: 1, q: 0, p: h.de.p }); completa.ligacoes.push({ a: h.de.id, b: h.id, o: 1 }); });
  novos.forEach(h => {
    const c = comprimentoIdeal(h.de.z, 1, 1);
    const p = soma(h.de.p, vezes(direcaoLivre(nova, h.de.id, completa, c), c));
    nova = { atomos: [...nova.atomos, { id: h.id, z: 1, q: 0, p }], ligacoes: [...nova.ligacoes, { a: h.de.id, b: h.id, o: 1 }] };
  });
  const antigos = mol.atomos.map((_, i) => i);
  const x0 = emSequencia(nova);
  return comPosicoes(nova, minimizar(montarTermos(nova, nova.atomos.map(a => a.p)), x0, antigos, 200).x);
}

/** Dá posições iniciais a um grafo sem coordenadas (modelos prontos), um átomo de cada vez. */
export function posicionarGrafo(grafo) {
  const viz = vizinhos(grafo);
  let mol = { atomos: [], ligacoes: [] };
  const ordemDe = new Map(grafo.atomos.map(a => [a.id, a]));
  const postos = new Set();
  const fila = grafo.atomos.length ? [[grafo.atomos[0].id, null, 1]] : [];
  while (fila.length) {
    const [id, pai, o] = fila.shift();
    if (postos.has(id)) continue;
    postos.add(id);
    const a = ordemDe.get(id);
    const c = pai ? comprimentoIdeal(a.z, ordemDe.get(pai).z, o) : 0;
    const p = pai ? soma(mol.atomos.find(x => x.id === pai).p, vezes(direcaoLivre(mol, pai, grafo, c), c)) : [0, 0, 0];
    mol = { atomos: [...mol.atomos, { ...a, p }], ligacoes: pai ? [...mol.ligacoes, { a: pai, b: id, o }] : mol.ligacoes };
    viz.get(id).forEach(l => fila.push([l.id, id, l.o]));
  }
  return { ...grafo, atomos: grafo.atomos.map(a => mol.atomos.find(x => x.id === a.id)) };
}
