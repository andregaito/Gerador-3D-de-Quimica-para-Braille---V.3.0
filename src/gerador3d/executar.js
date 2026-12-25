import { transforms, measurements } from '@jscad/modeling';
import { serialize } from '@jscad/stl-serializer';
import { montarPartes } from './partes';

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
 *
 * Placas Braille e blocos iônicos devolvem também `partes`, a peça colorida em
 * sólidos separados (corpo, texto da frente e Braille). Ver partes.js.
 */

const GERADORES = {
  async braille({ celas, config3D, textoVerso }) {
    const { gerarPlacaBraille } = await import('../braille3d');
    const temVerso = !!textoVerso?.ativo && parseFloat(textoVerso.espessura) !== 0;
    const placa = gerarPlacaBraille(celas, config3D, temVerso ? textoVerso : null);
    // Sem texto no verso, a peça colorida ainda leva o texto na frente (e a
    // placa dela cresce, se preciso); a peça de uma cor não muda.
    const colorida = temVerso || !textoVerso
      ? placa
      : gerarPlacaBraille(celas, config3D, { ...textoVerso, ativo: true, espessura: -0.6, soFrente: true });
    return { geometria: placa?.geometria, partes: colorida?.partes, info: {} };
  },
  async ionico({ ionConfig, celasBraille }) {
    const { geradorBlocoIonicoJSCAD } = await import('../braille3d');
    const { geometria, partes, texto, verso } = geradorBlocoIonicoJSCAD({ ...ionConfig, cellsBraille: celasBraille });
    return { geometria, partes, info: { texto, verso } };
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
  return posicionarJuntas([geometria], emPe)[0];
}

/** Igual a posicaoDeImpressao, movendo várias geometrias como uma peça só. */
export function posicionarJuntas(geometrias, emPe = false) {
  const giradas = emPe ? geometrias.map(g => transforms.rotateX(Math.PI / 2, g)) : geometrias;
  const [[x0, y0, z0], [x1, y1]] = measurements.measureAggregateBoundingBox(giradas);
  return giradas.map(g => transforms.translate([-(x0 + x1) / 2, -(y0 + y1) / 2, -z0], g));
}

const arredonda = (n) => Math.round(n * 10) / 10;

export async function executarGeracao(tipo, dados) {
  const gerador = GERADORES[tipo];
  if (!gerador) throw new Error(`Tipo de peça desconhecido: ${tipo}`);
  const { geometria, partes, info } = await gerador(dados);
  if (!geometria) {
    const erro = new Error('Nada para gerar: confira o texto e as medidas.');
    erro.name = 'ErroModeloVazio';
    throw erro;
  }
  const emPe = PECAS_EM_PE.has(tipo);
  const impressao = posicaoDeImpressao(geometria, emPe);
  const [[x0, y0, z0], [x1, y1, z1]] = measurements.measureBoundingBox(impressao);
  let pecaColorida = null;
  if (partes) {
    const posicionadas = posicionarJuntas(partes.map(p => p.geometria), emPe);
    pecaColorida = montarPartes(partes.map((p, i) => ({ ...p, geometria: posicionadas[i] })));
  }
  return {
    stl: stlBinario(impressao),
    // Peça colorida: [{ nome, detalhe, vertices, indices }], ou null nas peças
    // sem versão colorida.
    partes: pecaColorida,
    // Medidas da peça como ela vai para a mesa da impressora (mm).
    medidas: { x: arredonda(x1 - x0), y: arredonda(y1 - y0), z: arredonda(z1 - z0) },
    info
  };
}
