import { vizinhos } from './quimica';

// Eletronegatividade de Pauling por número atômico. He, Ne, Ar e Rn não têm valor; do 104 em diante, vale o do elemento de cima na tabela.
const PAULING = {
  1: 2.20, 3: 0.98, 4: 1.57, 5: 2.04, 6: 2.55, 7: 3.04, 8: 3.44, 9: 3.98, 11: 0.93, 12: 1.31, 13: 1.61, 14: 1.90, 15: 2.19, 16: 2.58, 17: 3.16,
  19: 0.82, 20: 1.00, 21: 1.36, 22: 1.54, 23: 1.63, 24: 1.66, 25: 1.55, 26: 1.83, 27: 1.88, 28: 1.91, 29: 1.90, 30: 1.65, 31: 1.81, 32: 2.01, 33: 2.18, 34: 2.55, 35: 2.96, 36: 3.00,
  37: 0.82, 38: 0.95, 39: 1.22, 40: 1.33, 41: 1.6, 42: 2.16, 43: 1.9, 44: 2.2, 45: 2.28, 46: 2.20, 47: 1.93, 48: 1.69, 49: 1.78, 50: 1.96, 51: 2.05, 52: 2.1, 53: 2.66, 54: 2.60,
  55: 0.79, 56: 0.89, 57: 1.10, 58: 1.12, 59: 1.13, 60: 1.14, 61: 1.13, 62: 1.17, 63: 1.2, 64: 1.20, 65: 1.2, 66: 1.22, 67: 1.23, 68: 1.24, 69: 1.25, 70: 1.1, 71: 1.27,
  72: 1.3, 73: 1.5, 74: 2.36, 75: 1.9, 76: 2.2, 77: 2.20, 78: 2.28, 79: 2.54, 80: 2.00, 81: 1.62, 82: 2.33, 83: 2.02, 84: 2.0, 85: 2.2,
  87: 0.7, 88: 0.9, 89: 1.1, 90: 1.3, 91: 1.5, 92: 1.38, 93: 1.36, 94: 1.28, 95: 1.3, 96: 1.3, 97: 1.3, 98: 1.3, 99: 1.3, 100: 1.3, 101: 1.3, 102: 1.3, 103: 1.3
};
const eletronegatividade = (z) => PAULING[z > 103 ? z - 32 : z];
const LIGACAO_POLAR = 0.4; // diferença mínima nos livros
const POUCO_POLAR = 0.2; // daqui até 0,4 (Cl–O, S–H, P=S...), a ligação conta se o cálculo também a vê polarizada
const SEPARACAO = 0.1; // cargas calculadas que confirmam uma ligação dessas
const FOLGA = 1e-9; // em ponto flutuante, 3,44 − 3,04 (N–O) dá um pouco menos que 0,4

/**
 * Cargas parciais como nos livros: 1 (δ⁺), -1 (δ⁻) ou 0 para cada átomo.
 * Quem decide é a eletronegatividade. A carga do cálculo só desempata: nas ligações
 * pouco polares, quando as ligações do átomo quase se anulam, ou quando a carga formal
 * dele (o C do CN⁻) aponta para o outro lado. Sozinha ela não serve: o AM1 dá carga
 * quase nula ao Cl do clorofórmio e ao N do HCN, e soma no carbono os elétrons vindos
 * das ligações C–H, que ficam sempre de fora.
 */
export function cargasParciais(mol, cargas) {
  const indice = new Map(mol.atomos.map((a, i) => [a.id, i]));
  const en = mol.atomos.map(a => eletronegatividade(a.z));
  const viz = vizinhos(mol);
  /** Quanto o vizinho `j` puxa os elétrons do átomo `i`: zero na ligação apolar. */
  const puxar = (i, j) => {
    const d = en[j] - en[i];
    if (Math.abs(d) >= LIGACAO_POLAR - FOLGA) return d;
    const comHidrogenio = [mol.atomos[i].z, mol.atomos[j].z].sort((a, b) => a - b).join() === '1,6';
    return Math.abs(d) >= POUCO_POLAR && !comHidrogenio && (cargas[i] - cargas[j]) * Math.sign(d) >= SEPARACAO ? d : 0;
  };
  return mol.atomos.map((a, i) => {
    const ligados = viz.get(a.id).map(l => indice.get(l.id));
    const puxoes = ligados.map(j => puxar(i, j)).filter(Boolean);
    // Só átomos iguais em volta: há polos quando existe carga formal (ozônio, azida).
    if (!puxoes.length) return ligados.some(j => mol.atomos[j].z === a.z && (a.q || mol.atomos[j].q)) && Math.abs(cargas[i]) >= SEPARACAO ? Math.sign(cargas[i]) : 0;
    const puxao = puxoes.reduce((s, d) => s + d, 0); const sinal = Math.sign(puxao);
    const deAcordo = puxoes.every(d => Math.sign(d) === sinal);
    if ((deAcordo || Math.abs(puxao) >= LIGACAO_POLAR - FOLGA) && a.q * sinal >= 0) return sinal;
    return cargas[i] * sinal >= 0.05 ? sinal : 0;
  });
}
