import { describe, expect, test } from 'vitest';
import { measurements, primitives, transforms } from '@jscad/modeling';
import { aplicarTexto, extrudarLacos, montarPlaca } from '../gerador3d/montagem';
import { malhaIndexada } from '../gerador3d/partes';
import { arestasAbertas } from './malha';

const quadrado = (x, y, lado) => [[x, y], [x + lado, y], [x + lado, y + lado], [x, y + lado]];
const furo = (...args) => quadrado(...args).reverse();
// Um "alvo": letra com miolo vazado e uma ilha dentro do miolo (como o "@").
const alvo = (x, y) => [quadrado(x, y, 6), furo(x + 1, y + 1, 4), quadrado(x + 2, y + 2, 2)];
const AREA_ALVO = 36 - 16 + 4;
const volume = measurements.measureVolume;
const conferir = (g, esperado) => {
  expect(arestasAbertas(malhaIndexada(g))).toBe(0);
  expect(volume(g)).toBeCloseTo(esperado, 3);
};

describe('montagem direta da peça', () => {
  const contorno = [[0, 0], [20, 0], [20, 10], [0, 10]];

  test('texto com furo e ilha: extrudado, gravado e em relevo, sempre fechado', () => {
    conferir(extrudarLacos(alvo(0, 0), 1, 3), AREA_ALVO * 2);
    conferir(montarPlaca({ contorno, espessura: 5, frente: { lacos: alvo(2, 2), z: 4 }, verso: { lacos: alvo(10, 2), z: 0.5 } }), 1000 - AREA_ALVO * 1.5);
    conferir(montarPlaca({ contorno, espessura: 5, frente: { lacos: alvo(2, 2), z: 6 }, verso: { lacos: alvo(10, 2), z: -0.5 } }), 1000 + AREA_ALVO * 1.5);
  });

  test('forma que se cruza não é montada (quem chama usa os cortes 3D)', () => {
    expect(montarPlaca({ contorno, espessura: 5, frente: { lacos: [[[2, 2], [8, 8], [8, 2], [2, 7]]], z: 4 } })).toBeNull();
  });

  test('texto numa face de um sólido pronto, só se couber inteiro nela', () => {
    const bloco = transforms.translate([10, 5, 2.5], primitives.cuboid({ size: [20, 10, 5] }));
    conferir(aplicarTexto(bloco, { lacos: alvo(2, 2), z: 5, zTexto: 6, paraCima: true }), 1000 + AREA_ALVO);
    conferir(aplicarTexto(bloco, { lacos: alvo(2, 2), z: 0, zTexto: 1, paraCima: false }), 1000 - AREA_ALVO);
    expect(aplicarTexto(bloco, { lacos: alvo(16, 2), z: 5, zTexto: 6, paraCima: true })).toBeNull(); // passa da beirada
    expect(aplicarTexto(bloco, { lacos: alvo(30, 2), z: 5, zTexto: 6, paraCima: true })).toBeNull(); // fora da peça
    const vazado = montarPlaca({ contorno, espessura: 5, frente: { lacos: [quadrado(3, 3, 4)], z: 1 } });
    expect(aplicarTexto(vazado, { lacos: [quadrado(4, 4, 1)], z: 5, zTexto: 6, paraCima: true })).toBeNull(); // no vazio
    expect(aplicarTexto(vazado, { lacos: [quadrado(2, 2, 6)], z: 5, zTexto: 6, paraCima: true })).toBeNull(); // em volta do vazio
  });
});
