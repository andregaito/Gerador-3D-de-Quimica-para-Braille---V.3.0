import { describe, expect, test } from 'vitest';
import { angulosDoGiro, avancarGiro, giroParado, giroTerminou, iniciarGiro, pararGiro } from '../gerador3d/pecasMoveis';

const PASSO = 1 / 60;
const ateOFim = (giro) => {
  let segundos = 0;
  while (!giroTerminou(giro) && segundos < 20) {
    giro = avancarGiro(giro, PASSO);
    segundos += PASSO;
  }
  return { giro, segundos };
};

describe('Giro dos anéis no visualizador', () => {
  test('dura de 5 a 8 segundos, todas as peças giram e terminam no mesmo plano', () => {
    const { giro, segundos } = ateOFim(iniciarGiro(giroParado(4)));
    expect(segundos).toBeGreaterThan(5);
    expect(segundos).toBeLessThan(8);
    expect(giro.ate.map(a => a / (2 * Math.PI))).toEqual([2, -3, 2, -1]);
  });

  test('parar no meio endireita os anéis, e dá para girar de novo sem salto', () => {
    let giro = iniciarGiro(giroParado(3));
    for (let i = 0; i < 180; i++) giro = avancarGiro(giro, PASSO);
    const parando = pararGiro(giro);
    expect(angulosDoGiro(parando)).toEqual(angulosDoGiro(giro));
    expect(ateOFim(parando).segundos).toBeLessThan(1.5);

    const meio = avancarGiro(parando, 0.2);
    angulosDoGiro(iniciarGiro(meio)).forEach((a, k) => expect(Math.cos(a)).toBeCloseTo(Math.cos(angulosDoGiro(meio)[k]), 6));
  });

  test('com menos movimento, cada peça dá uma volta só', () => {
    expect(iniciarGiro(giroParado(3), true).ate.map(a => Math.abs(a) / (2 * Math.PI))).toEqual([1, 1, 1]);
  });
});
