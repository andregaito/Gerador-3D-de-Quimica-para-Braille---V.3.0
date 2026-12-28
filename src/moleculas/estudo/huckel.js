import { elemento } from '../elementos';
import { dominios, vizinhos } from '../quimica';
import { distancia } from '../vetores';
import { decompor } from './algebra';
import { camadasDe } from './camadas';
import { ErroDeCalculo } from './erro';
import { esfericos, sobreposicoes } from './gaussianas';

// ============================================================================
// ORBITAIS DOS ELEMENTOS QUE O MOPAC NÃO TEM (metais, gases nobres, superpesados)
//
// Método de Hückel estendido (Hoffmann, 1963; fórmula ponderada de Ammeter,
// 1978), com as cargas acertadas até não mudarem mais. A base de cada átomo vem
// de atomos.js e cobre os 118 elementos. A geometria é a do desenho: o método
// não serve para relaxá-la. Um átomo sozinho usa a configuração eletrônica dele.
// ============================================================================

const BOHR = 0.529177; // Å
const COULOMB = 14.39964; // eV·Å
const K = 1.75;
const RIGIDEZ = 2; // com a dureza dobrada, as cargas e o potencial ficam perto dos do AM1 nas moléculas em que os dois servem
const LETRAS = 'spdf';
const cabem = (l) => 4 * l + 2;

const blocoP = (z) => { const { valencia, periodo } = elemento(z); return periodo > 1 && valencia >= 3; };
/** Nas moléculas, a camada interna só entra onde está perto da valência: metais dos blocos s, d e f. */
const naMolecula = (z) => { const c = camadasDe(z); return blocoP(z) ? c.slice(1) : c; };

const SEM_ELETRONS = 'Sem elétrons não há orbitais para mostrar. Confira as cargas.';

const montarBase = (atomos, camadas) => atomos.flatMap((a, i) => camadas(a.z).flatMap(c => esfericos(c.l).map(polinomio => (
  { atomIndex: i, centro: a.p.map(x => x / BOHR), camada: c, energia: c.energia, polinomio }))));

/** Átomo ou íon sozinho: enche as camadas pela configuração do estado fundamental e pela regra de Hund. */
function atomoSozinho(atomo) {
  const { z, q } = atomo;
  let camadas = camadasDe(z);
  const valencia = z <= 2 ? camadas : camadas.slice(1);
  // No bloco p, a camada interna só aparece quando a de valência ficou sem elétrons (Al³⁺).
  if (blocoP(z) && valencia.reduce((s, c) => s + c.eletrons, 0) > q) camadas = valencia;
  const tem = camadas.map(c => c.eletrons);
  for (let k = 0; k < q; k++) { // saem primeiro os de maior n e, no mesmo n, os de maior l
    const de = camadas.map((c, i) => i).filter(i => tem[i]).sort((i, j) => camadas[j].n - camadas[i].n || camadas[j].l - camadas[i].l)[0];
    if (de === undefined) throw new ErroDeCalculo(SEM_ELETRONS);
    tem[de]--;
  }
  for (let k = 0; k < -q; k++) { // entram na camada aberta e, sem nenhuma, na vazia de menor energia
    const vagas = camadas.map((c, i) => i).filter(i => tem[i] < cabem(camadas[i].l));
    const para = vagas.sort((i, j) => (tem[j] > 0) - (tem[i] > 0) || camadas[i].energia - camadas[j].energia)[0];
    if (para === undefined) throw new ErroDeCalculo('Este átomo não tem lugar para tantos elétrons. Confira as cargas.');
    tem[para]++;
  }
  if (!tem.some(Boolean)) throw new ErroDeCalculo(SEM_ELETRONS);
  const funcoes = montarBase([atomo], () => camadas);
  const { dureza } = valencia.findLast(c => c.eletrons); // o íon segura todos os elétrons com mais (ou menos) força
  const linhas = camadas.flatMap((c, i) => Array.from({ length: 2 * c.l + 1 }, (_, m) => ({
    nome: c.nome, energia: c.energia - dureza * q, eletrons: Math.floor(tem[i] / (2 * c.l + 1)) + (m < tem[i] % (2 * c.l + 1) ? 1 : 0)
  })));
  // Dentro da camada, os orbitais cheios vêm antes dos que têm um elétron só.
  const ordem = linhas.map((_, i) => i).sort((i, j) => linhas[i].energia - linhas[j].energia || linhas[j].eletrons - linhas[i].eletrons || i - j);
  const n = linhas.length;
  const C = new Float64Array(n * n);
  ordem.forEach((f, k) => { C[k * n + f] = 1; });
  return { funcoes, C, energias: ordem.map(i => linhas[i].energia), nomes: ordem.map(i => linhas[i].nome), ocupacao: ordem.map(i => linhas[i].eletrons), cargas: [q], nucleo: [tem.reduce((s, x) => s + x, 0) + q] };
}

// Energia para juntar dois elétrons no mesmo orbital (eV). Nos metais, orbitais
// com energias mais próximas do que isso recebem um elétron cada (alto spin).
const MESMA_ENERGIA = 0.05;
const EMPARELHAR = { 3: 2.6, 4: 0.7, 5: 0.7, 6: 0.7, f: 3 };
const CAMPO_FRACO = 8; // metal 3d só com O ou halogênios em volta: alto spin, como na série espectroquímica
const LIGANTES_FRACOS = new Set([8, 9, 17, 35, 53]);

/**
 * Ocupação dos orbitais: dois a dois de baixo para cima e, depois, a regra de Hund: primeiro entre os de
 * mesma energia e então entre os `doMetal` (limite de cada orbital d ou f, ou 0), até `semPar` elétrons sozinhos.
 */
function ocupar(energias, eletrons, doMetal, maximo) {
  const o = energias.map((_, k) => Math.max(0, Math.min(2, eletrons - 2 * k)));
  const separar = (serve, limite, pode) => {
    for (;;) {
      const cheio = o.findLastIndex((x, k) => x === 2 && serve(k)); const vazio = o.findIndex((x, k) => x === 0 && serve(k));
      if (cheio < 0 || vazio < 0 || !pode() || energias[vazio] - energias[cheio] >= limite(cheio, vazio)) return;
      o[cheio] = 1; o[vazio] = 1;
    }
  };
  separar(k => !doMetal[k], () => MESMA_ENERGIA, () => true);
  separar(k => doMetal[k] > 0, (a, b) => Math.min(doMetal[a], doMetal[b]), () => o.filter(x => x === 1).length + 2 <= maximo);
  return o;
}
/** Ocupação suave, só para as cargas não oscilarem durante o acerto. */
function suavizar(energias, eletrons, largura) {
  let [a, b] = [energias[0] - 20, energias[energias.length - 1] + 20];
  const f = (mu) => energias.map(e => 2 / (1 + Math.exp(Math.max(-50, Math.min(50, (e - mu) / largura)))));
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m).reduce((s, x) => s + x, 0) < eletrons) a = m; else b = m; }
  return f((a + b) / 2);
}

const LARGURAS = [0.15, 0.6, 2]; // eV: a ocupação só fica mais suave quando a conta não fecha
/** Repete a conta até as cargas que entram serem as que saem (mistura de Anderson com as últimas voltas); null se não chegar lá. */
function acertar(conta, inicio) {
  let q = inicio; const voltas = [];
  for (let volta = 0; volta < 150; volta++) {
    const r = conta(q);
    const erro = r.q.map((x, i) => x - q[i]);
    if (Math.max(...erro.map(Math.abs)) < 1e-4) return r;
    voltas.push({ q, erro });
    if (voltas.length > 7) voltas.shift();
    // Combina as voltas anteriores para deixar o menor erro possível (mínimos quadrados).
    const dif = voltas.slice(0, -1).map(v => ({ q: v.q.map((x, i) => x - q[i]), erro: v.erro.map((x, i) => x - erro[i]) }));
    const interno = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    const A = dif.map((a, i) => [...dif.map((b, j) => interno(a.erro, b.erro) * (i === j ? 1 + 1e-6 : 1)), -interno(a.erro, erro)]);
    const pesos = resolverSistema(A);
    q = q.map((x, i) => x + 0.15 * erro[i] + pesos.reduce((s, w, k) => s + w * (dif[k].q[i] + 0.15 * dif[k].erro[i]), 0));
  }
  return null;
}
/** Sistema linear por eliminação de Gauss; cada linha termina com o termo independente. */
function resolverSistema(A) {
  const n = A.length;
  for (let c = 0; c < n; c++) {
    let maior = c;
    for (let l = c + 1; l < n; l++) if (Math.abs(A[l][c]) > Math.abs(A[maior][c])) maior = l;
    [A[c], A[maior]] = [A[maior], A[c]];
    for (let l = 0; l < n; l++) if (l !== c) { const f = A[l][c] / (A[c][c] || 1e-300); for (let k = c; k <= n; k++) A[l][k] -= f * A[c][k]; }
  }
  return A.map((l, i) => l[n] / (l[i] || 1e-300));
}

/** Quantos elétrons d e f podem ficar sem par, pelo número de oxidação de cada metal (Fe³⁺: d⁵, até 5; Ti⁴⁺: d⁰, nenhum). */
function semPar(mol) {
  const viz = vizinhos(mol); const dom = dominios(mol, viz);
  return mol.atomos.reduce((s, { id, z, q }) => {
    if (elemento(z).valencia !== null) return s;
    const f = (z >= 57 && z <= 71) || (z >= 89 && z <= 103);
    const caroco = [86, 54, 36, 18].find(g => z > g);
    const ligacoes = viz.get(id).reduce((t, l) => t + (dom.get(l.id).cedidas ? 0 : l.o), 0);
    const n = Math.max(0, z - caroco - (caroco >= 54 && !f ? 14 : 0) - q - ligacoes);
    return s + Math.max(0, Math.min(n, (f ? 14 : 10) - n));
  }, 0);
}

function molecula(mol) {
  const { atomos } = mol;
  const funcoes = montarBase(atomos, naMolecula);
  const n = funcoes.length;
  const nucleo = atomos.map(a => naMolecula(a.z).reduce((s, c) => s + c.eletrons, 0));
  const eletrons = nucleo.reduce((s, x) => s + x, 0) - atomos.reduce((s, a) => s + a.q, 0);
  if (eletrons <= 0) throw new ErroDeCalculo(SEM_ELETRONS);
  if (eletrons > 2 * n) throw new ErroDeCalculo('Há elétrons demais para os orbitais desta molécula. Confira as cargas.');

  const S = sobreposicoes(funcoes);
  const H0 = S.map((s, k) => {
    const [i, j] = [Math.floor(k / n), k % n];
    const [a, b] = [funcoes[i].energia, funcoes[j].energia];
    if (i === j) return a;
    const d = ((a - b) / (a + b)) ** 2;
    return (K + d + d * d * (1 - K)) * s * (a + b) / 2;
  });
  // As cargas são contadas por camada: um elétron a mais na camada d pesa mais do que na s.
  const camadas = atomos.flatMap((a, i) => naMolecula(a.z).map(c => ({ ...c, atomo: i, p: a.p })));
  const camadaDa = camadas.flatMap((c, i) => Array(2 * c.l + 1).fill(i));
  const gama = camadas.map(a => camadas.map(b => COULOMB / Math.hypot(distancia(a.p, b.p), COULOMB * (1 / a.dureza + 1 / b.dureza) / (2 * RIGIDEZ))));

  // Ortogonalização de Löwdin: X = S^(-1/2).
  const deS = decompor(S, n);
  if (deS.valores[0] < 1e-5) throw new ErroDeCalculo('Há átomos muito perto um do outro. Use “Arrumar tudo” e tente de novo.');
  const X = new Float64Array(n * n);
  for (let k = 0; k < n; k++) {
    const f = 1 / Math.sqrt(deS.valores[k]);
    for (let i = 0; i < n; i++) { const c = deS.vetores[k * n + i] * f; for (let j = 0; j < n; j++) X[i * n + j] += c * deS.vetores[k * n + j]; }
  }
  const vezesX = (A) => { // A·X, linha a linha
    const R = new Float64Array(n * n);
    for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const a = A[i * n + k]; if (a) for (let j = 0; j < n; j++) R[i * n + j] += a * X[k * n + j]; }
    return R;
  };
  const transposta = (A) => { const R = new Float64Array(n * n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) R[j * n + i] = A[i * n + j]; return R; };

  const resolver = (q) => {
    const phi = gama.map(l => l.reduce((s, g, j) => s + g * q[j], 0));
    const H = H0.map((h, k) => h - S[k] * (phi[camadaDa[Math.floor(k / n)]] + phi[camadaDa[k % n]]) / 2);
    const { valores, vetores } = decompor(vezesX(transposta(vezesX(H))), n);
    return { energias: Array.from(valores), C: vezesX(vetores) }; // cada linha de C é um orbital
  };
  const SC = (C, k, i) => { let s = 0; for (let j = 0; j < n; j++) s += S[i * n + j] * C[k * n + j]; return s; };
  const cargasDe = (C, ocupacao) => {
    const q = camadas.map(c => c.eletrons);
    ocupacao.forEach((o, k) => { if (o > 1e-9) for (let i = 0; i < n; i++) q[camadaDa[i]] -= o * C[k * n + i] * SC(C, k, i); });
    return q;
  };

  const inicio = camadas.map(c => (c.eletrons ? atomos[c.atomo].q * c.eletrons / nucleo[c.atomo] : 0));
  const r = LARGURAS.reduce((pronto, largura) => pronto ?? acertar(q => { const s = resolver(q); return { ...s, q: cargasDe(s.C, suavizar(s.energias, eletrons, largura)) }; }, inicio), null);
  if (!r) throw new ErroDeCalculo('As cargas não se acertaram no cálculo desta molécula. Confira as ligações e as cargas, use “Arrumar tudo” e tente de novo.');

  // Limite de emparelhamento dos orbitais que são quase só d ou f dos metais.
  const viz = vizinhos(mol);
  const porElemento = new Map(atomos.map(a => [a.id, a.z]));
  const fraco = atomos.every(a => elemento(a.z).valencia !== null || (viz.get(a.id).length > 0 && viz.get(a.id).every(l => LIGANTES_FRACOS.has(porElemento.get(l.id)))));
  const doMetal = r.energias.map((_, k) => {
    const parte = { d: 0, f: 0 }; let periodo = 0;
    funcoes.forEach((f, i) => { if (f.camada.l > 1) { parte[LETRAS[f.camada.l]] += r.C[k * n + i] * SC(r.C, k, i); periodo = Math.max(periodo, f.camada.n); } });
    return parte.f > 0.5 ? EMPARELHAR.f : fraco && periodo === 3 && parte.d > 0.3 ? CAMPO_FRACO : parte.d > 0.5 ? EMPARELHAR[periodo] : 0;
  });
  const ocupacao = ocupar(r.energias, eletrons, doMetal, semPar(mol));
  return { funcoes, C: r.C, energias: r.energias, nomes: null, ocupacao, cargas: cargasDe(r.C, ocupacao).reduce((s, x, i) => { s[camadas[i].atomo] += x; return s; }, atomos.map(() => 0)), nucleo };
}

const MESMO_LUGAR = { ponto: p => p, direcao: v => v };

/** Orbitais, ocupação e cargas de qualquer molécula, no mesmo formato de `calcular`. O dipolo fica de fora: este método o exagera. */
export function calcularHuckel(mol) {
  const { funcoes, C, energias, nomes, ocupacao, cargas, nucleo } = mol.atomos.length === 1 ? atomoSozinho(mol.atomos[0]) : molecula(mol);
  const preparo = { funcoes, C, ocupacao, n: funcoes.length, nucleos: mol.atomos.map((a, i) => ({ p: a.p.map(x => x / BOHR), carga: nucleo[i] })), encaixe: MESMO_LUGAR };
  return { metodo: mol.atomos.length === 1 ? 'átomo' : 'Hückel', preparo, posicoes: mol.atomos.map(a => a.p), energias, nomes, ocupacao, cargas, dipolo: null, outraForma: false };
}
