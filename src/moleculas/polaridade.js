import { elemento } from './elementos';
import { vizinhos } from './quimica';

// Eletronegatividade de Pauling dos elementos que o cálculo de potencial aceita.
const PAULING = {
  H: 2.20, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Mg: 1.31, Al: 1.61, Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16,
  Zn: 1.65, Ga: 1.81, Ge: 2.01, As: 2.18, Se: 2.55, Br: 2.96, Cd: 1.69, In: 1.78, Sn: 1.96, Sb: 2.05, Te: 2.10, I: 2.66, Hg: 2.00, Tl: 1.62, Pb: 2.33, Bi: 2.02
};
const LIGACAO_POLAR = 0.4; // diferença mínima: C–H (0,35) fica de fora, como nos livros

/**
 * Cargas parciais como nos livros: 1 (δ⁺), -1 (δ⁻) ou 0 para cada átomo.
 * Marca só quem está em uma ligação polar e tem, no cálculo, a carga do mesmo
 * sinal que a eletronegatividade indica.
 */
export function cargasParciais(mol, cargas) {
  const z = new Map(mol.atomos.map(a => [a.id, PAULING[elemento(a.z).simbolo]]));
  const viz = vizinhos(mol);
  return mol.atomos.map((a, i) => {
    const puxao = viz.get(a.id).reduce((s, l) => { const d = z.get(l.id) - z.get(a.id); return Math.abs(d) >= LIGACAO_POLAR ? s + d : s; }, 0);
    return Math.abs(cargas[i]) >= 0.05 && Math.sign(cargas[i]) === Math.sign(puxao) ? Math.sign(puxao) : 0;
  });
}
