import { elemento } from './elementos';
import { escalar, norma, sub, unitario } from './vetores';

// Lugar das bolinhas δ⁺ e δ⁻ em volta da superfície do potencial.

export const TAMANHO_ETIQUETA = 0.75; // Å de diâmetro
const ALTURA = 0.42; // Å do centro da bolinha até a superfície
const LIVRE = 0.36; // Å: mais perto que isto, a bolinha entra em outra parte da superfície
const PONTOS = 6000; // da superfície, no máximo
const POUCOS = 12; // pontos: com menos, o átomo está enterrado e não tem superfície dele
const VISTA = unitario([0.12, -0.72, 0.68]); // de onde a câmera olha ao abrir
const PESO = { corErrada: 4, cor: 0.4, vista: 0.7, fora: 0.8, meio: 0.6, aperto: 0.6 };
const COR_CERTA = 0.08; // quanto o ponto precisa passar da cor média da molécula, em parte da escala toda

/** O lado oposto ao das ligações, de tamanho 1; nulo quando o átomo está cercado de vizinhos. */
function ladoLivre(mol, a) {
  const fora = mol.ligacoes.flatMap(l => (l.a === a.id ? [l.b] : l.b === a.id ? [l.a] : []))
    .reduce((s, id) => sub(s, unitario(sub(mol.atomos.find(x => x.id === id).p, a.p))), [0, 0, 0]);
  return norma(fora) < 0.5 ? [0, 0, 0] : unitario(fora);
}

/**
 * Posição da bolinha de cada átomo com carga parcial (nulo nos outros), encostada por
 * fora na superfície `malha` ({ vertices, normais, valores }). Ela fica no pedaço da
 * superfície que pertence ao átomo, onde a cor combina com o sinal: o Cl do CHCl₃ tem
 * um polo positivo na ponta, e δ⁻ vai para a cintura vermelha dele. Entre esses lugares,
 * prefere o lado oposto ao das ligações, o que aparece ao abrir o estudo e o mais longe
 * dos pedaços vizinhos e das outras bolinhas.
 */
export function lugaresDasEtiquetas(mol, parciais, { vertices, normais, valores }) {
  if (!parciais.some(Boolean)) return mol.atomos.map(() => null);
  const raios = mol.atomos.map(a => elemento(a.z).vdw);
  const passo = Math.ceil(valores.length / PONTOS);
  const pontos = []; const donos = mol.atomos.map(() => []);
  for (let k = 0; k < valores.length; k += passo) {
    const [x, y, z] = [vertices[k * 3], vertices[k * 3 + 1], vertices[k * 3 + 2]];
    // Distância até a esfera de cada átomo: a menor diz de quem é o ponto.
    let [dono, perto, segundo] = [0, Infinity, Infinity];
    mol.atomos.forEach(({ p }, i) => {
      const d = Math.hypot(x - p[0], y - p[1], z - p[2]) - raios[i];
      if (d < perto) { segundo = perto; perto = d; dono = i; } else if (d < segundo) segundo = d;
    });
    const n = [normais[k * 3], normais[k * 3 + 1], normais[k * 3 + 2]];
    const ponto = { p: [x, y, z], n, valor: valores[k], meio: Math.min(1, segundo - perto) };
    pontos.push(ponto); donos[dono].push(ponto);
  }
  const emOrdem = pontos.map(q => q.valor).sort((a, b) => a - b);
  const medio = emOrdem[emOrdem.length >> 1]; const faixa = emOrdem.at(-1) - emOrdem[0] || 1;
  const entre = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  const postas = [];
  return mol.atomos.map((a, i) => {
    if (!parciais[i]) return null;
    let candidatos = donos[i];
    if (candidatos.length < POUCOS) { // enterrado: os pontos da superfície mais próximos dele
      const longe = pontos.map(q => ({ ...q, meio: 0, d: Math.hypot(q.p[0] - a.p[0], q.p[1] - a.p[1], q.p[2] - a.p[2]) }));
      const limite = longe.reduce((m, q) => Math.min(m, q.d), Infinity) + 0.35;
      candidatos = longe.filter(q => q.d <= limite);
    }
    const livre = ladoLivre(mol, a);
    const ordem = candidatos.map(q => {
      const cor = parciais[i] * (q.valor - medio) / faixa;
      const lugar = [0, 1, 2].map(e => q.p[e] + ALTURA * q.n[e]);
      const aperto = postas.reduce((t, o) => t + Math.max(0, 1 - (entre(lugar, o) - TAMANHO_ETIQUETA)), 0);
      return {
        lugar, custo: PESO.corErrada * Math.max(0, COR_CERTA - cor) - PESO.cor * cor - PESO.vista * escalar(q.n, VISTA) - PESO.fora * escalar(q.n, livre)
          - PESO.meio * q.meio + PESO.aperto * aperto
      };
    }).sort((u, v) => u.custo - v.custo);
    const cabe = ({ lugar }) => postas.every(q => entre(lugar, q) >= TAMANHO_ETIQUETA) && pontos.every(q => entre(lugar, q.p) >= LIVRE);
    const { lugar } = ordem.find(cabe) ?? ordem[0];
    postas.push(lugar);
    return lugar;
  });
}
