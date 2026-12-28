import { vizinhos } from '../quimica';
import { GRAU, diedro, distancia, escalar, perpendicular, sub, unitario, vetorial } from '../vetores';
import { decompor } from './algebra';
import { ATOMOS } from './atomos';

// Vibrações das moléculas que o MOPAC não calcula: molas nas ligações, nos ângulos
// e nas torções, com as constantes da UFF (Rappé e outros, 1992) e o equilíbrio na
// geometria do desenho. São estimativas, e a página avisa.

const UFF = 664.12; // kcal·Å/mol
const PARA_CM = 108.59; // raiz de (kcal/mol)/(Å²·u) em cm⁻¹
const TORCAO = 2; const FORA_DO_PLANO = 40; // kcal/mol/rad²
const PASSO = 1e-4;

const versor = (a, b) => unitario(sub(b, a));
const prender = (x) => Math.max(-1, Math.min(1, x));

/** Molas: [{ atomos: [índices], medida(posições dos átomos), k }]. */
export function molas(mol) {
  const viz = vizinhos(mol);
  const indice = new Map(mol.atomos.map((a, i) => [a.id, i]));
  const p = mol.atomos.map(a => a.p);
  const Z = mol.atomos.map(a => ATOMOS[a.z - 1][0]);
  const torcao = (atomos, k) => {
    const inicio = diedro(...atomos.map(x => p[x]));
    // A diferença é tirada do valor do desenho, para não saltar de 180° para −180°.
    return { atomos, k, medida: (q) => { const d = (diedro(...q) - inicio) * GRAU; return Math.atan2(Math.sin(d), Math.cos(d)); } };
  };
  const lista = mol.ligacoes.map(({ a, b }) => {
    const atomos = [indice.get(a), indice.get(b)]; const [i, j] = atomos;
    return { atomos, medida: ([x, y]) => distancia(x, y), k: UFF * Z[i] * Z[j] / distancia(p[i], p[j]) ** 3 };
  });
  const ligados = mol.atomos.map(a => viz.get(a.id).map(l => indice.get(l.id)));
  const emLinha = (i, c, k) => Math.abs(escalar(versor(p[c], p[i]), versor(p[c], p[k]))) > 0.985;
  ligados.forEach((v, c) => {
    v.forEach((i, x) => v.slice(x + 1).forEach(k => {
      const [rij, rjk, rik] = [distancia(p[c], p[i]), distancia(p[c], p[k]), distancia(p[i], p[k])];
      const cos = prender(escalar(versor(p[c], p[i]), versor(p[c], p[k])));
      const forca = UFF * Z[i] * Z[k] / rik ** 5 * (3 * rij * rjk * (1 - cos * cos) - rik * rik * cos);
      const atomos = [i, c, k];
      if (!emLinha(i, c, k)) lista.push({ atomos, k: Math.max(forca, 5), medida: ([a, b, d]) => Math.acos(prender(escalar(versor(b, a), versor(b, d)))) });
      else { // em linha, o ângulo dobra para dois lados
        const u = perpendicular(versor(p[c], p[i])); const w = vetorial(u, versor(p[c], p[i]));
        [u, w].forEach(lado => lista.push({ atomos, k: Math.max(forca, 5), medida: ([a, b, d]) => escalar(lado, versor(b, a)) + escalar(lado, versor(b, d)) }));
      }
    }));
    if (v.length === 2 && emLinha(v[0], c, v[1])) { // giro de uma ponta em relação à outra
      const lados = v.map(i => ligados[i].find(x => x !== c));
      if (lados.every(x => x !== undefined) && !emLinha(lados[0], v[0], c) && !emLinha(lados[1], v[1], c)) lista.push(torcao([lados[0], v[0], v[1], lados[1]], 0.3));
    }
    if (v.length !== 3) return;
    const volume = ([o, a, b, d]) => escalar(versor(o, a), vetorial(versor(o, b), versor(o, d)));
    if (Math.abs(volume([c, ...v].map(i => p[i]))) < 0.1) lista.push({ atomos: [c, ...v], medida: volume, k: FORA_DO_PLANO });
  });
  mol.ligacoes.forEach(({ a, b, o }) => {
    const [j, k] = [indice.get(a), indice.get(b)];
    const pares = ligados[j].flatMap(i => ligados[k].map(l => [i, l])).filter(([i, l]) => i !== k && l !== j && i !== l && !emLinha(i, j, k) && !emLinha(j, k, l));
    pares.forEach(([i, l]) => lista.push(torcao([i, j, k, l], TORCAO * (o === 1 ? 1 : 15) / pares.length)));
  });
  return lista;
}

/** Os 3N modos do campo de força: [{ frequencia, movimento }], com as translações e rotações junto. */
export function modosDoCampo(mol, massas) {
  const n = mol.atomos.length * 3;
  const H = new Float64Array(n * n);
  molas(mol).forEach(({ atomos, medida, k }) => {
    const p = atomos.map(i => mol.atomos[i].p);
    const derivada = atomos.flatMap((_, x) => [0, 1, 2].map(e => {
      const mover = (s) => p.map((q, y) => (y === x ? q.map((v, f) => (f === e ? v + s : v)) : q));
      return (medida(mover(PASSO)) - medida(mover(-PASSO))) / (2 * PASSO) / Math.sqrt(massas[atomos[x]]);
    }));
    const lugar = atomos.flatMap(i => [0, 1, 2].map(e => i * 3 + e));
    lugar.forEach((i, x) => lugar.forEach((j, y) => { H[i * n + j] += k * derivada[x] * derivada[y]; }));
  });
  const { valores, vetores } = decompor(H, n);
  return Array.from(valores, (v, k) => ({
    frequencia: PARA_CM * Math.sqrt(Math.max(0, v)),
    movimento: massas.map((m, i) => [0, 1, 2].map(e => vetores[k * n + i * 3 + e] / Math.sqrt(m)))
  }));
}
