import { primitives, booleans, transforms, extrusions, geometries } from '@jscad/modeling';
import { gerarTextoRelevo } from './textoRelevo3d';
import {
  calcularMedidasGiroscopio, posicionarTextoNucleo, linhaSimbolo, PADROES_GIROSCOPIO, PONTA_PINO
} from './giroscopioLayout';

const { cylinderElliptic } = primitives;
const { union, subtract } = booleans;
const { translate, rotateY, rotateZ } = transforms;
const { extrudeRotate } = extrusions;
const { geom2, geom3 } = geometries;

const DESVIO_ARCO = 0.02;      // Erro máximo (mm) ao aproximar o arco da esfera por retas
const SEGMENTOS_VOLTA = 128;   // Divisões na volta completa das peças (círculo liso)
const SOBREPOSICAO = 0.05;     // Sobreposição para as uniões ficarem sólidas (mm)

/**
 * Perfil (raio, altura) de uma peça: entre a esfera interna e a externa,
 * cortado em cima e embaixo pela espessura. Girado em volta do eixo Z, vira
 * o anel (ou o disco do núcleo, quando raioInterno = 0).
 */
// Quantas retas por arco: o suficiente para errar no máximo DESVIO_ARCO.
// Poucas retas deixam as operações booleanas muito mais rápidas.
function passosArco(raio, meia) {
  const angulo = 2 * Math.asin(Math.min(meia / raio, 1));
  const passos = Math.ceil(angulo / (2 * Math.acos(Math.max(1 - DESVIO_ARCO / raio, 0))));
  return Math.min(Math.max(passos, 2), 12);
}

function perfilPeca(raioInterno, raioExterno, meia) {
  const pontos = [];
  const nExt = passosArco(raioExterno, meia);
  for (let i = 0; i <= nExt; i++) {
    const z = -meia + (2 * meia * i) / nExt;
    pontos.push([Math.sqrt(raioExterno ** 2 - z * z), z]);
  }
  if (raioInterno > 0) {
    const nInt = passosArco(raioInterno, meia);
    for (let i = nInt; i >= 0; i--) {
      const z = -meia + (2 * meia * i) / nInt;
      pontos.push([Math.sqrt(raioInterno ** 2 - z * z), z]);
    }
  } else {
    pontos.push([0, meia], [0, -meia]);
  }
  return geom2.fromPoints(pontos);
}

const pecaGirada = (raioInterno, raioExterno, meia) =>
  extrudeRotate({ segments: SEGMENTOS_VOLTA }, perfilPeca(raioInterno, raioExterno, meia));

/**
 * Cone deitado ao longo do raio, no ângulo `angulo` (graus): começa em
 * `xPonta` com raio PONTA_PINO e abre a 45° até `xBase`. A 45° o cone
 * imprime deitado sem suporte.
 */
function coneRadial(xPonta, xBase, angulo, raioPonta = PONTA_PINO) {
  const comprimento = xBase - xPonta;
  const cone = cylinderElliptic({
    height: comprimento,
    startRadius: [raioPonta, raioPonta],
    endRadius: [raioPonta + comprimento, raioPonta + comprimento],
    segments: 24
  });
  // O cilindro nasce ao longo de Z (ponta em -Z); deitado, a ponta aponta para o centro.
  return rotateZ(angulo * Math.PI / 180, translate([(xPonta + xBase) / 2, 0, 0], rotateY(Math.PI / 2, cone)));
}

/** Meia esfera (bolinha do elétron) apoiada no plano z = 0. */
function cupula(raio) {
  const pontos = [[0, -SOBREPOSICAO], [raio, -SOBREPOSICAO]];
  for (let i = 0; i <= 8; i++) {
    const t = (Math.PI / 2) * (i / 8);
    pontos.push([i === 8 ? 0 : raio * Math.cos(t), raio * Math.sin(t)]);
  }
  pontos.pop(); // (0, raio) fica só uma vez, no fim
  pontos.push([0, raio]);
  return extrudeRotate({ segments: 20 }, geom2.fromPoints(pontos));
}

const anguloDoEixo = (eixo) => (eixo === 'x' ? [0, 180] : [90, 270]);

/**
 * Gera o giroscópio atômico. Retorna { geometria, medidas, texto } ou lança
 * ErroMedidasGiroscopio com mensagem amigável quando as medidas não formam
 * uma peça imprimível. `texto.reducao` < 1 indica que o texto foi reduzido
 * para caber no núcleo.
 */
export function geradorGiroscopioJSCAD(params = {}) {
  const P = PADROES_GIROSCOPIO;
  const m = calcularMedidasGiroscopio(params);
  if (m.erros.length) throw new ErroMedidasGiroscopio(m.erros);

  const { pecas, espessura, folga, profundidadePino, folgaFuro, diametroEletron } = m;
  const meia = espessura / 2;

  // 1. Corpo de cada peça (núcleo e anéis).
  const corpos = pecas.map(p => pecaGirada(p.raioInterno, p.raioExterno, meia));

  // 2. Pinos e furos: o anel k segura a peça k-1 por dois pinos no seu eixo.
  for (let k = 1; k < pecas.length; k++) {
    const dentro = pecas[k - 1];
    const fora = pecas[k];
    const xPonta = dentro.raioExterno - profundidadePino;
    // A base do pino entra um pouco na parede do anel, sem passar da espessura.
    const xBase = fora.raioInterno + Math.max(Math.min(0.6, meia - 0.3 - PONTA_PINO - folga - profundidadePino), SOBREPOSICAO);
    const angulos = anguloDoEixo(fora.eixo);
    const pinos = angulos.map(a => coneRadial(xPonta, xBase, a));
    const furos = angulos.map(a => coneRadial(xPonta - folgaFuro, dentro.raioExterno + 0.5, a));
    corpos[k] = union(corpos[k], ...pinos);
    corpos[k - 1] = subtract(corpos[k - 1], ...furos);
  }

  // 3. Elétrons: bolinhas igualmente espaçadas na face de cima de cada anel,
  //    começando a 45° dos eixos dos pinos.
  const raioEletron = diametroEletron / 2;
  pecas.forEach((p, k) => {
    if (p.tipo !== 'anel') return;
    const bolinhas = Array.from({ length: p.eletrons }, (_, i) => {
      const angulo = Math.PI / 4 + (2 * Math.PI * i) / p.eletrons;
      return translate([p.raioEletrons * Math.cos(angulo), p.raioEletrons * Math.sin(angulo), meia], cupula(raioEletron));
    });
    corpos[k] = union(corpos[k], ...bolinhas);
  });

  // 4. Texto do núcleo: símbolo + número atômico e, embaixo, a massa atômica.
  const {
    simbolo = 'H', numeroAtomico = '1', posicaoNumero = 'sobrescrito', massa = '',
    fonte = 'sans'
  } = params;
  const espT = Math.max(parseFloat(params.espessuraTexto ?? P.espessuraTexto) || 0, 0);
  const tamS = Math.max(parseFloat(params.tamanhoSimbolo) || P.tamanhoSimbolo, 0.5);
  const tamM = Math.max(parseFloat(params.tamanhoMassa) || P.tamanhoMassa, 0.5);
  const textoSimbolo = linhaSimbolo(simbolo, numeroAtomico, posicaoNumero);
  const textoMassa = String(massa ?? '').replace(/\s+/g, ' ').trim();

  const gerar = (texto, tamanho) => (texto && espT > 0
    // Sólido 0,1 mm mais alto que o relevo, metade dele dentro do núcleo, para
    // não deixar faces coincidentes na união.
    ? gerarTextoRelevo({ texto, fonte, alturaTextoMM: tamanho, espessura: espT + 0.1 })
    : null);

  let linhaS = gerar(textoSimbolo, tamS);
  let linhaM = gerar(textoMassa, tamM);
  const espacoLinhas = tamS * 0.35;
  let pos = posicionarTextoNucleo(m.raioTexto, linhaS, linhaM, espacoLinhas);
  if (pos.reducao < 1) {
    const f = pos.reducao * 0.995;
    linhaS = gerar(textoSimbolo, tamS * f);
    linhaM = gerar(textoMassa, tamM * f);
    pos = posicionarTextoNucleo(m.raioTexto, linhaS, linhaM, espacoLinhas * f);
  }
  const zTexto = meia + espT / 2 - SOBREPOSICAO;
  const relevos = [];
  if (linhaS && pos.simbolo) relevos.push(translate([pos.simbolo.x, pos.simbolo.y, zTexto], linhaS.geometria));
  if (linhaM && pos.massa) relevos.push(translate([pos.massa.x, pos.massa.y, zTexto], linhaM.geometria));
  if (relevos.length) corpos[0] = union(corpos[0], ...relevos);

  // 5. As peças são separadas (não se tocam): basta juntar as malhas num
  //    arquivo só, sem operação booleana. Apoiado em Z = 0.
  const todas = geom3.create(corpos.flatMap(c => geom3.toPolygons(c)));
  const geometria = translate([0, 0, meia], todas);

  return {
    geometria,
    // Cada peça separada (núcleo, anel K, anel L...), já na posição final.
    pecas: corpos.map(c => translate([0, 0, meia], c)),
    medidas: m,
    texto: {
      reducao: pos.reducao,
      reduzido: pos.reducao < 1 && relevos.length > 0,
      tamanhoSimbolo: tamS * (pos.reducao < 1 ? pos.reducao * 0.995 : 1),
      tamanhoMassa: tamM * (pos.reducao < 1 ? pos.reducao * 0.995 : 1)
    }
  };
}

/** Erro de medidas inválidas: a mensagem é mostrada direto para o usuário. */
export class ErroMedidasGiroscopio extends Error {
  constructor(mensagens) {
    super(mensagens.join(' '));
    this.name = 'ErroMedidasGiroscopio';
    this.mensagens = mensagens;
  }
}
