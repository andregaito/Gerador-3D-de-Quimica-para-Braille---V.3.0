import { primitives, transforms, booleans, extrusions, geometries } from '@jscad/modeling';
import { gerarTextoRelevo } from './textoRelevo3d';
import {
  BRAILLE_IONICO, PADROES_BLOCO_IONICO, calcularMedidasBlocoIonico,
  PAREDE_MINIMA_VERSO, medidasBraille, normalizarFormulaIonica, posicionarConteudoIonico
} from './blocoIonicoLayout';
import { MEDIDAS_BRAILLE_NORMA, LIMITE_MESA_MM } from './brailleMedidas';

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

// Peça colorida: o texto da frente é embutido 0,65 mm na placa e fica nivelado
// com a face reta, sem relevo, para não atrapalhar a leitura das bolinhas.
export const PROFUNDIDADE_TEXTO_FRENTE = 0.65;
// Letra gravada na peça colorida (blocos iônicos): espessura da segunda cor no fundo da gravação.
const FUNDO_COLORIDO = 0.4;
// O corte passa um pouco da face, para não deixar faces coincidentes.
const SOBRA_CORTE = 0.2;

/** Leva um texto extrudado (centrado em Z = 0) para a faixa de Z entre zMin e zMax. */
const textoNaFaixa = (texto, espessuraAtual, x, y, zMin, zMax) => translate(
  [x, y, (zMin + zMax) / 2],
  scale([1, 1, (zMax - zMin) / Math.abs(espessuraAtual)], texto)
);

const calotasEmCache = new Map();

/**
 * Ponto Braille como calota esférica (só a parte que fica acima da placa),
 * com a base no plano Z = 0 e o topo em Z = altura. Até a versão 3.8 cada
 * ponto era uma esfera inteira: a metade de baixo ficava escondida dentro da
 * placa, mas entrava no cálculo da união e deixava a geração ~3x mais lenta.
 */
export function calotaBraille(diametro, altura) {
  const chave = `${diametro}|${altura}`;
  if (calotasEmCache.has(chave)) return calotasEmCache.get(chave);
  const raioBase = diametro / 2;
  const raio = calcularRaioEsfera(diametro, altura);
  const zCentro = altura - raio;
  const anguloBase = Math.asin(Math.min(raioBase / raio, 1));
  const perfil = [[0, altura]];
  for (let i = 1; i <= DEGRAUS_PONTO; i++) {
    const a = (anguloBase * i) / DEGRAUS_PONTO;
    perfil.push([raio * Math.sin(a), zCentro + raio * Math.cos(a)]);
  }
  perfil.push([raioBase, -AFUNDAMENTO_PONTO], [0, -AFUNDAMENTO_PONTO]);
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
export function juntarPontosBraille(centros, zSuperficie, diametro, altura, sobrepoem = false) {
  if (!centros.length) return null;
  const calota = calotaBraille(diametro, altura);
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
      if (textoVerso.quebrarLinhas && textoGerado && textoGerado.geometria) {
        const larguraAlvo = Math.max(comprimentoPlaca - 2 * margemTexto, 20);
        let tentativa = textoGerado;
        let maxCaracteres = null;
        for (let i = 0; i < 4 && tentativa.largura > larguraAlvo + 0.01; i++) {
          const maiorLinha = Math.max(...textoVerso.texto.split('\n').map(l => l.length), 1);
          const porCaractere = tentativa.largura / (maxCaracteres ?? maiorLinha);
          maxCaracteres = Math.max(Math.floor(larguraAlvo / porCaractere) - i, 4);
          tentativa = gerarVerso(quebrarTextoPorPalavras(textoVerso.texto, maxCaracteres));
          if (!tentativa || !tentativa.geometria) break;
          textoGerado = tentativa;
        }
      }
      if (textoGerado && textoGerado.geometria) {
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
  const pontos = juntarPontosBraille(centros, zSuperficie, DIAMETRO_PONTO, ALTURA_PONTO, sobrepoem);

  let malhaBraille = placa && pontos ? union(placa, pontos) : (placa || pontos);
  if (!malhaBraille) return null;
  let corpo = placa; // corpo da peça colorida: a mesma placa, sem as bolinhas

  if (textoGerado && textoGerado.geometria && !textoVerso.soFrente) {
    const larguraFinal = textoGerado.largura;
    const alturaFinal = textoGerado.altura;

    // Espelha verticalmente (mantendo a esquerda/direita intactas): o
    // bloco físico é lido virando-o 180° no eixo X (Braille passa a
    // ficar voltado para baixo). Essa rotação física inverte o eixo Y
    // do que está gravado no verso: sem este espelhamento aqui no
    // modelo, o texto apareceria de cabeça para baixo depois de virado.
    // (o JSCAD não aceita escala negativa; mirrorY faz o espelhamento y -> -y)
    let geometriaTexto = translate([0, alturaFinal, 0], mirrorY(textoGerado.geometria));

    // Centraliza o bloco de texto no verso da placa (face Z=0).
    const offsetX = (comprimentoPlaca - larguraFinal) / 2;
    const offsetY = (larguraPlaca - alturaFinal) / 2;
    // Relevo positivo: bloco inteiramente fora da placa (Z < 0), unido.
    // Relevo negativo: bloco inteiramente dentro da placa, subtraído.
    const zPos = espessuraTexto > 0 ? -(espessuraTexto / 2) : (Math.abs(espessuraTexto) / 2);

    geometriaTexto = translate([offsetX, offsetY, zPos], geometriaTexto);
    malhaBraille = espessuraTexto > 0 ? union(malhaBraille, geometriaTexto) : subtract(malhaBraille, geometriaTexto);
    corpo = espessuraTexto > 0 ? union(corpo, geometriaTexto) : subtract(corpo, geometriaTexto);
  }

  const partes = [];
  let textoFrente = null;
  if (corpo && textoGerado && textoGerado.geometria) {
    // O mesmo texto do verso, agora na frente. Em placas finas a profundidade
    // diminui para sobrar material entre a frente e a gravação do verso.
    const gravadoNoVerso = textoVerso.soFrente ? 0 : Math.max(-espessuraTexto, 0);
    const profundidade = Math.min(PROFUNDIDADE_TEXTO_FRENTE, (ESPESSURA_PLACA - gravadoNoVerso) / 2);
    const x = (comprimentoPlaca - textoGerado.largura) / 2;
    const y = (larguraPlaca - textoGerado.altura) / 2;
    const fundo = ESPESSURA_PLACA - profundidade;
    textoFrente = textoNaFaixa(textoGerado.geometria, espessuraTexto, x, y, fundo, ESPESSURA_PLACA);
    // Com bordas arredondadas, o texto não passa da superfície da placa.
    if (RAIO_BORDA > 0) textoFrente = intersect(placa, textoFrente);
    corpo = subtract(corpo, textoNaFaixa(textoGerado.geometria, espessuraTexto, x, y, fundo, ESPESSURA_PLACA + SOBRA_CORTE));
  }
  if (corpo) partes.push({ nome: 'Corpo', detalhe: false, geometria: corpo });
  if (textoFrente) partes.push({ nome: 'Texto da frente', detalhe: true, geometria: textoFrente });
  if (pontos) partes.push({ nome: 'Braille', detalhe: true, geometria: pontos });

  return { geometria: malhaBraille, partes };
}

// ============================================================================
// GERADOR DOS BLOCOS IÔNICOS (COM ENCAIXES, TEXTO VETORIAL E BRAILLE)
// As medidas e regras de padronização ficam em blocoIonicoLayout.js.
// ============================================================================

/** Linha Braille em relevo (pontos sempre para fora), canto inferior esquerdo em (x, y). */
function gerarLinhaBraille(cells, x, y, zSuperficie) {
  const { alturaPonto, diametroPonto, distPontos, distCelas } = BRAILLE_IONICO;
  // Coordenadas do centro de cada ponto a partir do canto da cela (com meio ponto de margem).
  const r0 = diametroPonto / 2;
  const coords = {
    1: [0, 2 * distPontos], 2: [0, distPontos], 3: [0, 0],
    4: [distPontos, 2 * distPontos], 5: [distPontos, distPontos], 6: [distPontos, 0]
  };
  const centros = [];
  cells.forEach((cell, i) => {
    (cell.dots || []).forEach(n => {
      const [px, py] = coords[n];
      centros.push([x + r0 + i * distCelas + px, y + r0 + py]);
    });
  });
  return juntarPontosBraille(centros, zSuperficie, diametroPonto, alturaPonto);
}

/**
 * Gera o bloco iônico. Retorna { geometria, partes, medidas, texto, verso } ou lança um
 * Error com mensagem amigável quando as medidas não formam uma peça válida.
 * `texto.tamanhoFinal` informa a altura da maiúscula realmente usada (o texto
 * é reduzido automaticamente quando não cabe no bloco).
 */
export function geradorBlocoIonicoJSCAD(params) {
  const {
    formula = 'H⁺',
    fonte = 'sans',
    espessuraTexto = 1.0,
    tamanhoTexto = PADROES_BLOCO_IONICO.tamanhoTexto,
    incluirBraille = false,
    cellsBraille = [],
    textoVersoAtivo = true,
    profundidadeVerso = PADROES_BLOCO_IONICO.profundidadeVerso
  } = params;

  const m = calcularMedidasBlocoIonico(params);
  if (m.erros.length) throw new ErroMedidasIonico(m.erros);
  const { tipo, largura, alturaTotal, espessura, larguraEncaixe, alturaEncaixe, folga } = m;

  // 1. Corpo: sempre largura x alturaTotal x espessura, a partir de (0, 0, 0).
  let malha = translate([largura / 2, alturaTotal / 2, espessura / 2], cuboid({ size: [largura, alturaTotal, espessura] }));

  // 2. Encaixes, um por carga, centralizados em cada faixa.
  const SOBREPOSICAO = 0.05; // O pino entra um pouco no corpo para a união ficar sólida
  if (tipo === 'cation') {
    const pinos = m.centrosEncaixes.map(cy => translate(
      [largura + (larguraEncaixe - SOBREPOSICAO) / 2, cy, espessura / 2],
      cuboid({ size: [larguraEncaixe + SOBREPOSICAO, alturaEncaixe, espessura] })
    ));
    malha = union(malha, ...pinos);
  } else {
    // Rasgo = pino + folga (em Y e na profundidade); atravessa toda a espessura
    // e passa 1 mm para fora da face esquerda para o corte sair limpo.
    const profundidade = larguraEncaixe + folga;
    const rasgos = m.centrosEncaixes.map(cy => translate(
      [(profundidade - 1) / 2, cy, espessura / 2],
      cuboid({ size: [profundidade + 1, alturaEncaixe + folga, espessura + 2] })
    ));
    malha = subtract(malha, ...rasgos);
  }

  // 3. Texto vetorial (mesma técnica do texto no verso do Gerador Braille).
  const textoNormalizado = normalizarFormulaIonica(formula);
  const espT = parseFloat(espessuraTexto) || 0;
  const tamanhoPedido = Math.max(parseFloat(tamanhoTexto) || PADROES_BLOCO_IONICO.tamanhoTexto, 1);
  const espessuraRelevo = espT < 0 ? -Math.min(Math.abs(espT), espessura - 0.6) : espT;
  const gerarTexto = (tamanho) => (textoNormalizado && espessuraRelevo !== 0
    // Sólido um pouco mais alto que o relevo (0,1 mm a mais dentro do bloco no
    // relevo positivo; 0,2 mm acima da face no gravado) para não deixar faces
    // coincidentes, que geram películas e furos na malha.
    ? gerarTextoRelevo({ texto: textoNormalizado, fonte, alturaTextoMM: tamanho, espessura: espessuraRelevo > 0 ? espessuraRelevo + 0.1 : espessuraRelevo - 0.2 })
    : null);

  // Peça colorida, em sólidos separados: corpo, texto da frente e Braille.
  let corpo = malha;
  let textoFrente = null;

  let texto = gerarTexto(tamanhoPedido);
  const cells = incluirBraille ? cellsBraille.filter(c => !c.isNewline) : [];
  const braille = medidasBraille(cells.length);

  const pos = posicionarConteudoIonico(m.area, texto, braille);
  if (pos.erros.length) throw new ErroMedidasIonico(pos.erros);

  let tamanhoFinal = texto ? tamanhoPedido : 0;
  if (texto && pos.reducao < 1) {
    tamanhoFinal = tamanhoPedido * pos.reducao * 0.995;
    texto = gerarTexto(tamanhoFinal);
  }

  if (texto && pos.texto) {
    // Relevo positivo: sobre a face de cima. Negativo: gravado para dentro.
    const zTexto = espessuraRelevo > 0 ? espessura + espessuraRelevo / 2 - 0.05 : espessura - Math.abs(espessuraRelevo) / 2 + 0.1;
    const tx = pos.texto.x + (pos.texto.largura - texto.largura) / 2;
    const ty = pos.texto.y + (pos.texto.altura - texto.altura) / 2;
    const geomTexto = translate([tx, ty, zTexto], texto.geometria);
    malha = espessuraRelevo > 0 ? union(malha, geomTexto) : subtract(malha, geomTexto);
    if (espessuraRelevo > 0) {
      textoFrente = geomTexto;
    } else {
      // Letra gravada: continua funda, e só o fundo dela recebe a segunda cor.
      const alturaSolido = Math.abs(espessuraRelevo) + 0.2;
      const zFundo = espessura - Math.abs(espessuraRelevo);
      textoFrente = textoNaFaixa(texto.geometria, alturaSolido, tx, ty, zFundo - FUNDO_COLORIDO, zFundo);
      corpo = subtract(corpo, textoNaFaixa(texto.geometria, alturaSolido, tx, ty, zFundo - FUNDO_COLORIDO, espessura + SOBRA_CORTE));
    }
  }

  // 4. Texto no verso (face de baixo, Z = 0): sempre gravado para dentro
  // (relevo negativo). Fica rente à mesa de impressão, então não precisa de
  // suporte, e não se desgasta com o uso: para apagá-lo seria preciso lixar
  // o bloco inteiro até a profundidade da gravação.
  const verso = { ativo: false, tamanhoPedido: tamanhoPedido, tamanhoFinal: 0, reduzido: false, profundidade: 0 };
  const profundidadeFrente = espessuraRelevo < 0 ? Math.abs(espessuraRelevo) : 0;
  const profundidadeMaxVerso = Math.max(espessura - PAREDE_MINIMA_VERSO - profundidadeFrente, 0);
  const profVerso = Math.min(Math.abs(parseFloat(profundidadeVerso) || 0), profundidadeMaxVerso);
  if (textoVersoAtivo && textoNormalizado && profVerso > 0) {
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
      const espelhado = translate([0, textoV.altura, 0], mirrorY(textoV.geometria));
      const tx = posV.texto.x + (posV.texto.largura - textoV.largura) / 2;
      const tyFrente = posV.texto.y + (posV.texto.altura - textoV.altura) / 2;
      const ty = alturaTotal - tyFrente - textoV.altura;
      const zVerso = profVerso / 2 - 0.1;
      const gravacao = translate([tx, ty, zVerso], espelhado);
      malha = subtract(malha, gravacao);
      corpo = subtract(corpo, gravacao); // na peça colorida o verso fica na cor do corpo
      Object.assign(verso, { ativo: true, tamanhoFinal: tamanhoV, reduzido: posV.reducao < 1, profundidade: profVerso });
    }
  }

  // 5. Braille: sempre em relevo, mesmo quando o texto é gravado para dentro.
  let pontos = null;
  if (pos.braille && cells.length) {
    pontos = gerarLinhaBraille(cells, pos.braille.x, pos.braille.y, espessura);
    if (pontos) malha = union(malha, pontos);
  }

  // Centraliza a peça na mesa de impressão (X e Y), apoiada em Z = 0.
  const centralizar = (g) => translate([-m.larguraPeca / 2, -alturaTotal / 2, 0], g);
  malha = centralizar(malha);
  const partes = [{ nome: 'Corpo', detalhe: false, geometria: centralizar(corpo) }];
  if (textoFrente) partes.push({ nome: 'Texto da frente', detalhe: true, geometria: centralizar(textoFrente) });
  if (pontos) partes.push({ nome: 'Braille', detalhe: true, geometria: centralizar(pontos) });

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
