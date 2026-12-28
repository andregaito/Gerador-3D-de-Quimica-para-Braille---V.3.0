import { elemento } from './elementos';
import { distancia, escalar, girar, norma, perpendicular, soma, sub, unitario, vetorial, vezes } from './vetores';

// ============================================================================
// SIMETRIA DA MOLÉCULA
// Procura eixos (Cn), eixos impróprios (Sn), planos (σ) e o centro de inversão
// (i) na geometria desenhada e dá o nome do grupo pontual. Uma operação vale
// quando leva cada átomo para cima de outro igual, com a folga abaixo.
// ============================================================================

const FOLGA = 0.12; // Å
const ORDEM_MAXIMA = 10;
const INFINITO = Infinity;

const refletir = (p, n) => sub(p, vezes(n, 2 * escalar(p, n)));

/** Maior desvio (Å) entre a molécula e a imagem dela; Infinity se algum átomo não encontra par. */
function desvio(atomos, operacao) {
  const usados = new Set();
  let pior = 0;
  for (const a of atomos) {
    const q = operacao(a.p);
    const par = atomos.find((b, i) => b.z === a.z && !usados.has(i) && Math.abs(b.p[0] - q[0]) < FOLGA && distancia(b.p, q) < FOLGA);
    if (!par) return Infinity;
    usados.add(atomos.indexOf(par));
    pior = Math.max(pior, distancia(par.p, q));
  }
  return pior;
}

/** Direções que podem ser eixos ou normais de planos, sem repetir. */
function candidatos(atomos) {
  const lista = [];
  // Todo eixo de simetria (e toda normal de plano) é também um eixo principal de
  // inércia. A conta é rápida e descarta quase todas as direções das moléculas grandes.
  const inercia = (v) => atomos.reduce((s, { p }) => soma(s, sub(vezes(v, escalar(p, p)), vezes(p, escalar(p, v)))), [0, 0, 0]);
  const tamanho = atomos.reduce((s, { p }) => s + norma(p), 0);
  const juntar = (bruto) => {
    if (norma(bruto) < 0.2) return;
    const v = unitario(bruto); const Iv = inercia(v);
    if (norma(sub(Iv, vezes(v, escalar(Iv, v)))) > tamanho * FOLGA * 2) return;
    if (!lista.some(d => Math.abs(escalar(d, v)) > 0.99999)) lista.push(v);
  };
  // Átomos que uma operação pode trocar entre si: mesmo elemento, mesma distância do centro.
  const grupos = [];
  atomos.forEach(a => {
    const d = norma(a.p);
    const g = grupos.find(x => x.z === a.z && Math.abs(x.d - d) < FOLGA);
    if (g) g.p.push(a.p); else grupos.push({ z: a.z, d, p: [a.p] });
  });
  grupos.forEach(({ p }) => {
    p.forEach((a, i) => {
      juntar(a);
      for (let j = i + 1; j < p.length; j++) { juntar(soma(a, p[j])); juntar(sub(a, p[j])); }
    });
    for (let j = 1; j < p.length; j++) for (let k = j + 1; k < p.length; k++) juntar(vetorial(sub(p[j], p[0]), sub(p[k], p[0])));
    // Grupos pequenos: o eixo pode passar pelo primeiro átomo, então todas as trincas contam.
    if (p.length <= 8) for (let i = 1; i < p.length; i++) for (let j = i + 1; j < p.length; j++) for (let k = j + 1; k < p.length; k++) juntar(vetorial(sub(p[j], p[i]), sub(p[k], p[i])));
  });
  const fora = atomos.filter(a => norma(a.p) > 0.2);
  fora.forEach(a => juntar(vetorial(fora[0].p, a.p))); // normal das moléculas planas
  return lista;
}

/** Guarda só as direções diferentes, ficando com a de menor desvio. */
function semRepetir(achados) {
  const unicos = [];
  achados.sort((a, b) => b.n - a.n || a.erro - b.erro).forEach(x => {
    if (!unicos.some(u => Math.abs(escalar(u.eixo, x.eixo)) > 0.985)) unicos.push(x);
  });
  return unicos;
}

const paralelo = (u, v) => Math.abs(escalar(u, v)) > 0.98;
const cruzado = (u, v) => Math.abs(escalar(u, v)) < 0.17;

/** Separa os planos que passam pelo eixo principal em dois tipos alternados (σv e σd). */
function alternar(planos, eixo, atomos) {
  const u = perpendicular(eixo); const w = vetorial(eixo, u);
  const angulo = (n) => { const t = Math.atan2(escalar(n, w), escalar(n, u)); return ((t % Math.PI) + Math.PI) % Math.PI; };
  const ordenados = [...planos].sort((a, b) => angulo(a.eixo) - angulo(b.eixo));
  const tipos = [0, 1].map(resto => ordenados.filter((_, i) => i % 2 === resto));
  const noPlano = (lista) => atomos.filter(a => Math.abs(escalar(a.p, lista[0].eixo)) < FOLGA).length;
  return noPlano(tipos[0]) >= noPlano(tipos[1]) ? tipos : tipos.reverse();
}

/**
 * { grupo, centro, raio, elementos: [{ id, tipo, nome, quantos, direcoes }] }
 * Nos nomes, tudo depois da primeira letra é índice: "C3", "σh", "D6h".
 * tipo: 'eixo', 'improprio', 'plano' ou 'centro'. `direcoes` traz os eixos (ou as
 * normais dos planos); nos elementos infinitos das moléculas lineares, só exemplos.
 */
export function analisarSimetria(mol) {
  const massas = mol.atomos.map(a => elemento(a.z).massa);
  const total = massas.reduce((s, m) => s + m, 0);
  const centro = mol.atomos.reduce((s, a, i) => soma(s, vezes(a.p, massas[i] / total)), [0, 0, 0]);
  const atomos = mol.atomos.map(a => ({ z: a.z, p: sub(a.p, centro) }));
  const raio = Math.max(...atomos.map(a => norma(a.p)));
  const elementos = [];
  const juntar = (id, tipo, nome, direcoes, quantos = direcoes.length) => { if (direcoes.length) elementos.push({ id, tipo, nome, quantos, direcoes }); };
  const resposta = (grupo) => ({ grupo, centro, raio, elementos });
  if (atomos.length === 1) return resposta('Kh');

  const inversao = desvio(atomos, p => vezes(p, -1)) < Infinity;
  const comprido = atomos.reduce((m, a) => (norma(a.p) > norma(m) ? a.p : m), [0, 0, 0]);
  if (atomos.every(a => norma(vetorial(a.p, unitario(comprido))) < FOLGA / 2)) {
    const eixo = unitario(comprido); const lado = perpendicular(eixo); const outro = vetorial(eixo, lado);
    juntar('C∞', 'eixo', 'C∞', [eixo]);
    if (inversao) juntar('C2', 'eixo', 'C2', [lado, outro], INFINITO);
    juntar('σv', 'plano', 'σv', [lado, outro], INFINITO);
    if (inversao) { juntar('σh', 'plano', 'σh', [eixo]); juntar('i', 'centro', 'i', [[0, 0, 0]]); }
    return resposta(inversao ? 'D∞h' : 'C∞v');
  }

  const direcoes = candidatos(atomos);
  const rodar = (eixo, n) => desvio(atomos, p => girar(p, [0, 0, 0], eixo, 360 / n));
  const eixos = semRepetir(direcoes.flatMap(eixo => {
    const ordens = [];
    for (let n = 2; n <= ORDEM_MAXIMA; n++) { const erro = rodar(eixo, n); if (erro < Infinity) ordens.push({ eixo, n, erro }); }
    return ordens;
  }));
  const planos = semRepetir(direcoes.flatMap(eixo => { const erro = desvio(atomos, p => refletir(p, eixo)); return erro < Infinity ? [{ eixo, n: 1, erro }] : []; }));
  const improprios = eixos.flatMap(({ eixo, n }) => {
    const serve = [2 * n, n].find(m => m > 2 && desvio(atomos, p => refletir(girar(p, [0, 0, 0], eixo, 360 / m), eixo)) < Infinity);
    return serve ? [{ eixo, n: serve }] : [];
  });

  const deOrdem = (n) => eixos.filter(e => e.n === n);
  const ordens = [...new Set(eixos.map(e => e.n))].sort((a, b) => b - a);
  ordens.forEach(n => juntar(`C${n}`, 'eixo', `C${n}`, deOrdem(n).map(e => e.eixo)));
  [...new Set(improprios.map(e => e.n))].sort((a, b) => b - a).forEach(n => juntar(`S${n}`, 'improprio', `S${n}`, improprios.filter(e => e.n === n).map(e => e.eixo)));
  const juntarPlanos = (nome, lista) => juntar(nome, 'plano', nome, lista.map(p => p.eixo));
  const fim = (grupo) => { if (inversao) juntar('i', 'centro', 'i', [[0, 0, 0]]); return resposta(grupo); };

  // Grupos com vários eixos principais: tetraedro, octaedro e icosaedro.
  if (deOrdem(5).length >= 6) { juntarPlanos('σ', planos); return fim(planos.length ? 'Ih' : 'I'); }
  if (deOrdem(4).length === 3) {
    const h = planos.filter(p => deOrdem(4).some(e => paralelo(e.eixo, p.eixo)));
    juntarPlanos('σh', h); juntarPlanos('σd', planos.filter(p => !h.includes(p)));
    return fim(planos.length ? 'Oh' : 'O');
  }
  if (deOrdem(3).length === 4) {
    juntarPlanos(inversao ? 'σh' : 'σd', planos);
    return fim(!planos.length ? 'T' : inversao ? 'Th' : 'Td');
  }
  if (!eixos.length) { juntarPlanos('σ', planos); return fim(planos.length ? 'Cs' : inversao ? 'Ci' : 'C1'); }

  // Eixo principal: o de maior ordem e, no empate, o que também é impróprio (D2d).
  const n = ordens[0];
  const improprio = (e) => improprios.find(i => paralelo(i.eixo, e.eixo))?.n ?? 0;
  const principal = [...deOrdem(n)].sort((a, b) => improprio(b) - improprio(a) || a.erro - b.erro)[0];
  const h = planos.filter(p => paralelo(p.eixo, principal.eixo));
  const v = planos.filter(p => cruzado(p.eixo, principal.eixo));
  const diedral = eixos.filter(e => e !== principal && cruzado(e.eixo, principal.eixo)).length >= n;
  if (diedral) {
    if (h.length && n === 2) { juntarPlanos('σ', planos); return fim('D2h'); }
    juntarPlanos('σh', h);
    if (!h.length) { juntarPlanos('σd', v); return fim(v.length ? `D${n}d` : `D${n}`); }
    if (n % 2 === 0 && v.length > 1) { const [a, b] = alternar(v, principal.eixo, atomos); juntarPlanos('σv', a); juntarPlanos('σd', b); } else juntarPlanos('σv', v);
    return fim(`D${n}h`);
  }
  juntarPlanos('σh', h);
  if (h.length) return fim(`C${n}h`);
  if (v.length >= n) {
    if (n % 2 === 0 && n > 2) { const [a, b] = alternar(v, principal.eixo, atomos); juntarPlanos('σv', a); juntarPlanos('σd', b); } else juntarPlanos('σv', v);
    return fim(`C${n}v`);
  }
  return fim(improprio(principal) === 2 * n ? `S${2 * n}` : `C${n}`);
}
