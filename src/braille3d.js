import { primitives, transforms, booleans, extrusions, geometries } from '@jscad/modeling';
import { gerarTextoRelevo } from './textoRelevo3d';
import {
  BRAILLE_IONICO, PADROES_BLOCO_IONICO, calcularMedidasBlocoIonico,
  PAREDE_MINIMA_VERSO, medidasBraille, quebrarBrailleIonico, normalizarFormulaIonica, posicionarConteudoIonico
} from './blocoIonicoLayout';
import { MEDIDAS_BRAILLE_NORMA, LIMITE_MESA_MM } from './brailleMedidas';
import { cabeNoRetangulo, extrudarLacos, montarPlaca, moverLacos } from './gerador3d/montagem';
import { PROFUNDIDADE_ENCAIXE, SOBRA_CORTE, profundidadeEncaixe } from './gerador3d/segundaCor';

const { cuboid, roundedCuboid } = primitives;
const { translate, mirrorY, scale } = transforms;
const { union, subtract, intersect } = booleans;
const { extrudeRotate } = extrusions;
const { geom2, geom3 } = geometries;

// Medidas da norma e limite da mesa ficam em brailleMedidas.js (sem JSCAD).
export { MEDIDAS_BRAILLE_NORMA, LIMITE_MESA_MM };

// Precisão da calota do ponto Braille: 24 lados e 6 degraus do topo à base
// (lado de ~0,26 mm num ponto de 2 mm, abaixo do que um bico de 0,4 mm reproduz).
const SEGMENTOS_PONTO = 24;
const DEGRAUS_PONTO = 6;
// A calota entra um pouco na placa para a união ficar sólida (sem faces coincidentes).
const AFUNDAMENTO_PONTO = 0.1;

/** Leva um texto extrudado (centrado em Z = 0) para a faixa de Z entre zMin e zMax. */
const textoNaFaixa = (texto, espessuraAtual, x, y, zMin, zMax) => translate(
  [x, y, (zMin + zMax) / 2],
  scale([1, 1, (zMax - zMin) / Math.abs(espessuraAtual)], texto)
);

/** Perfil [raio, altura] da calota, do topo (raio 0) à base. */
function perfilCalota(diametro, altura) {
  const raio = calcularRaioEsfera(diametro, altura);
  const zCentro = altura - raio;
  const anguloBase = Math.asin(Math.min(diametro / 2 / raio, 1));
  const perfil = [[0, altura]];
  for (let i = 1; i <= DEGRAUS_PONTO; i++) {
    const a = (anguloBase * i) / DEGRAUS_PONTO;
    perfil.push([raio * Math.sin(a), zCentro + raio * Math.cos(a)]);
  }
  return perfil;
}

const calotasEmCache = new Map();

/**
 * Ponto Braille como calota esférica (só a parte que fica acima da placa),
 * com a base no plano Z = 0 e o topo em Z = altura. Até a versão 3.8 cada
 * ponto era uma esfera inteira: a metade de baixo ficava escondida dentro da
 * placa, mas entrava no cálculo da união e deixava a geração ~3x mais lenta.
 * `pino` ({ raio, profundidade }): na peça colorida, a bolinha continua para
 * dentro do corpo como um pino.
 */
export function calotaBraille(diametro, altura, pino = null) {
  const chave = `${diametro}|${altura}|${pino?.raio}|${pino?.profundidade}`;
  if (calotasEmCache.has(chave)) return calotasEmCache.get(chave);
  const raioBase = diametro / 2;
  const perfil = perfilCalota(diametro, altura);
  const raioPino = Math.min(pino?.raio ?? raioBase, raioBase);
  const fundo = -Math.max(pino?.profundidade ?? 0, AFUNDAMENTO_PONTO);
  if (raioPino < raioBase) perfil.push([raioBase, -AFUNDAMENTO_PONTO / 2], [raioPino, -AFUNDAMENTO_PONTO / 2]);
  perfil.push([raioPino, fundo], [0, fundo]);
  const forma = geom2.fromPoints(perfil.reverse());
  const calota = extrudeRotate({ segments: SEGMENTOS_PONTO }, forma);
  calotasEmCache.set(chave, calota);
  return calota;
}

/**
 * Junta os pontos Braille numa geometria só. Quando os pontos não se tocam
 * (sempre, nas medidas da norma), basta somar os polígonos, sem cálculo de
 * união: é isso que deixa a geração de um parágrafo cair de ~31 s para ~2 s.
 * Se alguém aproximar os pontos a ponto de se sobreporem, usa a união normal.
 */
export function juntarPontosBraille(centros, zSuperficie, diametro, altura, sobrepoem = false, pino = null) {
  if (!centros.length) return null;
  const calota = calotaBraille(diametro, altura, pino);
  const pontos = centros.map(([x, y]) => translate([x, y, zSuperficie], calota));
  if (sobrepoem) return union(...pontos);
  return geom3.create(pontos.flatMap(p => geom3.toPolygons(p)));
}

/** Quebra um texto comum em linhas de até `max` caracteres, sempre entre palavras. */
export function quebrarTextoPorPalavras(texto, max) {
  return String(texto).split('\n').map(paragrafo => {
    const linhas = [];
    let linha = '';
    paragrafo.split(/\s+/).filter(Boolean).forEach(palavra => {
      if (linha && (linha.length + 1 + palavra.length) > max) { linhas.push(linha); linha = palavra; }
      else linha = linha ? `${linha} ${palavra}` : palavra;
    });
    linhas.push(linha);
    return linhas.join('\n');
  }).join('\n');
}

function calcularRaioEsfera(diametroBase, alturaCalota) {
  const raioBase = diametroBase / 2.0;
  return (Math.pow(raioBase, 2) + Math.pow(alturaCalota, 2)) / (2 * alturaCalota);
}

// ============================================================================
// GERADOR ORIGINAL BRAILLE (MANTIDO)
// ============================================================================
/**
 * Contorno da placa para a montagem direta (ver gerador3d/montagem.js):
 * { contorno, lateral, espessura, plano }. `plano` ([x0, y0, x1, y1]) é a parte
 * reta das faces; com bordas arredondadas ela é menor que a placa, e `lateral`
 * traz as faces curvas em volta.
 */
function baseDaPlaca(placa, [comprimento, largura, espessura], arredondada) {
  if (!arredondada) {
    return { contorno: [[0, 0], [comprimento, 0], [comprimento, largura], [0, largura]], espessura, plano: [0, 0, comprimento, largura] };
  }
  const naAltura = (z) => ({ vertices }) => vertices.every(v => Math.abs(v[2] - z) < 1e-6);
  const faces = geom3.toPolygons(placa);
  const contorno = faces.find(naAltura(espessura)).vertices.map(([x, y]) => [x, y]);
  const xs = contorno.map(p => p[0]); const ys = contorno.map(p => p[1]);
  return {
    contorno,
    lateral: faces.filter(f => !naAltura(espessura)(f) && !naAltura(0)(f)).map(f => f.vertices),
    espessura,
    plano: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
  };
}

/** Só a geometria da placa (sem as informações de cor). */
export const gerarModeloJSCAD = (...args) => gerarPlacaBraille(...args)?.geometria ?? null;

/**
 * Placa Braille completa, ou null se não houver celas:
 * - geometria: a peça de uma cor (STL).
 * - partes: a peça colorida, em sólidos separados: corpo (com o texto do verso,
 *   na cor da peça), bolinhas e texto da frente (na segunda cor).
 * `textoVerso.soFrente`: usa o texto só na frente da peça colorida, sem verso.
 */
export function gerarPlacaBraille(cells, config = {}, textoVerso = null) {
  if (!cells || cells.length === 0) return null;

  const N = MEDIDAS_BRAILLE_NORMA;
  const ALTURA_PONTO = config.alturaPonto !== undefined ? parseFloat(config.alturaPonto) : N.alturaPonto;
  const DIAMETRO_PONTO = config.diametroPonto !== undefined ? parseFloat(config.diametroPonto) : N.diametroPonto;
  const ESPESSURA_PLACA = config.espessuraPlaca !== undefined ? parseFloat(config.espessuraPlaca) : 5.0;
  const DIST_PONTOS_X = config.distPontos !== undefined ? parseFloat(config.distPontos) : N.distPontos;
  const DIST_PONTOS_Y = DIST_PONTOS_X;
  const DIST_CELAS = config.distCelas !== undefined ? parseFloat(config.distCelas) : N.distCelas;
  const DIST_LINHAS = config.distLinhas !== undefined ? parseFloat(config.distLinhas) : N.distLinhas;
  const MARGEM = config.margem !== undefined ? parseFloat(config.margem) : 2.0;
  const RAIO_BORDA = config.borda !== undefined ? parseFloat(config.borda) : 0.0;

  const COORDS_PONTO = {
    1: [0, 2 * DIST_PONTOS_Y], 2: [0, DIST_PONTOS_Y], 3: [0, 0],
    4: [DIST_PONTOS_X, 2 * DIST_PONTOS_Y], 5: [DIST_PONTOS_X, DIST_PONTOS_Y], 6: [DIST_PONTOS_X, 0]
  };

  // Sem placa, os pontos ficam apoiados em Z = 0.
  const zSuperficie = ESPESSURA_PLACA > 0 ? ESPESSURA_PLACA : 0;

  let maxCols = 0; let currentCol = 0; let numLines = 1;
  cells.forEach(cell => {
    if (cell.isNewline) { numLines++; currentCol = 0; }
    else { currentCol++; if (currentCol > maxCols) maxCols = currentCol; }
  });

  const textoW = maxCols > 0 ? ((maxCols - 1) * DIST_CELAS) + DIST_PONTOS_X : 0;
  const textoH = ((numLines - 1) * DIST_LINHAS) + (2 * DIST_PONTOS_Y);
  let comprimentoPlaca = textoW + (2 * MARGEM);
  let larguraPlaca = textoH + (2 * MARGEM);

  // ==========================================================================
  // TEXTO EM RELEVO NO VERSO (opcional): grava o texto/fórmula original em
  // letras comuns (usando a fonte do sistema escolhida) no lado de trás da
  // placa, tornando a peça legível também para pessoas videntes.
  // Só é possível gravar/relevar algo se existir uma placa (ESPESSURA_PLACA > 0).
  // O texto sai sempre no tamanho pedido (altura da letra maiúscula, em mm):
  // se ele não couber, a placa cresce e o Braille fica centralizado nela.
  // ==========================================================================
  let textoGerado = null;
  let espessuraTexto = 0;
  const margemTexto = Math.min(MARGEM, 2.0);
  if (textoVerso && textoVerso.ativo && textoVerso.texto && textoVerso.texto.trim() && ESPESSURA_PLACA > 0) {
    const espessuraBruta = parseFloat(textoVerso.espessura ?? 1.0);

    // Limita a profundidade de gravação (relevo negativo) para sempre sobrar
    // ao menos ~0.6mm de placa sólida, protegendo os pontos Braille da frente.
    const profundidadeMaxima = Math.max(ESPESSURA_PLACA - 0.6, 0.2);
    espessuraTexto = espessuraBruta < 0 ? -Math.min(Math.abs(espessuraBruta), profundidadeMaxima) : espessuraBruta;

    if (espessuraTexto !== 0) {
      const gerarVerso = (texto) => gerarTextoRelevo({
        texto,
        fonte: textoVerso.fonte,
        alturaTextoMM: parseFloat(textoVerso.tamanho ?? 6),
        espessura: espessuraTexto
      });
      textoGerado = gerarVerso(textoVerso.texto);
      // Com a quebra automática de linhas, o texto do verso também quebra
      // entre palavras para caber na largura do Braille (senão uma frase
      // longa esticaria a placa para muito além dos 25 cm da mesa).
      if (textoVerso.quebrarLinhas && textoGerado) {
        const larguraAlvo = Math.max(comprimentoPlaca - 2 * margemTexto, 20);
        let tentativa = textoGerado;
        let maxCaracteres = null;
        for (let i = 0; i < 4 && tentativa.largura > larguraAlvo + 0.01; i++) {
          const maiorLinha = Math.max(...textoVerso.texto.split('\n').map(l => l.length), 1);
          const porCaractere = tentativa.largura / (maxCaracteres ?? maiorLinha);
          maxCaracteres = Math.max(Math.floor(larguraAlvo / porCaractere) - i, 4);
          tentativa = gerarVerso(quebrarTextoPorPalavras(textoVerso.texto, maxCaracteres));
          if (!tentativa) break;
          textoGerado = tentativa;
        }
      }
      if (textoGerado) {
        comprimentoPlaca = Math.max(comprimentoPlaca, textoGerado.largura + (2 * margemTexto));
        larguraPlaca = Math.max(larguraPlaca, textoGerado.altura + (2 * margemTexto));
      }
    }
  }

  // Desloca o Braille para o centro quando a placa cresceu por causa do texto.
  const deslocBrailleX = (comprimentoPlaca - (textoW + 2 * MARGEM)) / 2;
  const deslocBrailleY = (larguraPlaca - (textoH + 2 * MARGEM)) / 2;

  let placa = null;
  if (ESPESSURA_PLACA > 0) {
    if (RAIO_BORDA > 0) {
      const maxRadius = Math.min(comprimentoPlaca / 2, larguraPlaca / 2, ESPESSURA_PLACA / 2) - 0.01;
      const safeRadius = Math.min(RAIO_BORDA, maxRadius);
      placa = roundedCuboid({ size: [comprimentoPlaca, larguraPlaca, ESPESSURA_PLACA], roundRadius: safeRadius, segments: 32 });
    } else {
      placa = cuboid({ size: [comprimentoPlaca, larguraPlaca, ESPESSURA_PLACA] });
    }
    placa = translate([comprimentoPlaca / 2, larguraPlaca / 2, ESPESSURA_PLACA / 2], placa);
  }

  const centros = [];
  let currentXIndex = 0; let currentYIndex = 0;
  cells.forEach((cell) => {
    if (cell.isNewline) { currentYIndex++; currentXIndex = 0; return; }
    const xOffsetCela = deslocBrailleX + MARGEM + (currentXIndex * DIST_CELAS);
    const yOffsetCela = deslocBrailleY + MARGEM + ((numLines - 1 - currentYIndex) * DIST_LINHAS);
    (cell.dots || []).forEach(numeroDoPonto => {
      const [px, py] = COORDS_PONTO[numeroDoPonto];
      centros.push([xOffsetCela + px, yOffsetCela + py]);
    });
    currentXIndex++;
  });

  // Os pontos se tocam? (só acontece se alguém mudar as distâncias nas opções avançadas)
  const folgaMinima = Math.min(DIST_PONTOS_X, DIST_CELAS - DIST_PONTOS_X, DIST_LINHAS - 2 * DIST_PONTOS_Y);
  const sobrepoem = folgaMinima < DIAMETRO_PONTO + 0.05;
  // Onde o texto entra: o verso é gravado (dentro da placa) ou em relevo (fora),
  // e a segunda cor da peça colorida entra na placa pela frente.
  const temVerso = !!textoGerado && !textoVerso.soFrente;
  const zVerso = -espessuraTexto;
  const profundidade = profundidadeEncaixe(ESPESSURA_PLACA - (temVerso ? Math.max(zVerso, 0) : 0));
  const zFrente = ESPESSURA_PLACA - profundidade;
  // O texto é centralizado nas duas faces. No verso ele é espelhado na vertical
  // (mantendo a esquerda/direita): o bloco é lido virando-o 180° no eixo X, e
  // essa rotação inverte o eixo Y. Sem isso, apareceria de cabeça para baixo.
  const xTexto = textoGerado ? (comprimentoPlaca - textoGerado.largura) / 2 : 0;
  const yTexto = textoGerado ? (larguraPlaca - textoGerado.altura) / 2 : 0;

  let geometria = null; // peça de uma cor
  let corpo = null;     // corpo da peça colorida: a placa sem as bolinhas e com o encaixe do texto
  let textoFrente = null;
  if (placa) {
    const base = baseDaPlaca(placa, [comprimentoPlaca, larguraPlaca, ESPESSURA_PLACA], RAIO_BORDA > 0);
    const lacosVerso = temVerso && textoGerado.lacos ? moverLacos(textoGerado.lacos, xTexto, yTexto + textoGerado.altura, true) : null;
    const lacosFrente = textoGerado?.lacos ? moverLacos(textoGerado.lacos, xTexto, yTexto) : null;
    const cabe = (lacos) => !!lacos && cabeNoRetangulo(lacos, base.plano);
    const versoDireto = !temVerso || cabe(lacosVerso);
    const verso = temVerso ? { lacos: lacosVerso, z: zVerso } : null;

    // Bolinhas fora da parte plana da placa (bordas bem arredondadas) ou que se
    // tocam ficam como sólidos à parte, um pouco enterrados na placa.
    const raioPonto = DIAMETRO_PONTO / 2;
    const [px0, py0, px1, py1] = base.plano;
    const naFace = ([x, y]) => !sobrepoem && ALTURA_PONTO <= raioPonto
      && Math.min(x - px0, px1 - x, y - py0, py1 - y) > raioPonto + 0.01;
    const bolinhas = { centros: centros.filter(naFace), perfil: perfilCalota(DIAMETRO_PONTO, ALTURA_PONTO).reverse(), lados: SEGMENTOS_PONTO };
    const soltas = juntarPontosBraille(centros.filter(c => !naFace(c)), zSuperficie, DIAMETRO_PONTO, ALTURA_PONTO, sobrepoem);
    if (versoDireto) geometria = montarPlaca({ ...base, verso, bolinhas });
    if (geometria && soltas) geometria = geom3.create([...geom3.toPolygons(geometria), ...geom3.toPolygons(soltas)]);

    // Sem montagem direta (texto sobre a borda arredondada), a peça sai pelos
    // cortes 3D do JSCAD: o mesmo resultado, só que mais demorado.
    const comVerso = (solido) => {
      if (!temVerso) return solido;
      const texto = translate([xTexto, yTexto + textoGerado.altura, zVerso / 2], mirrorY(textoGerado.geometria));
      return espessuraTexto > 0 ? union(solido, texto) : subtract(solido, texto);
    };
    if (!geometria) {
      const pontos = juntarPontosBraille(centros, zSuperficie, DIAMETRO_PONTO, ALTURA_PONTO, sobrepoem);
      geometria = comVerso(pontos ? union(placa, pontos) : placa);
    }

    // Peça colorida: o mesmo texto do verso, agora na frente.
    if (textoGerado && cabe(lacosFrente)) {
      textoFrente = extrudarLacos(lacosFrente, zFrente, ESPESSURA_PLACA);
      if (textoFrente && versoDireto) corpo = montarPlaca({ ...base, frente: { lacos: lacosFrente, z: zFrente }, verso });
    } else if (!textoGerado) corpo = placa;
    if (!corpo) {
      const naFaixa = (topo) => textoNaFaixa(textoGerado.geometria, espessuraTexto, xTexto, yTexto, zFrente, topo);
      // Com bordas arredondadas, o texto não passa da superfície da placa.
      textoFrente = RAIO_BORDA > 0 ? intersect(placa, naFaixa(ESPESSURA_PLACA)) : naFaixa(ESPESSURA_PLACA);
      corpo = subtract(comVerso(placa), naFaixa(ESPESSURA_PLACA + SOBRA_CORTE));
    }
  } else {
    geometria = juntarPontosBraille(centros, zSuperficie, DIAMETRO_PONTO, ALTURA_PONTO, sobrepoem);
  }
  if (!geometria) return null;

  const partes = [];
  if (corpo) partes.push({ nome: 'Corpo', detalhe: false, geometria: corpo });
  if (textoFrente) partes.push({ nome: 'Texto da frente', detalhe: true, geometria: textoFrente });
  if (centros.length) {
    // Os pinos ocupam o mesmo espaço do corpo de propósito: o fatiador dá a
    // região à última parte da lista, e recortar centenas de furos seria lento.
    // Com margem pequena o pino afina, para não aparecer na lateral da placa.
    const pino = { raio: Math.max(Math.min(DIAMETRO_PONTO / 2, MARGEM - 0.4), 0.3), profundidade };
    partes.push({
      nome: 'Braille',
      detalhe: true,
      geometria: placa ? juntarPontosBraille(centros, zSuperficie, DIAMETRO_PONTO, ALTURA_PONTO, sobrepoem, pino) : geometria
    });
  }

  return { geometria, partes };
}

// ============================================================================
// GERADOR DOS BLOCOS IÔNICOS (COM ENCAIXES, TEXTO VETORIAL E BRAILLE)
// As medidas e regras de padronização ficam em blocoIonicoLayout.js.
// ============================================================================

/** Centro de cada ponto das linhas Braille, com o canto inferior esquerdo delas em (x, y). */
function centrosDasLinhas(linhas, x, y) {
  const { diametroPonto, distPontos, distCelas, distLinhas } = BRAILLE_IONICO;
  // Coordenadas do centro de cada ponto a partir do canto da cela (com meio ponto de margem).
  const r0 = diametroPonto / 2;
  const coords = {
    1: [0, 2 * distPontos], 2: [0, distPontos], 3: [0, 0],
    4: [distPontos, 2 * distPontos], 5: [distPontos, distPontos], 6: [distPontos, 0]
  };
  const centros = [];
  linhas.forEach((cells, l) => {
    const yLinha = y + r0 + (linhas.length - 1 - l) * distLinhas;
    cells.forEach((cell, i) => {
      (cell.dots || []).forEach(n => {
        const [px, py] = coords[n];
        centros.push([x + r0 + i * distCelas + px, yLinha + py]);
      });
    });
  });
  return centros;
}

/** Contorno (anti-horário) do bloco iônico visto de cima, com os pinos ou os rasgos. */
function contornoIonico({ tipo, larguraCorpo, largura, alturaTotal, centrosEncaixes, alturaEncaixe, rasgo }) {
  if (tipo === 'cation') {
    const meia = alturaEncaixe / 2;
    const pinos = centrosEncaixes.flatMap(cy => [[larguraCorpo, cy - meia], [largura, cy - meia], [largura, cy + meia], [larguraCorpo, cy + meia]]);
    return [[0, 0], [larguraCorpo, 0], ...pinos, [larguraCorpo, alturaTotal], [0, alturaTotal]];
  }
  const meia = rasgo.altura / 2;
  const rasgos = [...centrosEncaixes].reverse().flatMap(cy => [[0, cy + meia], [rasgo.largura, cy + meia], [rasgo.largura, cy - meia], [0, cy - meia]]);
  return [[0, 0], [larguraCorpo, 0], [larguraCorpo, alturaTotal], [0, alturaTotal], ...rasgos];
}

/** O bloco iônico em sólidos do JSCAD, sem texto nem Braille. */
function blocoSolido({ tipo, larguraCorpo, alturaTotal, espessura, larguraEncaixe, alturaEncaixe, folga, centrosEncaixes }) {
  // Corpo, a partir de (0, 0, 0). No cátion, o pino completa a largura da peça.
  let malha = translate([larguraCorpo / 2, alturaTotal / 2, espessura / 2], cuboid({ size: [larguraCorpo, alturaTotal, espessura] }));

  // Encaixes, um por carga, centralizados em cada faixa.
  const SOBREPOSICAO = 0.05; // O pino entra um pouco no corpo para a união ficar sólida
  if (tipo === 'cation') {
    const pinos = centrosEncaixes.map(cy => translate(
      [larguraCorpo + (larguraEncaixe - SOBREPOSICAO) / 2, cy, espessura / 2],
      cuboid({ size: [larguraEncaixe + SOBREPOSICAO, alturaEncaixe, espessura] })
    ));
    malha = union(malha, ...pinos);
  } else {
    // Rasgo = pino + folga (em Y e na profundidade); atravessa toda a espessura
    // e passa 1 mm para fora da face esquerda para o corte sair limpo.
    const profundidade = larguraEncaixe + folga;
    const rasgos = centrosEncaixes.map(cy => translate(
      [(profundidade - 1) / 2, cy, espessura / 2],
      cuboid({ size: [profundidade + 1, alturaEncaixe + folga, espessura + 2] })
    ));
    malha = subtract(malha, ...rasgos);
  }
  return malha;
}

/**
 * Gera o bloco iônico. Retorna { geometria, partes, medidas, texto, verso } ou lança um
 * Error com mensagem amigável quando as medidas não formam uma peça válida.
 * `texto.tamanhoFinal` informa a altura da maiúscula realmente usada (o texto
 * é reduzido automaticamente quando não cabe no bloco).
 *
 * `posicaoBraille`:
 * - 'centralizado': Braille no centro da peça, como no Gerador Braille. Para a
 *   leitura tátil, a frente não leva letras em relevo: na peça colorida a
 *   fórmula fica nivelada com a face, e na de uma cor só ela fica no verso.
 * - 'abaixo': fórmula em cima (em relevo ou gravada) e Braille embaixo.
 */
export function geradorBlocoIonicoJSCAD(params) {
  const {
    formula = 'H⁺',
    fonte = 'sans',
    espessuraTexto = 1.0,
    tamanhoTexto = PADROES_BLOCO_IONICO.tamanhoTexto,
    incluirBraille = false,
    cellsBraille = [],
    posicaoBraille = 'centralizado',
    textoVersoAtivo = true,
    profundidadeVerso = PADROES_BLOCO_IONICO.profundidadeVerso
  } = params;

  const m = calcularMedidasBlocoIonico(params);
  if (m.erros.length) throw new ErroMedidasIonico(m.erros);
  const { largura, alturaTotal, espessura } = m;

  // 1. Texto vetorial (mesma técnica do texto no verso do Gerador Braille).
  const textoNormalizado = normalizarFormulaIonica(formula);
  const espT = parseFloat(espessuraTexto) || 0;
  const tamanhoPedido = Math.max(parseFloat(tamanhoTexto) || PADROES_BLOCO_IONICO.tamanhoTexto, 1);
  const cells = incluirBraille ? cellsBraille.filter(c => !c.isNewline) : [];
  const linhasBraille = quebrarBrailleIonico(cells, m.area.largura);
  const centralizado = cells.length > 0 && posicaoBraille !== 'abaixo';
  // Com o Braille centralizado, a fórmula da frente fica sempre nivelada.
  const espessuraRelevo = centralizado ? PROFUNDIDADE_ENCAIXE : espT < 0 ? -Math.min(Math.abs(espT), espessura - 0.6) : espT;
  const gerarTexto = (tamanho) => (textoNormalizado && espessuraRelevo !== 0
    // Sólido um pouco mais alto que o relevo (0,1 mm a mais dentro do bloco no
    // relevo positivo; 0,2 mm acima da face no gravado) para não deixar faces
    // coincidentes, que geram películas e furos na malha.
    ? gerarTextoRelevo({ texto: textoNormalizado, fonte, alturaTextoMM: tamanho, espessura: espessuraRelevo > 0 ? espessuraRelevo + 0.1 : espessuraRelevo - 0.2 })
    : null);

  let texto = gerarTexto(tamanhoPedido);
  const braille = medidasBraille(Math.max(...linhasBraille.map(l => l.length)), linhasBraille.length);

  const pos = posicionarConteudoIonico(m.area, texto, braille, centralizado);
  if (pos.erros.length) throw new ErroMedidasIonico(pos.erros);

  let tamanhoFinal = texto ? tamanhoPedido : 0;
  if (texto && pos.reducao < 1) {
    tamanhoFinal = tamanhoPedido * pos.reducao * 0.995;
    texto = gerarTexto(tamanhoFinal);
  }

  // Gravação do verso: calculada antes, porque limita o encaixe da segunda cor.
  const profundidadeFrente = espessuraRelevo < 0 ? Math.abs(espessuraRelevo) : 0;
  const profundidadeMaxVerso = Math.max(espessura - PAREDE_MINIMA_VERSO - profundidadeFrente, 0);
  const profVerso = textoVersoAtivo && textoNormalizado
    ? Math.min(Math.abs(parseFloat(profundidadeVerso) || 0), profundidadeMaxVerso) : 0;

  // 2. Texto da frente. Relevo positivo: sobre a face de cima. Negativo:
  // gravado para dentro. Na peça colorida, a letra vai do encaixe dentro do
  // corpo até o topo do relevo, até a face (nivelada) ou até o fundo da gravação.
  const frente = texto && pos.texto ? {
    x: pos.texto.x + (pos.texto.largura - texto.largura) / 2,
    y: pos.texto.y + (pos.texto.altura - texto.altura) / 2,
    alturaSolido: Math.abs(espessuraRelevo) + (espessuraRelevo > 0 ? 0.1 : 0.2)
  } : null;
  const base = espessura - profundidadeFrente;
  const topo = !centralizado && espessuraRelevo > 0 ? espessura + espessuraRelevo : base;
  const zEncaixe = base - profundidadeEncaixe(base - profVerso);
  const lacosFrente = frente && texto.lacos ? moverLacos(texto.lacos, frente.x, frente.y) : null;

  // 3. Texto no verso (face de baixo, Z = 0): sempre gravado para dentro
  // (relevo negativo). Fica rente à mesa de impressão, então não precisa de
  // suporte, e não se desgasta com o uso: para apagá-lo seria preciso lixar
  // o bloco inteiro até a profundidade da gravação.
  let gravacao = null; // { lacos, solido() }
  const verso = { ativo: false, tamanhoPedido: tamanhoPedido, tamanhoFinal: 0, reduzido: false, profundidade: 0 };
  if (profVerso > 0) {
    // Sólido 0,2 mm mais alto que a gravação, saindo para fora da face de
    // baixo, para não deixar faces coincidentes.
    const gerarVerso = (tamanho) => gerarTextoRelevo({ texto: textoNormalizado, fonte, alturaTextoMM: tamanho, espessura: -(profVerso + 0.2) });
    let textoV = gerarVerso(tamanhoPedido);
    // No verso não há Braille: o texto usa toda a área livre.
    const posV = textoV ? posicionarConteudoIonico(m.area, textoV, null) : null;
    let tamanhoV = tamanhoPedido;
    if (textoV && posV.reducao < 1) {
      tamanhoV = tamanhoPedido * posV.reducao * 0.995;
      textoV = gerarVerso(tamanhoV);
    }
    if (textoV && posV && posV.texto) {
      // O bloco é lido virando-o de cabeça para baixo no eixo X (o pino do
      // cátion continua à direita, então a ordem cátion-ânion se mantém).
      // Essa rotação inverte o eixo Y do que está gravado embaixo; por isso
      // o texto é espelhado em Y aqui, como no verso do Gerador Braille.
      const tx = posV.texto.x + (posV.texto.largura - textoV.largura) / 2;
      const tyFrente = posV.texto.y + (posV.texto.altura - textoV.altura) / 2;
      const ty = alturaTotal - tyFrente - textoV.altura;
      gravacao = {
        lacos: textoV.lacos ? moverLacos(textoV.lacos, tx, ty + textoV.altura, true) : null,
        solido: () => translate([tx, ty + textoV.altura, profVerso / 2 - 0.1], mirrorY(textoV.geometria))
      };
      Object.assign(verso, { ativo: true, tamanhoFinal: tamanhoV, reduzido: posV.reducao < 1, profundidade: profVerso });
    }
  }

  // 4. Braille: sempre em relevo, mesmo quando o texto é gravado para dentro.
  const { alturaPonto, diametroPonto } = BRAILLE_IONICO;
  const centros = pos.braille && cells.length ? centrosDasLinhas(linhasBraille, pos.braille.x, pos.braille.y) : [];
  const bolinhas = { centros, perfil: perfilCalota(diametroPonto, alturaPonto).reverse(), lados: SEGMENTOS_PONTO };

  // 5. Peça de uma cor (malha) e corpo da peça colorida, na montagem direta.
  const temLacos = (!frente || lacosFrente) && (!gravacao || gravacao.lacos);
  const montar = (zTexto, comBolinhas) => (temLacos ? montarPlaca({
    contorno: contornoIonico(m),
    espessura,
    frente: lacosFrente && zTexto !== null ? { lacos: lacosFrente, z: zTexto } : null,
    verso: gravacao ? { lacos: gravacao.lacos, z: profVerso } : null,
    bolinhas: comBolinhas ? bolinhas : null
  }) : null);
  const zRelevo = espessura + espessuraRelevo;
  let malha = montar(centralizado ? null : zRelevo, true);
  let corpo = montar(zEncaixe, false);

  // Se não der para montar direto, cortes 3D do JSCAD: o mesmo resultado, mais demorado.
  if (!malha || !corpo) {
    const bloco = blocoSolido(m);
    const gravarVerso = (g) => (gravacao ? subtract(g, gravacao.solido()) : g);
    const faixa = (z0, z1) => textoNaFaixa(texto.geometria, frente.alturaSolido, frente.x, frente.y, z0, z1);
    malha = bloco;
    // O sólido do texto passa um pouco da face, para não deixar faces coincidentes.
    if (frente && !centralizado) malha = espessuraRelevo > 0 ? union(bloco, faixa(espessura - 0.1, zRelevo)) : subtract(bloco, faixa(zRelevo, espessura + 0.2));
    malha = gravarVerso(malha);
    const pontos = juntarPontosBraille(centros, espessura, diametroPonto, alturaPonto);
    if (pontos) malha = union(malha, pontos);
    corpo = gravarVerso(frente ? subtract(bloco, faixa(zEncaixe, espessura + SOBRA_CORTE)) : bloco);
  }
  const textoFrente = frente
    ? (lacosFrente && extrudarLacos(lacosFrente, zEncaixe, topo)) ?? textoNaFaixa(texto.geometria, frente.alturaSolido, frente.x, frente.y, zEncaixe, topo)
    : null;
  const pino = { raio: diametroPonto / 2, profundidade: profundidadeEncaixe(espessura - profVerso) };
  const pontosColoridos = juntarPontosBraille(centros, espessura, diametroPonto, alturaPonto, false, pino);

  // Centraliza a peça na mesa de impressão (X e Y), apoiada em Z = 0.
  const centralizar = (g) => translate([-largura / 2, -alturaTotal / 2, 0], g);
  malha = centralizar(malha);
  const partes = [{ nome: 'Corpo', detalhe: false, geometria: centralizar(corpo) }];
  if (textoFrente) partes.push({ nome: 'Texto da frente', detalhe: true, geometria: centralizar(textoFrente) });
  if (pontosColoridos) partes.push({ nome: 'Braille', detalhe: true, geometria: centralizar(pontosColoridos) });

  return {
    geometria: malha,
    partes,
    medidas: m,
    texto: { tamanhoPedido, tamanhoFinal, reduzido: !!texto && pos.reducao < 1 },
    verso
  };
}

/** Erro de medidas inválidas: a mensagem é mostrada direto para o usuário. */
export class ErroMedidasIonico extends Error {
  constructor(mensagens) {
    super(mensagens.join(' '));
    this.name = 'ErroMedidasIonico';
    this.mensagens = mensagens;
  }
}
