import { primitives, booleans, transforms, extrusions } from '@jscad/modeling';
import { gerarTextoContorno2D, contornosParaGeom2 } from './textoRelevo3d';
import { calcularMedidasRegua, marcacoesEscala, caixaTextoVerso, TEXTO_VERSO_REGUA, ALTURA_FAIXA } from './reguaLayout';

const { roundedRectangle, rectangle } = primitives;
const { union, subtract, intersect } = booleans;
const { translate, rotateZ, mirrorX } = transforms;
const { extrudeLinear } = extrusions;

const FOLGA_CORTE = 0.2; // O sólido de corte passa da face para não deixar películas na malha

/** Erro de medidas inválidas: a mensagem é mostrada direto para o usuário. */
export class ErroMedidasRegua extends Error {
  constructor(mensagens) {
    super(mensagens.join(' '));
    this.name = 'ErroMedidasRegua';
    this.mensagens = mensagens;
  }
}

/**
 * Escala de cima em 2D (traços, números e linha), já no sistema do modelo
 * (Y para cima). A escala de baixo é a mesma forma girada 180° em volta do
 * centro da régua: lê-se virando a régua, com o zero do outro lado.
 */
function escala2D(m, comLinha) {
  const { L, W } = m;
  const esc = marcacoesEscala(L, m.larguraMarca);
  const formas = [];
  esc.tracos.forEach(t => {
    // Começa 0,5 mm fora da borda para o traço abrir na beirada da régua.
    const alto = t.comprimento + 0.5;
    formas.push(translate([t.x, W - alto / 2 + 0.5], rectangle({ size: [t.largura, alto] })));
  });
  if (comLinha) {
    const { linha } = esc;
    formas.push(translate([(linha.x0 + linha.x1) / 2, W - linha.y], rectangle({ size: [linha.x1 - linha.x0 + linha.largura, linha.largura] })));
  }

  esc.numeros.forEach(n => {
    const texto = gerarTextoContorno2D({ texto: n.valor, fonte: 'sans', alturaTextoMM: n.altura });
    if (!texto) return;
    formas.push(translate([n.x - texto.largura / 2, W - n.yTopo - texto.altura], texto.forma));
  });
  return union(...formas);
}

/**
 * Gera a régua química pronta para imprimir, DEITADA (apoiada em Z = 0,
 * face com a escala para cima), centralizada na mesa.
 *
 * `recortes`: lista de { contornos } com os laços de cada silhueta em mm,
 * no sistema do quadro 2D (origem no canto de cima à esquerda, Y para baixo).
 * Cada silhueta atravessa a régua de um lado ao outro (furo passante).
 *
 * As escalas são gravadas na face de cima; no verso fica gravado
 * "Criado por André Gaito", espelhado para ler certo ao virar a régua.
 */
export function geradorReguaJSCAD(config = {}, recortes = []) {
  const m = calcularMedidasRegua(config);
  if (m.erros.length) throw new ErroMedidasRegua(m.erros);
  const { L, W, espessura, raio } = m;

  // 1. Contorno da régua com os furos das silhuetas (tudo em 2D, mais rápido).
  let placa = translate([L / 2, W / 2], roundedRectangle({ size: [L, W], roundRadius: raio, segments: 48 }));
  const furos = recortes
    .filter(r => r && r.contornos && r.contornos.length)
    .map(r => contornosParaGeom2(r.contornos.map(c => c.map(([x, y]) => [x, W - y]))))
    .filter(Boolean);
  if (furos.length) placa = subtract(placa, ...furos);
  let malha = extrudeLinear({ height: espessura }, placa);

  // 2. Escalas na face de cima.
  //    Negativo: traços e números gravados para dentro, com uma linha
  //    separando a faixa. Positivo (como a régua base): a faixa é rebaixada e
  //    os traços, os números e a borda elevada ficam na altura da régua; o
  //    degrau da faixa faz o papel da linha.
  const cortesFrente = [];
  if (m.profundidadeMarca > 0 && (m.escalaSuperior || m.escalaInferior)) {
    const positivo = m.relevoEscala === 'positivo';
    let sup = escala2D(m, !positivo);
    if (positivo) {
      const faixa = translate([L / 2, W - ALTURA_FAIXA / 2], rectangle({ size: [L + 2, ALTURA_FAIXA] }));
      const miolo = m.moldura > 0
        ? translate([L / 2, W / 2], roundedRectangle({ size: [L - 2 * m.moldura, W - 2 * m.moldura], roundRadius: Math.max(raio - m.moldura, 0.2), segments: 48 }))
        : translate([L / 2, W / 2], roundedRectangle({ size: [L + 2, W + 2], roundRadius: 0.2, segments: 8 }));
      sup = subtract(intersect(faixa, miolo), sup);
    }
    if (m.escalaSuperior) cortesFrente.push(sup);
    if (m.escalaInferior) cortesFrente.push(translate([L, W], rotateZ(Math.PI, sup)));
  }
  if (cortesFrente.length) {
    const alturaCorte = m.profundidadeMarca + FOLGA_CORTE;
    const solido = extrudeLinear({ height: alturaCorte }, union(...cortesFrente));
    malha = subtract(malha, translate([0, 0, espessura - m.profundidadeMarca], solido));
  }

  // 3. Assinatura gravada no verso (face de baixo), espelhada em X.
  const verso = { ativo: false, altura: 0 };
  if (m.profundidadeVerso > 0) {
    const caixa = caixaTextoVerso(m);
    let altura = caixa.altura;
    let texto = gerarTextoContorno2D({ texto: TEXTO_VERSO_REGUA, fonte: 'sans', alturaTextoMM: altura });
    if (texto && texto.largura > caixa.largura) {
      altura = altura * (caixa.largura / texto.largura) * 0.99;
      texto = gerarTextoContorno2D({ texto: TEXTO_VERSO_REGUA, fonte: 'sans', alturaTextoMM: altura });
    }
    if (texto) {
      // Centro da caixa no sistema do modelo (Y para cima).
      const cx = caixa.x + caixa.largura / 2;
      const cy = W - (caixa.y + caixa.altura / 2);
      // mirrorX: x -> -x. A forma espelhada ocupa [-largura, 0] em X.
      const espelhado = mirrorX(texto.forma);
      const posicionado = translate([cx + texto.largura / 2, cy - texto.altura / 2], espelhado);
      const solido = extrudeLinear({ height: m.profundidadeVerso + FOLGA_CORTE }, posicionado);
      malha = subtract(malha, translate([0, 0, -FOLGA_CORTE], solido));
      Object.assign(verso, { ativo: true, altura, largura: texto.largura });
    }
  }

  // Centraliza na mesa de impressão, apoiada em Z = 0.
  malha = translate([-L / 2, -W / 2, 0], malha);
  return { geometria: malha, medidas: m, verso };
}
