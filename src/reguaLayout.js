// ============================================================================
// RÉGUAS QUÍMICAS: MEDIDAS E REGRAS
// Tudo em milímetros, no sistema do "quadro 2D": origem no canto de cima à
// esquerda da régua, X para a direita e Y para baixo (igual ao SVG da tela).
// O gerador 3D converte para Y para cima na hora de modelar.
// ============================================================================

/** Texto gravado (relevo negativo) no verso de toda régua. */
export const TEXTO_VERSO_REGUA = 'Criado por André Gaito';

export const LIMITES_REGUA = {
  comprimentoCm: { min: 2, max: 20, passo: 0.5 },
  larguraCm: { min: 2, max: 20, passo: 0.5 },
  espessura: { min: 1.2, max: 6, passo: 0.1 },
  larguraMarca: { min: 0.3, max: 0.6, passo: 0.05 },
  profundidadeMarca: { min: 0.2, max: 1.5, passo: 0.05 },
  tracoCaneta: { min: 0.6, max: 3, passo: 0.1 },
  profundidadeVerso: { min: 0.2, max: 1.5, passo: 0.05 }
};

/** Medidas da régua base (a das fotos: 8,5 x 5,5 cm, escala de 0 a 8 cm). */
export const PADROES_REGUA = {
  comprimentoCm: 8.5,
  larguraCm: 5.5,
  espessura: 2.0,
  escalaSuperior: true,
  escalaInferior: true,
  larguraMarca: 0.4,
  profundidadeMarca: 0.6,
  tracoCaneta: 1.2,
  profundidadeVerso: 0.6
};

/** Espessura dos traços vazados sugerida para cada instrumento de escrita. */
export const SUGESTOES_TRACO = [
  { id: 'caneta05', rotulo: 'Caneta 0,5 mm', valor: 1.0 },
  { id: 'caneta07', rotulo: 'Caneta 0,7 mm', valor: 1.2 },
  { id: 'caneta10', rotulo: 'Caneta 1,0 mm', valor: 1.6 },
  { id: 'lapis', rotulo: 'Lápis', valor: 2.0 }
];

// Desenho da escala (trena milimétrica)
export const MARGEM_ESCALA = 2.5;   // Do canto da régua até o zero (e do fim da escala até a outra ponta)
export const MARCA_CURTA = 1.5;     // Traço de cada milímetro
export const MARCA_MEDIA = 2.5;     // Traço de cada meio centímetro
export const MARCA_LONGA = 3.5;     // Traço de cada centímetro (com número)
export const ALTURA_NUMERO = 2.4;   // Altura dos números (mm)
export const VAO_NUMERO = 0.8;      // Entre a ponta do traço longo e o número
export const ALTURA_FAIXA = MARCA_LONGA + VAO_NUMERO + ALTURA_NUMERO + 1.3; // Até a linha que separa a escala
export const MARGEM_UTIL = 1.5;     // Folga entre a linha da escala e a área dos recortes
export const RAIO_CANTO = 3;        // Cantos arredondados
export const PAREDE_MINIMA = 0.4;   // Material mínimo entre as gravações da frente e do verso

const arred = (n, casas = 2) => Math.round(n * 10 ** casas) / 10 ** casas;

/** Prende o valor ao intervalo e ao passo de 0,5 cm (evita escala quebrada). */
export function ajustarMeioCm(valorCm, { min, max, passo } = LIMITES_REGUA.comprimentoCm) {
  const n = parseFloat(valorCm);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n / passo) * passo));
}

/**
 * Medidas finais da régua a partir da configuração da tela. Comprimento e
 * largura vêm em centímetros, sempre múltiplos de 0,5 cm.
 */
export function calcularMedidasRegua(config = {}) {
  const c = { ...PADROES_REGUA, ...config };
  const L = ajustarMeioCm(c.comprimentoCm, LIMITES_REGUA.comprimentoCm) * 10;
  const W = ajustarMeioCm(c.larguraCm, LIMITES_REGUA.larguraCm) * 10;
  const espessura = Math.min(LIMITES_REGUA.espessura.max, Math.max(LIMITES_REGUA.espessura.min, parseFloat(c.espessura) || PADROES_REGUA.espessura));
  const larguraMarca = Math.min(LIMITES_REGUA.larguraMarca.max, Math.max(LIMITES_REGUA.larguraMarca.min, parseFloat(c.larguraMarca) || PADROES_REGUA.larguraMarca));
  const tracoCaneta = Math.min(LIMITES_REGUA.tracoCaneta.max, Math.max(LIMITES_REGUA.tracoCaneta.min, parseFloat(c.tracoCaneta) || PADROES_REGUA.tracoCaneta));

  // As duas gravações (frente e verso) nunca podem se encontrar.
  const profMax = Math.max((espessura - PAREDE_MINIMA) / 2, 0.1);
  const profundidadeMarca = Math.min(Math.abs(parseFloat(c.profundidadeMarca) || 0), profMax);
  const profundidadeVerso = Math.min(Math.abs(parseFloat(c.profundidadeVerso) || 0), profMax);

  const escalaSuperior = !!c.escalaSuperior;
  const escalaInferior = !!c.escalaInferior;
  const raio = Math.min(RAIO_CANTO, W / 4, L / 4);

  // Área útil para os recortes (entre as escalas, longe das bordas).
  const area = {
    x: MARGEM_ESCALA,
    y: escalaSuperior ? ALTURA_FAIXA + MARGEM_UTIL : MARGEM_ESCALA,
    largura: L - 2 * MARGEM_ESCALA
  };
  const yFim = escalaInferior ? W - ALTURA_FAIXA - MARGEM_UTIL : W - MARGEM_ESCALA;
  area.altura = arred(yFim - area.y);

  const erros = [];
  if (area.altura < 4) {
    erros.push(`Com ${String(W / 10).replace('.', ',')} cm de largura não sobra espaço para os recortes entre as escalas. Aumente a largura ou desligue uma das escalas.`);
  }

  return {
    L, W, espessura, raio, larguraMarca, tracoCaneta,
    profundidadeMarca, profundidadeVerso,
    escalaSuperior, escalaInferior,
    area, erros
  };
}

/**
 * Traços e números da escala de cima, no sistema do quadro (Y para baixo).
 * Um traço por milímetro, do zero (a 2,5 mm da ponta) até 2,5 mm antes da
 * outra ponta. Como o comprimento anda de 0,5 em 0,5 cm, a escala sempre
 * termina num traço de meio centímetro ou de centímetro.
 */
export function marcacoesEscala(comprimentoMM, larguraMarca = PADROES_REGUA.larguraMarca) {
  const total = Math.round(comprimentoMM - 2 * MARGEM_ESCALA); // em mm
  const tracos = [];
  const numeros = [];
  for (let i = 0; i <= total; i++) {
    const x = MARGEM_ESCALA + i;
    const tipo = i % 10 === 0 ? 'longa' : (i % 5 === 0 ? 'media' : 'curta');
    const comprimento = tipo === 'longa' ? MARCA_LONGA : (tipo === 'media' ? MARCA_MEDIA : MARCA_CURTA);
    tracos.push({ x, tipo, comprimento, largura: larguraMarca });
    if (tipo === 'longa') numeros.push({ x, valor: String(i / 10), yTopo: MARCA_LONGA + VAO_NUMERO, altura: ALTURA_NUMERO });
  }
  return {
    tracos,
    numeros,
    // Linha que separa a escala da área dos recortes, de ponta a ponta da escala.
    linha: { x0: MARGEM_ESCALA, x1: MARGEM_ESCALA + total, y: ALTURA_FAIXA, largura: larguraMarca },
    totalMM: total
  };
}

/**
 * Onde fica o texto do verso: na faixa da escala de cima (que nunca tem
 * recortes), ou na de baixo, ou no meio se não houver escala.
 * Retorna a caixa disponível { x, y, largura, altura } no sistema do quadro,
 * vista pela frente.
 */
export function caixaTextoVerso(m) {
  const largura = m.L - 2 * (MARGEM_ESCALA + 0.5);
  if (m.escalaSuperior) return { x: MARGEM_ESCALA + 0.5, y: 1, largura, altura: Math.min(3.2, ALTURA_FAIXA - 2) };
  if (m.escalaInferior) return { x: MARGEM_ESCALA + 0.5, y: m.W - ALTURA_FAIXA + 1, largura, altura: Math.min(3.2, ALTURA_FAIXA - 2) };
  return { x: MARGEM_ESCALA + 0.5, y: m.W / 2 - 1.6, largura, altura: 3.2 };
}

/** Caixa (sem rotação) que contém um elemento girado: { x0, y0, x1, y1 }. */
export function caixaElemento({ x, y, w, h, rot = 0 }) {
  const a = (rot * Math.PI) / 180;
  const c = Math.abs(Math.cos(a)); const s = Math.abs(Math.sin(a));
  const hw = (w * c + h * s) / 2; const hh = (w * s + h * c) / 2;
  return { x0: x - hw, y0: y - hh, x1: x + hw, y1: y + hh };
}

/** O elemento passa da área útil (escalas e bordas)? */
export function foraDaArea(elemento, area) {
  const b = caixaElemento(elemento);
  const tol = 0.01;
  return b.x0 < area.x - tol || b.y0 < area.y - tol
    || b.x1 > area.x + area.largura + tol || b.y1 > area.y + area.altura + tol;
}
