import { elemento } from './elementos';
import { distancia, escalar, norma, soma, sub, unitario, vezes } from './vetores';

// Lugar das bolinhas δ⁺ e δ⁻ em volta da superfície do potencial.

export const TAMANHO_ETIQUETA = 0.75; // Å de diâmetro
const FOLGA = 0.42; // Å do centro da bolinha até a superfície
const LARGURA = 0.45; // Å em volta da linha de saída que precisam estar livres
const PONTOS = 5000; // da superfície, no máximo: basta para achar a saída
const VISTA = unitario([0.12, -0.72, 0.68]); // de onde a câmera olha ao abrir
const DIRECOES = Array.from({ length: 96 }, (_, i) => { // espalhadas por igual na esfera
  const z = 1 - (2 * i + 1) / 96; const r = Math.sqrt(1 - z * z); const giro = i * Math.PI * (3 - Math.sqrt(5));
  return [r * Math.cos(giro), r * Math.sin(giro), z];
});

/** O lado oposto ao das ligações, de tamanho 1; nulo quando o átomo está cercado de vizinhos. */
function ladoLivre(mol, a) {
  const fora = mol.ligacoes.flatMap(l => (l.a === a.id ? [l.b] : l.b === a.id ? [l.a] : []))
    .reduce((s, id) => sub(s, unitario(sub(mol.atomos.find(x => x.id === id).p, a.p))), [0, 0, 0]);
  return norma(fora) < 0.5 ? null : unitario(fora);
}

/** Distância de `p` até o último ponto da superfície em uma faixa em volta da direção `d`. */
function saida(vertices, p, d) {
  const passo = Math.ceil(vertices.length / 3 / PONTOS) * 3;
  let longe = 0;
  for (let i = 0; i < vertices.length; i += passo) {
    const [x, y, z] = [vertices[i] - p[0], vertices[i + 1] - p[1], vertices[i + 2] - p[2]];
    const t = x * d[0] + y * d[1] + z * d[2];
    if (t > longe && x * x + y * y + z * z - t * t < LARGURA * LARGURA) longe = t;
  }
  return longe;
}

/**
 * Posição da bolinha de cada átomo com carga parcial (nulo nos outros): logo para
 * fora da superfície (`vertices`, em Å), sem ficar dentro dela nem sobre outra
 * bolinha. Prefere a saída curta, do lado oposto ao das ligações e virada para quem
 * abre o estudo, porque a superfície esconde as que ficam atrás dela.
 */
export function lugaresDasEtiquetas(mol, parciais, vertices) {
  const postas = [];
  return mol.atomos.map((a, i) => {
    if (!parciais[i]) return null;
    let melhor = null; const livre = ladoLivre(mol, a);
    DIRECOES.forEach(d => {
      const t = (saida(vertices, a.p, d) || elemento(a.z).vdw) + FOLGA;
      const p = soma(a.p, vezes(d, t));
      const perto = postas.reduce((m, q) => Math.min(m, distancia(p, q)), Infinity);
      const custo = t - (livre ? 0.7 * escalar(d, VISTA) + escalar(d, livre) : 1.8 * escalar(d, VISTA)) + (perto < TAMANHO_ETIQUETA ? 3 : 0);
      if (!melhor || custo < melhor.custo) melhor = { p, custo };
    });
    postas.push(melhor.p);
    return melhor.p;
  });
}
