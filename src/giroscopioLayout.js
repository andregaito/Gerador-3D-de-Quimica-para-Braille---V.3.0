// ============================================================================
// MEDIDAS DO GIROSCÓPIO ATÔMICO (sem dependência de navegador)
//
// O giroscópio é impresso de uma vez só, já montado (print-in-place):
// - No centro fica o NÚCLEO, um disco com o símbolo, o número atômico e a
//   massa atômica em relevo na face de cima.
// - Em volta, um ANEL por camada eletrônica preenchida (K, L, M, N, O, P, Q),
//   com uma bolinha em relevo por elétron na face de cima.
// - Cada peça gira dentro da peça de fora presa por dois pinos cônicos. Os
//   eixos se alternam (X, Y, X, ...), como num giroscópio de verdade.
// - As faces de dentro e de fora das peças são trechos de esferas com o mesmo
//   centro: a folga entre duas peças é sempre a mesma em qualquer ângulo, por
//   isso cada anel dá a volta completa dentro do anel de fora sem enroscar.
// ============================================================================

export const CAMADAS = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

// Máximo de elétrons por camada usado no ensino (K 2, L 8, M 18, N 32,
// O 32, P 18, Q 8). Cobre todos os 118 elementos conhecidos.
export const MAX_ELETRONS_CAMADA = [2, 8, 18, 32, 32, 18, 8];

export const PADROES_GIROSCOPIO = {
  raioNucleo: 12.0,        // Raio do disco central (mm)
  larguraAnel: 4.0,        // Largura de cada anel, de dentro para fora (mm)
  folga: 0.5,              // Vão entre uma peça e a próxima (mm)
  espessura: 5.0,          // Altura de todas as peças (mm)
  diametroEletron: 2.4,    // Diâmetro da bolinha de cada elétron (mm)
  tamanhoSimbolo: 7.0,     // Altura da maiúscula do símbolo (mm)
  tamanhoMassa: 2.8,       // Altura dos algarismos da massa atômica (mm)
  espessuraTexto: 0.8      // Altura do relevo do texto (mm)
};

export const FOLGA_PINO = 0.35;      // Folga entre o pino cônico e o furo (mm, medida na perpendicular)
export const PONTA_PINO = 0.3;       // Raio da ponta achatada do pino (mm)
export const PAREDE_PINO = 1.0;      // Material mínimo acima e abaixo do furo do pino, em peças de 7 mm ou mais (mm)
export const PAREDE_PINO_FINA = 0.6; // O mesmo, em peças de até 5 mm (3 camadas de 0,2 mm)
// Furo de chaveiro: um toro subtraído da borda do último anel. Vira um túnel
// curvo com duas bocas, por onde passa a argolinha de metal da corrente.
export const DIAMETRO_FURO_CHAVEIRO = 2.5; // Diâmetro do túnel (mm)
export const RAIO_CURVA_CHAVEIRO = 4.0;    // Do centro do toro ao centro do túnel (mm)
export const BORDA_CHAVEIRO = 1.8;         // Material entre o túnel e a borda de fora, onde a argola puxa (mm)
export const PAREDE_CHAVEIRO = 1.2;        // Material mínimo entre o túnel e a face de dentro do anel (mm)
export const MARGEM_TEXTO = 1.0;     // Distância mínima do texto até a borda do núcleo (mm)

// Peça fina: a parede do furo cede espaço para o pino entrar mais fundo e
// continuar prendendo as peças. De 5 a 7 mm, passa de uma medida à outra.
const paredePino = (espessura) => {
  const t = Math.min(Math.max((espessura - 5) / 2, 0), 1);
  return PAREDE_PINO_FINA + (PAREDE_PINO - PAREDE_PINO_FINA) * t;
};

const num = (v, padrao) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : padrao;
};

const SOBRESCRITOS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUBSCRITOS = '₀₁₂₃₄₅₆₇₈₉';

/**
 * Texto da linha de cima do núcleo: símbolo + número atômico.
 * posicao: 'sobrescrito' (H¹), 'subscrito-esquerda' (₁H) ou 'nenhum' (H).
 */
export function linhaSimbolo(simbolo, numeroAtomico, posicao = 'sobrescrito') {
  const s = String(simbolo ?? '').replace(/\s+/g, ' ').trim();
  const digitos = String(numeroAtomico ?? '').replace(/\D/g, '');
  if (!digitos || posicao === 'nenhum') return s;
  if (posicao === 'subscrito-esquerda') return [...digitos].map(d => SUBSCRITOS[d]).join('') + s;
  return s + [...digitos].map(d => SOBRESCRITOS[d]).join('');
}

/**
 * Massa atômica para mostrar no núcleo. `casas` = 'todas' mantém o valor da
 * IUPAC como publicado; um número arredonda para essa quantidade de casas
 * (sem cortar zeros: 4.002602 com 3 casas = 4.003). Valores entre colchetes
 * (número de massa, ex.: [97]) não mudam. `separador` é '.' ou ','.
 */
export function formatarMassa(massa, casas = 'todas', separador = '.') {
  const texto = String(massa ?? '').trim();
  if (!texto) return '';
  let saida = texto;
  if (casas !== 'todas' && !texto.startsWith('[')) {
    const n = parseFloat(texto);
    const c = parseInt(casas, 10);
    if (Number.isFinite(n) && Number.isFinite(c)) {
      const decimaisOriginais = (texto.split('.')[1] || '').length;
      saida = c >= decimaisOriginais ? texto : n.toFixed(c);
    }
  }
  return separador === ',' ? saida.replace('.', ',') : saida;
}

/** Ajusta a lista de elétrons: 7 inteiros, cada um entre 0 e o máximo da camada. */
export function normalizarCamadas(camadas = []) {
  return CAMADAS.map((_, i) => Math.min(Math.max(Math.round(num(camadas[i], 0)), 0), MAX_ELETRONS_CAMADA[i]));
}

/**
 * Calcula raios e posições de todas as peças e confere se formam um
 * giroscópio imprimível. Não gera geometria.
 *
 * params.camadas: elétrons em K..Q. params.numCamadas: quantas camadas usar
 * (1 a 7). Uma camada com 0 elétron não gera anel.
 */
export function calcularMedidasGiroscopio(params = {}) {
  const P = PADROES_GIROSCOPIO;
  const raioNucleo = num(params.raioNucleo, P.raioNucleo);
  const larguraAnel = num(params.larguraAnel, P.larguraAnel);
  const folga = Math.max(num(params.folga, P.folga), 0.1);
  const espessura = num(params.espessura, P.espessura);
  const diametroEletron = num(params.diametroEletron, P.diametroEletron);
  const numCamadas = Math.min(Math.max(Math.round(num(params.numCamadas, 7)), 1), 7);
  const eletrons = normalizarCamadas(params.camadas).slice(0, numCamadas);
  const meia = espessura / 2;
  const erros = [];

  // Peça 0 = núcleo; depois um anel por camada com elétrons.
  const pecas = [{ tipo: 'nucleo', raioInterno: 0, raioExterno: raioNucleo }];
  eletrons.forEach((n, i) => {
    if (n <= 0) return;
    const anterior = pecas[pecas.length - 1];
    const raioInterno = anterior.raioExterno + folga;
    pecas.push({ tipo: 'anel', camada: CAMADAS[i], eletrons: n, raioInterno, raioExterno: raioInterno + larguraAnel });
  });

  // Com o furo de chaveiro, o último anel alarga o necessário para o túnel caber.
  let furoChaveiro = null;
  if (params.furoChaveiro && pecas.length > 1) {
    const ultimo = pecas[pecas.length - 1];
    const larguraMinima = PAREDE_CHAVEIRO + DIAMETRO_FURO_CHAVEIRO + BORDA_CHAVEIRO;
    ultimo.raioExterno = ultimo.raioInterno + Math.max(larguraAnel, larguraMinima);
    furoChaveiro = {
      raioTubo: DIAMETRO_FURO_CHAVEIRO / 2,
      raioCurva: RAIO_CURVA_CHAVEIRO,
      // Centro do toro, no alto da peça (+Y) e à meia altura.
      y: ultimo.raioExterno - BORDA_CHAVEIRO - DIAMETRO_FURO_CHAVEIRO / 2 + RAIO_CURVA_CHAVEIRO,
      alargou: larguraAnel < larguraMinima
    };
    if (meia - furoChaveiro.raioTubo < 1) {
      erros.push(`A espessura de ${espessura} mm é fina demais para o furo de chaveiro. Use pelo menos ${(DIAMETRO_FURO_CHAVEIRO + 2).toFixed(1)} mm.`);
    }
  }

  if (pecas.length === 1) erros.push('Coloque pelo menos 1 elétron em alguma camada para gerar o giroscópio.');

  // Raio da face de cima (e de baixo) de cada peça: a esfera corta o topo.
  pecas.forEach((p) => {
    p.topoExterno = Math.sqrt(Math.max(p.raioExterno ** 2 - meia ** 2, 0));
    p.topoInterno = p.raioInterno > 0 ? Math.sqrt(Math.max(p.raioInterno ** 2 - meia ** 2, 0)) : 0;
  });

  if (raioNucleo <= meia + 2) {
    erros.push(`O raio do núcleo (${raioNucleo} mm) precisa ser maior que ${(meia + 2).toFixed(1)} mm para a espessura de ${espessura} mm.`);
  }

  // Pino cônico a 45° (imprime deitado sem suporte). O furo é o mesmo cone
  // afastado pela folga do pino.
  const folgaFuro = FOLGA_PINO * Math.SQRT2;
  const profundidadePino = Math.min(1.8, larguraAnel * 0.45, raioNucleo * 0.3, meia - paredePino(espessura) - PONTA_PINO - folgaFuro);
  if (profundidadePino < 0.8) {
    erros.push(`A espessura de ${espessura} mm é fina demais para os pinos que seguram as peças. Use pelo menos ${(2 * (0.8 + PAREDE_PINO_FINA + PONTA_PINO + folgaFuro)).toFixed(1)} mm.`);
  }
  const raioPinoNaParede = PONTA_PINO + folga + profundidadePino;
  if (raioPinoNaParede > meia - 0.4) {
    erros.push(`A folga de ${folga} mm é grande demais para a espessura de ${espessura} mm: o pino não cabe na parede do anel. Diminua a folga ou aumente a espessura.`);
  }

  // Elétrons: bolinhas no meio da face de cima de cada anel.
  const raioEletron = diametroEletron / 2;
  pecas.forEach((p, k) => {
    if (p.tipo !== 'anel') return;
    const larguraTopo = p.topoExterno - p.topoInterno;
    p.raioEletrons = (p.topoInterno + p.topoExterno) / 2;
    if (diametroEletron > larguraTopo - 0.6) {
      erros.push(`A bolinha do elétron (${diametroEletron} mm) não cabe na face de cima do anel ${p.camada} (${larguraTopo.toFixed(1)} mm). Diminua a bolinha ou alargue os anéis.`);
    }
    const passo = 2 * Math.PI * p.raioEletrons / p.eletrons;
    if (p.eletrons > 1 && passo < diametroEletron + 0.5) {
      erros.push(`Os ${p.eletrons} elétrons da camada ${p.camada} não cabem lado a lado no anel. Diminua a bolinha ou aumente o raio do núcleo.`);
    }
    // Ao girar, a bolinha precisa passar por dentro do anel de fora.
    const alcance = Math.hypot(p.raioEletrons, meia) + raioEletron;
    if (alcance > p.raioExterno + folga * 0.5) {
      erros.push(`A bolinha do elétron da camada ${p.camada} raspa no anel de fora ao girar. Diminua a bolinha ou aumente a espessura.`);
    }
    // Eixo dos pinos que prendem esta peça à de dentro (alternando X e Y).
    p.eixo = (k - 1) % 2 === 0 ? 'x' : 'y';
  });

  // Área do texto: um círculo no centro do núcleo, com margem até a borda e
  // espaço para o relevo do texto girar por dentro do primeiro anel.
  const nucleo = pecas[0];
  const alturaRelevo = Math.max(num(params.espessuraTexto, P.espessuraTexto), 0);
  const limiteGiro = Math.sqrt(Math.max((raioNucleo + folga * 0.5) ** 2 - (meia + alturaRelevo) ** 2, 0));
  const raioTexto = Math.max(Math.min(nucleo.topoExterno - MARGEM_TEXTO, limiteGiro - MARGEM_TEXTO), 0);

  const ultima = pecas[pecas.length - 1];
  return {
    pecas,
    eletrons,
    numCamadas,
    raioNucleo, larguraAnel, folga, espessura, diametroEletron,
    profundidadePino, folgaFuro,
    raioTexto,
    furoChaveiro,
    diametroTotal: 2 * ultima.raioExterno,
    erros
  };
}

/**
 * Encaixa as duas linhas de texto (símbolo e massa) no círculo do núcleo.
 * Recebe largura/altura (mm) de cada linha no tamanho pedido e o espaço
 * entre elas. Devolve o fator de redução (1 = cabe) e o canto inferior
 * esquerdo de cada linha, com o grupo centralizado em (0, 0).
 */
export function posicionarTextoNucleo(raioTexto, simbolo, massa, espaco) {
  const temS = simbolo && simbolo.largura > 0;
  const temM = massa && massa.largura > 0;
  if (!temS && !temM) return { reducao: 1, simbolo: null, massa: null };
  const largura = Math.max(temS ? simbolo.largura : 0, temM ? massa.largura : 0);
  const altura = (temS ? simbolo.altura : 0) + (temM ? massa.altura : 0) + (temS && temM ? espaco : 0);
  // O retângulo do grupo precisa caber dentro do círculo.
  const meiaDiagonal = Math.hypot(largura / 2, altura / 2);
  const reducao = Math.min(1, raioTexto / meiaDiagonal);

  const alturaFinal = altura * reducao;
  const topo = alturaFinal / 2;
  const sim = temS ? {
    x: -simbolo.largura * reducao / 2,
    y: topo - simbolo.altura * reducao
  } : null;
  const mas = temM ? {
    x: -massa.largura * reducao / 2,
    y: -alturaFinal / 2
  } : null;
  return { reducao, simbolo: sim, massa: mas };
}
