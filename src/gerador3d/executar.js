import { transforms, measurements } from '@jscad/modeling';
import { malhaIndexada, montarPartes } from './partes';
import { pecaDosTriangulos } from './pecasMoveis';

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
 * Todas as peças devolvem também `partes`, a peça colorida em sólidos separados
 * (corpo e detalhes: textos, Braille, elétrons, escala). Ver partes.js.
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
    const { geometria, partes, texto, medidas } = geradorGiroscopioJSCAD(config);
    const { pecas, folga, espessura } = medidas;
    // Para o botão que gira os anéis: o eixo de cada peça é o dos pinos que a
    // prendem à peça de fora. O último anel, solto, gira no eixo cruzado.
    const eixos = pecas.map((p, k) => pecas[k + 1]?.eixo ?? (p.eixo === 'x' ? 'y' : 'x'));
    const giro = { eixos, raios: pecas.map(p => p.raioExterno), folga, altura: espessura / 2 };
    return { geometria, partes, info: { texto }, giro };
  },
  async regua({ config, recortes }) {
    const { geradorReguaJSCAD } = await import('../regua3d');
    const { geometria, partes } = geradorReguaJSCAD(config, recortes);
    return { geometria, partes, info: {} };
  }
};

// Peças que já saem prontas em malhas, deitadas e apoiadas em Z = 0, sem passar pelo JSCAD.
const GERADORES_DE_MALHA = {
  async molecula({ molecula, config }) {
    const { gerarMolecula } = await import('../molecula3d');
    return gerarMolecula(molecula, config);
  }
};

/** STL binário de uma malha indexada ({ vertices, indices }). */
export function stlBinario({ vertices, indices }) {
  const total = indices.length / 3;
  const saida = new DataView(new ArrayBuffer(84 + 50 * total)); // cabeçalho vazio de 80 bytes
  saida.setUint32(80, total, true);
  let pos = 84;
  const gravar = (n) => { saida.setFloat32(pos, n, true); pos += 4; };
  for (let i = 0; i < indices.length; i += 3) {
    const [a, b, c] = [indices[i] * 3, indices[i + 1] * 3, indices[i + 2] * 3];
    const [ux, uy, uz] = [vertices[b] - vertices[a], vertices[b + 1] - vertices[a + 1], vertices[b + 2] - vertices[a + 2]];
    const [vx, vy, vz] = [vertices[c] - vertices[a], vertices[c + 1] - vertices[a + 1], vertices[c + 2] - vertices[a + 2]];
    const normal = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const tamanho = Math.hypot(...normal) || 1;
    normal.forEach(n => gravar(n / tamanho));
    [a, b, c].forEach(v => { gravar(vertices[v]); gravar(vertices[v + 1]); gravar(vertices[v + 2]); });
    pos += 2; // atributo, sem uso
  }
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
  if (GERADORES_DE_MALHA[tipo]) {
    const { malha, partes, medidas } = await GERADORES_DE_MALHA[tipo](dados);
    const [x, y, z] = medidas.map(arredonda);
    return { stl: stlBinario(malha), partes, medidas: { x, y, z }, info: {} };
  }
  const gerador = GERADORES[tipo];
  if (!gerador) throw new Error(`Tipo de peça desconhecido: ${tipo}`);
  const { geometria, partes, info, giro } = await gerador(dados);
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
  const malha = malhaIndexada(impressao);
  if (giro) {
    giro.triangulos = pecaDosTriangulos(malha, giro);
    giro.triangulosDasPartes = pecaColorida.map(p => pecaDosTriangulos(p, giro));
  }
  return {
    // Pela malha indexada, que fecha as emendas: o fatiador recebe um sólido
    // fechado e não avisa que a peça precisa de conserto.
    stl: stlBinario(malha),
    // Peça colorida: [{ nome, detalhe, vertices, indices }].
    partes: pecaColorida,
    // Medidas da peça como ela vai para a mesa da impressora (mm).
    medidas: { x: arredonda(x1 - x0), y: arredonda(y1 - y0), z: arredonda(z1 - z0) },
    info,
    // Só no giroscópio: a que peça móvel pertence cada triângulo (ver pecasMoveis.js).
    ...(giro && { giro })
  };
}
