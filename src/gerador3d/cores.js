/**
 * Versão colorida da peça: a mesma malha do STL, com uma cor para o corpo e
 * outra para os detalhes (pontos Braille e letras, em relevo ou gravadas).
 *
 * O arquivo colorido é um OBJ único, com a cor escrita em cada vértice
 * ("v x y z r g b"). O OrcaSlicer e o Bambu Studio leem essas cores ao abrir o
 * arquivo e perguntam qual filamento usar em cada uma; não é preciso um .mtl
 * à parte (o STL não guarda cor).
 */

const FOLGA = 0.002; // mm: arredondamento dos números de 32 bits do STL
const CABECALHO_STL = 84;
const BYTES_TRIANGULO = 50;

/** Percorre os triângulos de um STL binário: fn(indice, [v0, v1, v2]). */
function paraCadaTriangulo(stl, fn) {
  const dados = new DataView(stl);
  const total = dados.getUint32(80, true);
  for (let t = 0; t < total; t++) {
    const inicio = CABECALHO_STL + t * BYTES_TRIANGULO + 12; // pula a normal
    const vertices = [0, 1, 2].map(v => [0, 1, 2].map(e => dados.getFloat32(inicio + v * 12 + e * 4, true)));
    fn(t, vertices);
  }
  return total;
}

/**
 * Marca cada triângulo do STL: 0 = corpo, 1 = detalhe (segunda cor).
 * `detalhes`: { acimaDe, abaixoDe, gravados: [{ x0, x1, y0, y1, z0, z1 }] } nas
 * coordenadas do gerador (peça deitada); `paraGerador` converte um ponto do STL.
 */
export function classificarTriangulos(stl, detalhes, paraGerador = (p) => p) {
  const cores = new Uint8Array(new DataView(stl).getUint32(80, true));
  const { acimaDe, abaixoDe, gravados } = detalhes;
  paraCadaTriangulo(stl, (t, vertices) => {
    const v = vertices.map(paraGerador);
    const zs = v.map(p => p[2]);
    const zMin = Math.min(...zs); const zMax = Math.max(...zs);
    // Relevo: qualquer face que passe da superfície da frente ou do verso.
    if (zMax > acimaDe + FOLGA || zMin < abaixoDe - FOLGA) { cores[t] = 1; return; }
    // Gravação: paredes e fundo das letras. As faces da própria placa ficam de
    // fora porque são planas na altura da superfície, não dentro dela.
    const dentro = gravados.some(g => {
      const naCaixa = v.every(([x, y, z]) => x >= g.x0 - FOLGA && x <= g.x1 + FOLGA && y >= g.y0 - FOLGA && y <= g.y1 + FOLGA
        && z >= g.z0 - FOLGA && z <= g.z1 + FOLGA);
      if (!naCaixa) return false;
      const superficie = g.z0 <= abaixoDe + FOLGA ? g.z0 : g.z1;
      return zs.some(z => Math.abs(z - superficie) > FOLGA);
    });
    if (dentro) cores[t] = 1;
  });
  return cores;
}

/** "#rrggbb" -> [r, g, b] de 0 a 1. */
export const hexParaRgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Cor das letras e do Braille que contrasta com a cor da peça. */
export function corDosDetalhes(corPeca) {
  if (corPeca === '#511576') return '#a0f658'; // roxo e verde-limão: a dupla da identidade do site
  const [r, g, b] = hexParaRgb(corPeca).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminancia > 0.25 ? '#1e293b' : '#ffffff';
}

/**
 * OBJ com cor por vértice. Vértices iguais da mesma cor são compartilhados; na
 * divisa entre as cores cada lado tem o seu, para a troca de cor ser exata.
 */
export function objColorido(stl, cores, corPeca, corDetalhes) {
  const rgb = [corPeca, corDetalhes].map(c => hexParaRgb(c).map(n => n.toFixed(4)).join(' '));
  const indices = new Map();
  const linhasV = []; const linhasF = [];
  paraCadaTriangulo(stl, (t, vertices) => {
    const cor = cores[t];
    const ids = vertices.map(v => {
      const posicao = v.map(n => String(+n.toFixed(5))).join(' ');
      const chave = `${posicao}|${cor}`;
      let id = indices.get(chave);
      if (!id) {
        id = indices.size + 1;
        indices.set(chave, id);
        linhasV.push(`v ${posicao} ${rgb[cor]}`);
      }
      return id;
    });
    // Descarta triângulos sem área (dois cantos no mesmo ponto).
    if (new Set(ids).size === 3) linhasF.push(`f ${ids.join(' ')}`);
  });
  return ['# Quimica ao Alcance das Maos - peca colorida (cor por vertice, medidas em mm, Z para cima)', ...linhasV, ...linhasF, ''].join('\n');
}
