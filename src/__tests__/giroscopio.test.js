import { describe, expect, test } from 'vitest';
import { booleans, measurements, primitives, transforms } from '@jscad/modeling';

const { cylinder } = primitives;
const { rotateX, translate } = transforms;
import { ELEMENTOS, elementoPorNumero } from '../data/elementosQuimicos';
import {
  calcularMedidasGiroscopio, formatarMassa, linhaSimbolo, normalizarCamadas, posicionarTextoNucleo,
  MAX_ELETRONS_CAMADA
} from '../giroscopioLayout';
import { geradorGiroscopioJSCAD } from '../giroscopio3d';

describe('Tabela dos 118 elementos', () => {
  test('tem os 118 elementos em ordem, e a soma das camadas é o número atômico', () => {
    expect(ELEMENTOS).toHaveLength(118);
    ELEMENTOS.forEach((e, i) => {
      expect(e.numero).toBe(i + 1);
      expect(e.camadas.reduce((s, n) => s + n, 0)).toBe(e.numero);
      e.camadas.forEach((n, c) => expect(n).toBeLessThanOrEqual(MAX_ELETRONS_CAMADA[c]));
    });
  });

  test('distribuições com exceção (casos d e f) estão corretas', () => {
    const camadas = (z) => elementoPorNumero(z).camadas;
    expect(camadas(21)).toEqual([2, 8, 9, 2]);       // Sc
    expect(camadas(24)).toEqual([2, 8, 13, 1]);      // Cr
    expect(camadas(26)).toEqual([2, 8, 14, 2]);      // Fe
    expect(camadas(29)).toEqual([2, 8, 18, 1]);      // Cu
    expect(camadas(46)).toEqual([2, 8, 18, 18]);     // Pd
    expect(camadas(79)).toEqual([2, 8, 18, 32, 18, 1]); // Au
    expect(camadas(118)).toEqual([2, 8, 18, 32, 32, 18, 8]); // Og
  });

  test('massas atômicas da IUPAC 2024', () => {
    const massa = (z) => elementoPorNumero(z).massa;
    expect(massa(1)).toBe('1.008');
    expect(massa(2)).toBe('4.002602');
    expect(massa(40)).toBe('91.222');    // Zr, revisado em 2024
    expect(massa(64)).toBe('157.249');   // Gd, revisado em 2024
    expect(massa(71)).toBe('174.96669'); // Lu, revisado em 2024
    expect(massa(43)).toBe('[97]');
    expect(massa(118)).toBe('[294]');
  });
});

describe('Textos do núcleo', () => {
  test('número atômico sobrescrito, subscrito à esquerda ou sem número', () => {
    expect(linhaSimbolo('H', '1')).toBe('H¹');
    expect(linhaSimbolo('Og', '118')).toBe('Og¹¹⁸');
    expect(linhaSimbolo('He', '2', 'subscrito-esquerda')).toBe('₂He');
    expect(linhaSimbolo('He', '2', 'nenhum')).toBe('He');
    expect(linhaSimbolo('Xy', '')).toBe('Xy');
  });

  test('casas decimais arredondam e o separador pode ser vírgula', () => {
    expect(formatarMassa('4.002602')).toBe('4.002602');
    expect(formatarMassa('4.002602', '3')).toBe('4.003');
    expect(formatarMassa('1.008', '4')).toBe('1.008');
    expect(formatarMassa('72.630', '2')).toBe('72.63');
    expect(formatarMassa('[97]', '2')).toBe('[97]');
    expect(formatarMassa('4.002602', '4', ',')).toBe('4,0026');
  });

  test('texto grande é reduzido para caber no círculo do núcleo', () => {
    const pos = posicionarTextoNucleo(10, { largura: 30, altura: 8 }, { largura: 20, altura: 3 }, 2);
    expect(pos.reducao).toBeLessThan(1);
    const pequeno = posicionarTextoNucleo(10, { largura: 6, altura: 5 }, { largura: 8, altura: 2 }, 1);
    expect(pequeno.reducao).toBe(1);
  });
});

describe('Medidas do giroscópio', () => {
  test('um anel por camada com elétrons; camada com 0 não gera anel', () => {
    const m = calcularMedidasGiroscopio({ numCamadas: 3, camadas: [2, 0, 3] });
    expect(m.pecas.map(p => p.camada ?? 'núcleo')).toEqual(['núcleo', 'K', 'M']);
    expect(m.erros).toEqual([]);
  });

  test('número de camadas limita os anéis gerados', () => {
    const m = calcularMedidasGiroscopio({ numCamadas: 2, camadas: [2, 8, 18, 4] });
    expect(m.pecas).toHaveLength(3);
  });

  test('elétrons são limitados ao máximo de cada camada', () => {
    expect(normalizarCamadas([5, 99, -3])).toEqual([2, 8, 0, 0, 0, 0, 0]);
  });

  test('todos os 118 elementos cabem com as medidas padrão', () => {
    ELEMENTOS.forEach((e) => {
      const m = calcularMedidasGiroscopio({ numCamadas: e.camadas.length, camadas: e.camadas });
      expect(m.erros, e.simbolo).toEqual([]);
    });
  });

  test('5 mm de padrão: o pino ainda entra mais que o dobro da folga; com 7 mm ele não muda', () => {
    const h = { numCamadas: 1, camadas: [1] };
    const fino = calcularMedidasGiroscopio(h);
    expect(fino.espessura).toBe(5);
    expect(fino.profundidadePino).toBeGreaterThan(2 * fino.folga);
    expect(calcularMedidasGiroscopio({ ...h, espessura: 7 }).profundidadePino).toBeCloseTo(1.705, 3);
  });

  test('furo de chaveiro: desligado por padrão; ligado, sobra parede nos dois lados do túnel', () => {
    const h = { numCamadas: 1, camadas: [1] };
    expect(calcularMedidasGiroscopio(h).furoChaveiro).toBeNull();
    for (const larguraAnel of [3, 4, 8]) {
      const { furoChaveiro: f, pecas } = calcularMedidasGiroscopio({ ...h, larguraAnel, furoChaveiro: true });
      const { raioInterno, raioExterno } = pecas.at(-1);
      const maisFundo = f.y - f.raioCurva; // centro do túnel no ponto mais perto do núcleo
      expect(2 * f.raioTubo).toBe(2.5);
      expect(maisFundo - f.raioTubo - raioInterno).toBeGreaterThanOrEqual(1.2 - 1e-9);
      expect(raioExterno - (maisFundo + f.raioTubo)).toBeCloseTo(1.8, 9);
    }
    // Só o último anel alarga.
    const ne = calcularMedidasGiroscopio({ numCamadas: 2, camadas: [2, 8], furoChaveiro: true });
    expect(ne.pecas.slice(1).map(p => +(p.raioExterno - p.raioInterno).toFixed(3))).toEqual([4, 5.5]);
  });

  test('sem nenhum elétron, avisa em vez de gerar', () => {
    const m = calcularMedidasGiroscopio({ numCamadas: 2, camadas: [0, 0] });
    expect(m.erros.length).toBeGreaterThan(0);
  });
});

describe('Malha 3D do giroscópio', () => {
  const volume = (g) => measurements.measureVolume(g);

  test('hélio: diâmetro e altura esperados, apoiado em Z = 0', () => {
    const { geometria, medidas } = geradorGiroscopioJSCAD({ numCamadas: 1, camadas: [2], espessuraTexto: 0 });
    const [[x0, y0, z0], [x1, , z1]] = measurements.measureBoundingBox(geometria);
    expect(x1 - x0).toBeCloseTo(medidas.diametroTotal, 1);
    expect(x0).toBeCloseTo(-medidas.diametroTotal / 2, 1);
    expect(y0).toBeCloseTo(-medidas.diametroTotal / 2, 1);
    expect(z0).toBeCloseTo(0, 3);
    // Altura = espessura + bolinha do elétron (meia esfera).
    expect(z1).toBeCloseTo(medidas.espessura + medidas.diametroEletron / 2, 1);
  });

  test('as peças não se tocam: cada uma gira livre (print-in-place)', () => {
    const { pecas, medidas } = geradorGiroscopioJSCAD({ numCamadas: 3, camadas: [2, 8, 3], espessuraTexto: 0 });
    expect(pecas).toHaveLength(4);
    for (let k = 1; k < pecas.length; k++) {
      const toque = booleans.intersect(pecas[k - 1], pecas[k]);
      expect(volume(toque)).toBeLessThan(0.01);
    }
    // Mas o pino de cada anel entra na região da peça de dentro (no furo dela),
    // senão a peça de dentro cairia.
    for (let k = 1; k < pecas.length; k++) {
      const dentro = medidas.pecas[k - 1];
      const regiao = translate([0, 0, medidas.espessura / 2], cylinder({ radius: dentro.raioExterno, height: medidas.espessura, segments: 64 }));
      expect(volume(booleans.intersect(pecas[k], regiao))).toBeGreaterThan(1);
    }
  }, 60000);

  test('na espessura padrão, o núcleo dá a volta sem encostar, e os pinos não o deixam cair', () => {
    const { pecas: [nucleo, anel], medidas } = geradorGiroscopioJSCAD({ numCamadas: 1, camadas: [1], furoChaveiro: true, espessuraTexto: 0 });
    const h = medidas.espessura / 2;
    for (const graus of [30, 60, 90]) {
      const girado = translate([0, 0, h], rotateX(graus * Math.PI / 180, translate([0, 0, -h], nucleo)));
      expect(volume(booleans.intersect(anel, girado)), `${graus}°`).toBeLessThan(0.01);
    }
    expect(volume(booleans.intersect(anel, translate([0, 0, -1], nucleo)))).toBeGreaterThan(0.1);
  }, 60000);

  test('medidas impossíveis geram erro amigável', () => {
    expect(() => geradorGiroscopioJSCAD({ numCamadas: 1, camadas: [2], espessura: 3 })).toThrow(/espessura/);
  });
});
