// Peças e movimento do dado radioativo (sem React, para poder testar).
//
// As malhas saem do 3MF de impressão por scripts/extrair-dados-radioativos.py.
// Eixos da peça plana, como na mesa da impressora: X e Y no plano, Z para cima,
// face de fora do dado em Z = 0. O centro da peça plana fica na origem.

export const LADO = 12.25 * 1.0204; // mm, face do dado impresso
// A dobradiça é uma película de 0,18 mm: a dobra acontece no topo dela, e as
// faces vizinhas ficam encostadas em vez de uma entrar na outra.
const PELICULA = 0.18;
const MONTADO = LADO + 2 * PELICULA; // mm, aresta do dado fechado
const MEIA_VOLTA = Math.PI;

// Cores dos filamentos no 3MF multicor. O símbolo branco no roxo segue os dados impressos.
export const TIPOS_DE_DADO = [
  { faces: 1, nomeCor: 'laranja', cor: '#FF8000', simbolo: '#141414', marcadas: ['base'] },
  { faces: 2, nomeCor: 'azul', cor: '#76D9F4', simbolo: '#141414', marcadas: ['base', 'tampa'] },
  { faces: 3, nomeCor: 'verde', cor: '#00AE00', simbolo: '#141414', marcadas: ['base', 'tampa', 'fundo'] },
  { faces: 4, nomeCor: 'roxo', cor: '#8000FF', simbolo: '#FFFFFF', marcadas: ['base', 'tampa', 'fundo', 'esquerda'] },
  { faces: 5, nomeCor: 'amarelo', cor: '#F3CF01', simbolo: '#141414', marcadas: ['base', 'tampa', 'fundo', 'esquerda', 'direita'] },
];

// Dobradiças: ponto por onde passa o eixo e sentido da dobra (1 ou -1).
// A tampa é presa à face da frente, então dobra junto com ela.
export const DOBRADICAS = {
  fundo: { pivo: [0, LADO, PELICULA], eixo: 'x', sentido: 1 },
  esquerda: { pivo: [-LADO / 2, 0, PELICULA], eixo: 'y', sentido: 1 },
  direita: { pivo: [LADO / 2, 0, PELICULA], eixo: 'y', sentido: -1 },
  frente: { pivo: [0, 0, PELICULA], eixo: 'x', sentido: -1 },
  tampa: { pivo: [0, -LADO, PELICULA], eixo: 'x', sentido: -1 },
};

export const PASSOS = [
  'Peça como sai da impressora: aberta, com os símbolos virados para a mesa.',
  'Dobre as quatro laterais para cima.',
  'Dobre a tampa sobre o dado.',
  'Pressione a tampa até as travas encaixarem.',
  'Dado montado.',
];

const trecho = (p, inicio, fim) => {
  const t = Math.min(1, Math.max(0, (p - inicio) / (fim - inicio)));
  return t * t * (3 - 2 * t);
};

/**
 * Posição das partes em um instante da montagem.
 * @param {number} p 0 = peça plana, 1 = dado montado
 * @param {number} virada 0 a 1: meia volta extra pedida no botão "Virar"
 */
export function poseDaMontagem(p, virada = 0) {
  const laterais = trecho(p, 0.02, 0.4) * (Math.PI / 2);
  const tampa = (trecho(p, 0.4, 0.66) * 0.86 + trecho(p, 0.72, 0.8) * 0.14) * (Math.PI / 2);
  // No fim o dado vira, para mostrar os símbolos que ficaram embaixo.
  const giro = (trecho(p, 0.84, 1) + virada) * MEIA_VOLTA;
  const fechado = trecho(p, 0, 0.66);
  const seno = Math.abs(Math.sin(giro)); const cosseno = Math.abs(Math.cos(giro));
  const mistura = (a, b) => a + (b - a) * fechado;
  return {
    laterais,
    tampa,
    giro,
    fechado,
    // Centro do conjunto na peça e altura dele sobre a mesa, para nunca atravessá-la.
    centro: [0, mistura(0, LADO / 2), mistura(LADO / 4, MONTADO / 2)],
    altura: mistura(2 * LADO, MONTADO / 2) * seno + mistura(LADO / 4, MONTADO / 2) * cosseno,
  };
}

export function passoDaMontagem(p) {
  if (p <= 0) return 0;
  if (p < 0.4) return 1;
  if (p < 0.69) return 2;
  if (p < 0.84) return 3;
  return 4;
}

/** Aplica uma pose (poseDaMontagem) aos grupos do Three.js criados em DadoMontavel.jsx. */
export function aplicarPose(raiz, pose) {
  if (!raiz) return;
  Object.entries(DOBRADICAS).forEach(([nome, { eixo, sentido }]) => {
    raiz.getObjectByName(nome).rotation[eixo] = sentido * (nome === 'tampa' ? pose.tampa : pose.laterais);
  });
  // A peça tem Z para cima; a cena, Y. O giro é em torno do centro do conjunto.
  raiz.getObjectByName('conjunto').position.set(-pose.centro[0], -pose.centro[1], -pose.centro[2]);
  raiz.rotation.x = -Math.PI / 2 + pose.giro;
  raiz.position.y = pose.altura;
}

/** Lê o binário do script de extração: { 'base-lisa': { posicoes, corpo, simbolo } } em mm. */
export function lerPecas(buffer) {
  const tamanho = new DataView(buffer).getUint32(0, true);
  const { escala, malhas } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, tamanho)));
  let inicio = 4 + tamanho;
  return Object.fromEntries(malhas.map(({ nome, vertices, corpo, simbolo }) => {
    const posicoes = Float32Array.from(new Int16Array(buffer, inicio, vertices * 3), v => v * escala);
    const indices = new Uint16Array(buffer, inicio + vertices * 6, (corpo + simbolo) * 3);
    inicio += Math.ceil((vertices * 6 + (corpo + simbolo) * 6) / 4) * 4;
    return [nome, { posicoes, corpo: indices.slice(0, corpo * 3), simbolo: indices.slice(corpo * 3) }];
  }));
}
