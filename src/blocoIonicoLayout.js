// ============================================================================
// MEDIDAS E LAYOUT DOS BLOCOS IÔNICOS (sem dependência de navegador)
//
// Regras que todo bloco segue, para que as peças de um mesmo kit sempre
// combinem entre si:
// - A PEÇA INTEIRA mede exatamente "largura" (X) x "altura x carga" (Y) x
//   "espessura" (Z), seja cátion ou ânion. O pino do cátion está incluído na
//   largura (até a versão 3.13 ele era somado por fora).
// - Cátion: um pino por carga, saindo da face direita, com exatamente
//   "larguraEncaixe" x "alturaEncaixe". O corpo mede, em X,
//   largura - larguraEncaixe.
// - Ânion: um rasgo por carga na face esquerda, com o tamanho do pino mais a
//   folga (em Y e na profundidade). O corpo mede, em X, "largura".
// - Encaixados (mesma carga), cátion + ânion medem 2 x largura - larguraEncaixe,
//   porque o pino entra no rasgo.
// - Pinos e rasgos ficam centralizados em cada faixa de carga.
// - Texto e Braille ficam centralizados na área livre da face de cima (fora
//   do rasgo do ânion), com margem fixa até as bordas.
// ============================================================================

export const PADROES_BLOCO_IONICO = {
  largura: 60.0, // peça inteira, com o pino do cátion
  altura: 25.0,
  espessura: 5.0,
  larguraEncaixe: 9.1,
  alturaEncaixe: 11.0,
  folgaEncaixe: 0.15,
  tamanhoTexto: 8.0,
  profundidadeVerso: 0.65 // Profundidade do texto gravado no verso (mm)
};

export const MARGEM_CONTEUDO = 2.5;   // Distância mínima do texto/Braille até as bordas (mm)
export const PAREDE_MINIMA = 1.5;     // Material mínimo acima/abaixo de cada pino/rasgo (mm)
export const PAREDE_MINIMA_VERSO = 0.6;  // Material mínimo entre a gravação do verso e a face de cima (mm)
export const ESPACO_TEXTO_BRAILLE = 3.0; // Espaço vertical entre o texto e a linha Braille (mm)

// Mesmas medidas Braille do Gerador Braille: as da norma (Normas Técnicas para
// a Produção de Textos em Braille, Apêndice D / ABNT NBR 9050).
export const BRAILLE_IONICO = {
  alturaPonto: 0.65,
  diametroPonto: 2.0,
  distPontos: 2.7,
  distCelas: 6.6,
  distLinhas: 10.8
};

const num = (v, padrao) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : padrao;
};

/**
 * Converte o sinal de carga digitado sem sobrescrito no fim da fórmula
 * (ex.: "H+", "Cl-") no sinal sobrescrito, para que saia pequeno e elevado
 * como numa fórmula escrita. Dígitos não são alterados (ex.: "NH4+" fica
 * NH4⁺), porque não dá para saber se são índice ou carga.
 */
export function normalizarFormulaIonica(formula) {
  const limpa = String(formula ?? '').replace(/[\r\n]+/g, ' ').trim();
  return limpa
    .replace(/([+-]+)$/, (sinais) => sinais.replace(/\+/g, '⁺').replace(/-/g, '⁻'))
    // Carga escrita com o sinal antes do número (⁻², ⁺³) vira número e sinal
    // (²⁻, ³⁺), a forma usada na escrita química.
    .replace(/([⁺⁻])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (_, sinal, numero) => numero + sinal);
}

/** Largura e altura (mm) do Braille com `numCelas` celas por linha. */
export function medidasBraille(numCelas, numLinhas = 1) {
  if (!numCelas) return { largura: 0, altura: 0 };
  const { diametroPonto, distPontos, distCelas, distLinhas } = BRAILLE_IONICO;
  return {
    largura: (numCelas - 1) * distCelas + distPontos + diametroPonto,
    altura: (numLinhas - 1) * distLinhas + 2 * distPontos + diametroPonto
  };
}

/**
 * Divide o Braille em linhas que cabem na largura livre do bloco (ex.: SO₄²⁻
 * num ânion). Só quebra entre elementos ou antes da carga: o sinal de
 * maiúscula, o índice e a carga nunca se separam do que acompanham.
 */
export function quebrarBrailleIonico(celas, larguraLivre) {
  const { diametroPonto, distPontos, distCelas } = BRAILLE_IONICO;
  const maxCelas = Math.floor((larguraLivre + 1e-3 - distPontos - diametroPonto) / distCelas) + 1;
  if (celas.length <= maxCelas) return [celas];

  const blocos = [];
  let naCarga = false;
  let depoisDeMaiuscula = false;
  celas.forEach(c => {
    const d = c.description || '';
    const continua = naCarga || depoisDeMaiuscula || d.startsWith('Índice');
    if (blocos.length && continua) blocos[blocos.length - 1].push(c); else blocos.push([c]);
    if (d === 'Indicador de carga') naCarga = true;
    depoisDeMaiuscula = d === 'Maiúscula';
  });

  const linhas = [[]];
  blocos.forEach(b => {
    const atual = linhas[linhas.length - 1];
    if (atual.length && atual.length + b.length > maxCelas) linhas.push([...b]); else atual.push(...b);
  });
  return linhas;
}

/**
 * Calcula todas as medidas do bloco a partir dos parâmetros da tela e
 * verifica se elas formam uma peça imprimível. Não gera geometria.
 */
export function calcularMedidasBlocoIonico(params = {}) {
  const P = PADROES_BLOCO_IONICO;
  const tipo = params.tipo === 'anion' ? 'anion' : 'cation';
  const cargas = Math.min(Math.max(Math.round(num(params.valencia, 1)), 1), 4);
  const largura = num(params.largura, P.largura);
  const altura = num(params.altura, P.altura);
  const espessura = num(params.espessura, P.espessura);
  const larguraEncaixe = num(params.larguraEncaixe, P.larguraEncaixe);
  const alturaEncaixe = num(params.alturaEncaixe, P.alturaEncaixe);
  const folga = Math.max(0, num(params.folgaEncaixe, P.folgaEncaixe));

  const alturaTotal = altura * cargas;
  // O pino do cátion faz parte da largura: o corpo é o que sobra.
  const larguraCorpo = tipo === 'cation' ? largura - larguraEncaixe : largura;
  const erros = [];

  if (alturaEncaixe + folga > altura - 2 * PAREDE_MINIMA) {
    erros.push(`A altura do encaixe (${alturaEncaixe} mm + folga) precisa ser no máximo ${(altura - 2 * PAREDE_MINIMA - folga).toFixed(1)} mm para sobrar ${PAREDE_MINIMA} mm de parede acima e abaixo. Diminua o encaixe ou aumente a altura da base.`);
  }
  if (larguraEncaixe + folga > largura / 2) {
    erros.push(`A largura do encaixe (${larguraEncaixe} mm) precisa ser no máximo metade da largura da base (${(largura / 2 - folga).toFixed(1)} mm).`);
  }

  // Área livre da face de cima, já descontando o rasgo do ânion e as margens.
  const inicioLivre = tipo === 'anion' ? larguraEncaixe + folga : 0;
  const area = {
    x0: inicioLivre + MARGEM_CONTEUDO,
    x1: larguraCorpo - MARGEM_CONTEUDO,
    y0: MARGEM_CONTEUDO,
    y1: alturaTotal - MARGEM_CONTEUDO
  };
  area.largura = Math.max(area.x1 - area.x0, 0);
  area.altura = Math.max(area.y1 - area.y0, 0);

  // Centros (Y) de cada pino/rasgo: um por faixa de carga.
  const centrosEncaixes = Array.from({ length: cargas }, (_, i) => i * altura + altura / 2);

  return {
    tipo, cargas, largura, altura, espessura, larguraEncaixe, alturaEncaixe, folga,
    alturaTotal,
    larguraCorpo,
    larguraPar: 2 * largura - larguraEncaixe, // cátion + ânion encaixados
    rasgo: { largura: larguraEncaixe + folga, altura: alturaEncaixe + folga },
    centrosEncaixes,
    area,
    erros
  };
}

/**
 * Posiciona o texto e a linha Braille, empilhados e centralizados na área
 * livre. Recebe as medidas (mm) do texto já gerado e da linha Braille.
 * Devolve o fator para reduzir o texto quando ele não cabe (1 = cabe) e o
 * canto inferior esquerdo de cada um.
 * `centralizado`: texto e Braille ficam os dois no centro, um sobre o outro
 * (o texto é plano, nivelado com a face), como no Gerador Braille.
 */
export function posicionarConteudoIonico(area, texto, braille, centralizado = false) {
  const temTexto = texto && texto.largura > 0 && texto.altura > 0;
  const temBraille = braille && braille.largura > 0;
  const erros = [];

  // Tolerância de 0,001 mm para erros de arredondamento.
  if (temBraille && braille.largura > area.largura + 1e-3) {
    const falta = Math.ceil((braille.largura - area.largura) * 10) / 10;
    erros.push(`A escrita Braille (${braille.largura.toFixed(1)} mm, na medida da norma) não cabe na largura livre do bloco (${area.largura.toFixed(1)} mm). Aumente a largura da base em pelo menos ${falta.toFixed(1)} mm.`);
  }
  if (temBraille && braille.altura > area.altura + 1e-3) {
    erros.push(`A escrita Braille precisa de mais de uma linha (${braille.altura.toFixed(1)} mm) e não cabe na altura livre do bloco (${area.altura.toFixed(1)} mm). Aumente a largura ou a altura da base.`);
  }
  const alturaParaTexto = area.altura - (temBraille && !centralizado ? braille.altura + ESPACO_TEXTO_BRAILLE : 0);
  if (temTexto && alturaParaTexto <= 0 && !erros.length) {
    erros.push('Não sobra altura para o texto junto com o Braille. Escolha o Braille centralizado ou aumente a altura da base.');
  }

  let reducao = 1;
  if (temTexto && alturaParaTexto > 0) {
    reducao = Math.min(1, area.largura / texto.largura, alturaParaTexto / texto.altura);
  }
  const larguraTexto = temTexto ? texto.largura * reducao : 0;
  const alturaTexto = temTexto ? texto.altura * reducao : 0;

  const centroY = (area.y0 + area.y1) / 2;
  const centroX = (area.x0 + area.x1) / 2;
  if (centralizado) {
    return {
      reducao,
      erros,
      braille: temBraille ? { x: centroX - braille.largura / 2, y: centroY - braille.altura / 2 } : null,
      texto: temTexto ? { x: centroX - larguraTexto / 2, y: centroY - alturaTexto / 2, largura: larguraTexto, altura: alturaTexto } : null
    };
  }

  const alturaGrupo = alturaTexto + (temBraille ? braille.altura + (temTexto ? ESPACO_TEXTO_BRAILLE : 0) : 0);
  const baseGrupo = centroY - alturaGrupo / 2;

  return {
    reducao,
    erros,
    // Braille embaixo, texto em cima (lê-se a fórmula e logo abaixo o Braille).
    braille: temBraille ? { x: centroX - braille.largura / 2, y: baseGrupo } : null,
    texto: temTexto ? {
      x: centroX - larguraTexto / 2,
      y: baseGrupo + (temBraille ? braille.altura + ESPACO_TEXTO_BRAILLE : 0),
      largura: larguraTexto,
      altura: alturaTexto
    } : null
  };
}
