import { transforms, measurements } from '@jscad/modeling';
import { serialize } from '@jscad/stl-serializer';

/**
 * Núcleo da geração 3D, igual para o Web Worker e para a tela principal
 * (usada só quando o navegador não tem Worker).
 *
 * Recebe o tipo de peça e os dados já prontos (celas Braille, medidas...),
 * monta a malha com o gerador certo e devolve um STL binário, na posição de
 * impressão (deitado, centralizado e apoiado em Z = 0). O visualizador e o
 * botão de download usam este mesmo arquivo: o que se baixa é sempre o que
 * aparece na tela (issue #3: o download entregava a peça antiga).
 */

const GERADORES = {
  async braille({ celas, config3D, textoVerso }) {
    const { gerarModeloJSCAD } = await import('../braille3d');
    return { geometria: gerarModeloJSCAD(celas, config3D, textoVerso), info: {} };
  },
  async ionico({ ionConfig, celasBraille }) {
    const { geradorBlocoIonicoJSCAD } = await import('../braille3d');
    const { geometria, texto, verso } = geradorBlocoIonicoJSCAD({ ...ionConfig, cellsBraille: celasBraille });
    return { geometria, info: { texto, verso } };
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

/**
 * Posição de impressão: todos os geradores já montam a peça deitada, com o
 * relevo (pontos Braille, textos, recortes) para cima. Aqui ela só é
 * centralizada em X/Y e apoiada em Z = 0.
 *
 * Até a versão 3.8 o download girava a peça 90° no eixo X (código antigo, do
 * Three.js), e o STL chegava ao fatiador em pé, ao contrário do que o próprio
 * comentário do código pedia ("deitada"). Em pé, o giroscópio print-in-place
 * não funciona e as placas ficam instáveis na mesa.
 */
export function posicaoDeImpressao(geometria) {
  const [[x0, y0, z0], [x1, y1]] = measurements.measureBoundingBox(geometria);
  return transforms.translate([-(x0 + x1) / 2, -(y0 + y1) / 2, -z0], geometria);
}

const arredonda = (n) => Math.round(n * 10) / 10;

export async function executarGeracao(tipo, dados) {
  const gerador = GERADORES[tipo];
  if (!gerador) throw new Error(`Tipo de peça desconhecido: ${tipo}`);
  const { geometria, info } = await gerador(dados);
  if (!geometria) {
    const erro = new Error('Nada para gerar: confira o texto e as medidas.');
    erro.name = 'ErroModeloVazio';
    throw erro;
  }
  const impressao = posicaoDeImpressao(geometria);
  const [[x0, y0, z0], [x1, y1, z1]] = measurements.measureBoundingBox(impressao);
  return {
    stl: stlBinario(impressao),
    // Medidas da peça como ela vai para a mesa da impressora (mm).
    medidas: { x: arredonda(x1 - x0), y: arredonda(y1 - y0), z: arredonda(z1 - z0) },
    info
  };
}
