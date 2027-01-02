/**
 * Giro dos anéis do giroscópio no visualizador.
 *
 * A malha vem inteira, num arquivo só. Aqui cada triângulo recebe o número da
 * peça móvel a que pertence (0 = núcleo, 1 = primeiro anel...), sem mudar a
 * malha nem os arquivos baixados.
 */

/**
 * Número da peça móvel de cada triângulo. Pedaços ligados da malha ficam
 * juntos, e o raio máximo de cada pedaço (a partir do centro comum das
 * esferas, em [0, 0, altura]) diz a qual peça ele pertence. O pino entra na
 * peça de dentro, mas está ligado ao anel dele, e por isso vai com o anel.
 */
export function pecaDosTriangulos({ vertices, indices }, { raios, folga, altura }) {
  const pai = Uint32Array.from({ length: vertices.length / 3 }, (_, i) => i);
  const raiz = (i) => {
    while (pai[i] !== i) { pai[i] = pai[pai[i]]; i = pai[i]; }
    return i;
  };
  for (let t = 0; t < indices.length; t += 3) {
    const a = raiz(indices[t]);
    pai[raiz(indices[t + 1])] = a;
    pai[raiz(indices[t + 2])] = a;
  }
  const alcance = new Float32Array(pai.length);
  for (let i = 0; i < pai.length; i++) {
    const r = raiz(i);
    alcance[r] = Math.max(alcance[r], Math.hypot(vertices[i * 3], vertices[i * 3 + 1], vertices[i * 3 + 2] - altura));
  }
  // As bolinhas e o texto passam no máximo meia folga da borda da peça (giroscopioLayout.js).
  return Uint8Array.from({ length: indices.length / 3 }, (_, t) => {
    const k = raios.findIndex(r => alcance[raiz(indices[t * 3])] <= r + folga * 0.5 + 0.01);
    return k < 0 ? raios.length - 1 : k;
  });
}

const VOLTA = 2 * Math.PI;
export const DURACAO_GIRO = 7;  // segundos
const DURACAO_PARADA = 0.8;     // para endireitar os anéis quando a pessoa manda parar

const suave = (t) => t * t * (3 - 2 * t);

/** Giro parado: todas as peças no mesmo plano, como saem da impressora. */
export const giroParado = (total) => ({ t: 1, duracao: DURACAO_GIRO, de: Array(total).fill(0), ate: Array(total).fill(0) });

export const giroTerminou = (giro) => giro.t >= 1;
export const avancarGiro = (giro, dt) => ({ ...giro, t: Math.min(1, giro.t + dt / giro.duracao) });

/** Ângulo atual de cada peça em relação à peça de fora (radianos). */
export const angulosDoGiro = ({ t, de, ate }) => de.map((a, k) => a + (ate[k] - a) * suave(t));

/**
 * Começa o giro: cada peça dá voltas inteiras em torno dos pinos que a prendem
 * ao anel de fora, em sentidos e ritmos alternados. O anel de fora dá uma volta só.
 * Com `calmo` (quem pediu menos movimento ao sistema), todas dão uma volta.
 */
export const iniciarGiro = (giro, calmo = false) => {
  const de = angulosDoGiro(giro).map(a => a % VOLTA);
  const voltas = de.map((_, k) => (k === de.length - 1 || calmo ? 1 : 2 + (k % 2)) * (k % 2 ? -1 : 1));
  return { t: 0, duracao: DURACAO_GIRO, de, ate: voltas.map(v => v * VOLTA) };
};

/** Para no meio: cada peça vai para a volta inteira mais próxima. */
export const pararGiro = (giro) => {
  if (giroTerminou(giro)) return giro;
  const de = angulosDoGiro(giro);
  return { t: 0, duracao: DURACAO_PARADA, de, ate: de.map(a => Math.round(a / VOLTA) * VOLTA) };
};
