import { transforms, measurements } from '@jscad/modeling';
import { serialize } from '@jscad/stl-serializer';
import { classificarTriangulos } from './cores';

/**
 * Núcleo da geração 3D, igual para o Web Worker e para a tela principal
 * (usada só quando o navegador não tem Worker).
 *
 * Recebe o tipo de peça e os dados já prontos (celas Braille, medidas...),
 * monta a malha com o gerador certo e devolve um STL binário, na posição de
 * impressão (centralizado e apoiado em Z = 0): placas Braille e blocos iônicos
 * em pé; giroscópios e réguas deitados. O visualizador e o
 * botão de download usam este mesmo arquivo: o que se baixa é sempre o que
 * aparece na tela (issue #3: o download entregava a peça antiga).
 */

const GERADORES = {
  async braille({ celas, config3D, textoVerso }) {
    const { gerarPlacaBraille } = await import('../braille3d');
    const placa = gerarPlacaBraille(celas, config3D, textoVerso);
    return { geometria: placa?.geometria, detalhes: placa?.detalhes, info: {} };
  },
  async ionico({ ionConfig, celasBraille }) {
    const { geradorBlocoIonicoJSCAD } = await import('../braille3d');
    const { geometria, detalhes, texto, verso } = geradorBlocoIonicoJSCAD({ ...ionConfig, cellsBraille: celasBraille });
    return { geometria, detalhes, info: { texto, verso } };
  },
  async giroscopio({ config }) {
    const { geradorGiroscopioJSCAD } = await import('../giroscopio3d');
    const { geometria, texto } = geradorGiroscopioJSCAD(config);
    return { geometria, info: { texto } };
  },
  async regua({ config, recortes }) {
    const { geradorReguaJSCAD } = await import('../regua3d');
    const { geometria } = geradorReguaJSCAD(config, recortes);
    return { geometria, info: {} };
  }
};

/** STL binário em um único ArrayBuffer (o serializador devolve partes). */
export function stlBinario(geometria) {
  const partes = serialize({ binary: true }, geometria);
  const total = partes.reduce((s, p) => s + p.byteLength, 0);
  const saida = new Uint8Array(total);
  let pos = 0;
  partes.forEach(p => { saida.set(new Uint8Array(p), pos); pos += p.byteLength; });
  return saida.buffer;
}

// Peças impressas em pé: na vertical, o arco dos pontos Braille é desenhado
// pelos eixos X e Y e sai liso ao toque; deitado, ele vira "degraus" de camada
// (ver a aba Instruções).
const PECAS_EM_PE = new Set(['braille', 'ionico']);

/**
 * Posição de impressão: todos os geradores montam a peça deitada, com o
 * relevo (pontos Braille, textos, recortes) para cima. Com `emPe`, ela é
 * girada 90° no eixo X: a altura da peça fica em Z e o Braille fica virado
 * para a frente da mesa (-Y), como aparece no visualizador. Nos dois casos a
 * peça é centralizada em X/Y e apoiada em Z = 0.
 *
 * O giroscópio (print-in-place) e a régua continuam deitados: em pé eles não
 * funcionam ou ficam instáveis na mesa.
 */
export function posicaoDeImpressao(geometria, emPe = false) {
  const girada = emPe ? transforms.rotateX(Math.PI / 2, geometria) : geometria;
  const [[x0, y0, z0], [x1, y1]] = measurements.measureBoundingBox(girada);
  return transforms.translate([-(x0 + x1) / 2, -(y0 + y1) / 2, -z0], girada);
}

const arredonda = (n) => Math.round(n * 10) / 10;

export async function executarGeracao(tipo, dados) {
  const gerador = GERADORES[tipo];
  if (!gerador) throw new Error(`Tipo de peça desconhecido: ${tipo}`);
  const { geometria, detalhes, info } = await gerador(dados);
  if (!geometria) {
    const erro = new Error('Nada para gerar: confira o texto e as medidas.');
    erro.name = 'ErroModeloVazio';
    throw erro;
  }
  const emPe = PECAS_EM_PE.has(tipo);
  const impressao = posicaoDeImpressao(geometria, emPe);
  const [[x0, y0, z0], [x1, y1, z1]] = measurements.measureBoundingBox(impressao);
  const stl = stlBinario(impressao);
  let cores = null;
  if (detalhes) {
    // Desfaz a posição de impressão para comparar com as regiões do gerador.
    const [[gx0, gy0, gz0], [gx1, , gz1]] = measurements.measureBoundingBox(geometria);
    const cx = (gx0 + gx1) / 2; const cz = (gz0 + gz1) / 2;
    cores = classificarTriangulos(stl, detalhes, ([x, y, z]) => [x + cx, z + gy0, cz - y]);
  }
  return {
    stl,
    // Um byte por triângulo do STL: 0 = corpo da peça, 1 = Braille e letras.
    // null nas peças sem versão colorida.
    cores,
    // Medidas da peça como ela vai para a mesa da impressora (mm).
    medidas: { x: arredonda(x1 - x0), y: arredonda(y1 - y0), z: arredonda(z1 - z0) },
    info
  };
}
