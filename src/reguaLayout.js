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
  larguraMarca: { min: 0.3, max: 0.8, passo: 0.05 },
  profundidadeMarca: { min: 0.2, max: 1.5, passo: 0.05 },
  tracoCaneta: { min: 0.6, max: 3, passo: 0.1 },
  profundidadeVerso: { min: 0.2, max: 1.5, passo: 0.05 },
  moldura: { min: 0, max: 2, passo: 0.1 }
};

/**
 * Medidas do modelo base enviado pelo autor ("Modelo base reguas
 * quimicas.stl"): 9 x 6 cm, 1,8 mm, escala de 0 a 8 cm nas duas bordas com
 * marcações em relevo positivo (faixa rebaixada 0,55 mm e borda elevada).
 */
export const PADROES_REGUA = {
  comprimentoCm: 9,
  larguraCm: 6,
  espessura: 1.8,
  escalaSuperior: true,
  escalaInferior: true,
  relevoEscala: 'positivo',  // 'positivo': marcações em alto, faixa rebaixada | 'negativo': marcações gravadas
  moldura: 0.8,              // Borda elevada em volta da régua (só no relevo positivo)
  larguraMarca: 0.5,
  profundidadeMarca: 0.55,
  tracoCaneta: 1.2,
  profundidadeVerso: 0.5
};

/** Espessura dos traços vazados sugerida para cada instrumento de escrita. */
export const SUGESTOES_TRACO = [
  { id: 'caneta05', rotulo: 'Caneta 0,5 mm', valor: 1.0 },
  { id: 'caneta07', rotulo: 'Caneta 0,7 mm', valor: 1.2 },
  { id: 'caneta10', rotulo: 'Caneta 1,0 mm', valor: 1.6 },
  { id: 'lapis', rotulo: 'Lápis', valor: 2.0 }
];

// Desenho da escala (trena milimétrica), medido no modelo base do autor.
// Os comprimentos dos traços contam a partir da borda da régua.
export const MARGEM_ESCALA = 5;     // Do canto da régua até o zero (e do fim da escala até a outra ponta)
export const MARCA_CURTA = 2.95;    // Traço de cada milímetro
export const MARCA_MEDIA = 3.95;    // Traço de cada meio centímetro
export const MARCA_LONGA = 5.45;    // Traço de cada centímetro (com número)
export const ALTURA_NUMERO = 3.5;   // Altura dos números (mm)
export const VAO_NUMERO = 0.5;      // Entre a ponta do traço longo e o número
export const ALTURA_FAIXA = 10;     // Faixa da escala, da borda até a linha (ou degrau) que a separa
export const MARGEM_UTIL = 1;       // Folga entre a faixa da escala e a área dos recortes
export const MARGEM_LATERAL = 1;    // Folga entre as pontas da régua e a área dos recortes
export const RAIO_CANTO = 6;        // Cantos arredondados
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

  const relevoEscala = c.relevoEscala === 'negativo' ? 'negativo' : 'positivo';
  const moldura = relevoEscala === 'positivo'
    ? Math.min(LIMITES_REGUA.moldura.max, Math.max(0, parseFloat(c.moldura) || 0))
    : 0;
  const escalaSuperior = !!c.escalaSuperior;
  const escalaInferior = !!c.escalaInferior;
  const raio = Math.min(RAIO_CANTO, W / 4, L / 4);

  // Área útil para os recortes (entre as escalas, longe das bordas).
  // Sem uma das escalas, os cantos arredondados entram na área: afasta dos cantos.
  const semFaixa = !escalaSuperior || !escalaInferior;
  const bordaLivre = Math.max(MARGEM_LATERAL, moldura + 0.2, semFaixa ? raio * 0.6 : 0);
  const area = {
    x: bordaLivre,
    y: escalaSuperior ? ALTURA_FAIXA + MARGEM_UTIL : bordaLivre + 0.5,
    largura: L - 2 * bordaLivre
  };
  const yFim = escalaInferior ? W - ALTURA_FAIXA - MARGEM_UTIL : W - bordaLivre - 0.5;
  area.altura = arred(yFim - area.y);

  const erros = [];
  if (area.altura < 4) {
    erros.push(`Com ${String(W / 10).replace('.', ',')} cm de largura não sobra espaço para os recortes entre as escalas. Aumente a largura ou desligue uma das escalas.`);
  }

  return {
    L, W, espessura, raio, larguraMarca, tracoCaneta,
    profundidadeMarca, profundidadeVerso,
    relevoEscala, moldura,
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
  const x = Math.max(MARGEM_ESCALA, m.raio) + 0.5;
  const largura = m.L - 2 * x;
  const altura = 3.5;
  if (m.escalaSuperior) return { x, y: (ALTURA_FAIXA - altura) / 2, largura, altura };
  if (m.escalaInferior) return { x, y: m.W - (ALTURA_FAIXA + altura) / 2, largura, altura };
  return { x, y: m.W / 2 - altura / 2, largura, altura };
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
