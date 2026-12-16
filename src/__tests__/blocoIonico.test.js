import { describe, expect, test } from 'vitest';
import { measurements } from '@jscad/modeling';
import {
  calcularMedidasBlocoIonico, posicionarConteudoIonico, normalizarFormulaIonica, medidasBraille, PADROES_BLOCO_IONICO
} from '../blocoIonicoLayout';
import { geradorBlocoIonicoJSCAD } from '../braille3d';
import { parseBraille, cellsToBrailleUnicode } from '../utils/brailleParser';
import { posicionarTrechos } from '../textoRelevo3d';

const caixa = (geom) => {
  const [[x0, y0, z0], [x1, y1, z1]] = measurements.measureBoundingBox(geom);
  return [x1 - x0, y1 - y0, z1 - z0].map(v => Math.round(v * 100) / 100);
};

describe('Blocos iônicos: medidas padronizadas', () => {
  test('cátion mede corpo + pino; ânion mede só o corpo; altura = altura por carga x carga', () => {
    for (const valencia of [1, 2, 3, 4]) {
      const cation = geradorBlocoIonicoJSCAD({ tipo: 'cation', valencia, formula: '' });
      const anion = geradorBlocoIonicoJSCAD({ tipo: 'anion', valencia, formula: '' });
      const { largura, altura, espessura, larguraEncaixe } = PADROES_BLOCO_IONICO;
      expect(caixa(cation.geometria)).toEqual([largura + larguraEncaixe, altura * valencia, espessura].map(v => Math.round(v * 100) / 100));
      expect(caixa(anion.geometria)).toEqual([largura, altura * valencia, espessura]);
    }
  });

  test('o rasgo do ânion tem exatamente o volume do pino mais a folga', () => {
    const p = { valencia: 2, formula: '', largura: 50, altura: 20, espessura: 4, larguraEncaixe: 8, alturaEncaixe: 10, folgaEncaixe: 0.2 };
    const cation = geradorBlocoIonicoJSCAD({ ...p, tipo: 'cation' });
    const anion = geradorBlocoIonicoJSCAD({ ...p, tipo: 'anion' });
    const corpo = 50 * 40 * 4;
    expect(measurements.measureVolume(cation.geometria)).toBeCloseTo(corpo + 2 * 8 * 10 * 4, 1);
    expect(measurements.measureVolume(anion.geometria)).toBeCloseTo(corpo - 2 * 8.2 * 10.2 * 4, 1);
  });

  test('o Braille fica em relevo dentro da área livre do bloco', () => {
    const r = geradorBlocoIonicoJSCAD({ tipo: 'anion', valencia: 1, formula: '', incluirBraille: true, cellsBraille: parseBraille('Cl-') });
    const [[x0], [x1, , z1]] = measurements.measureBoundingBox(r.geometria);
    expect(z1).toBeCloseTo(PADROES_BLOCO_IONICO.espessura + 0.75, 2);
    expect(x1 - x0).toBeCloseTo(PADROES_BLOCO_IONICO.largura, 2);
  });

  test('encaixe grande demais para a altura é recusado com mensagem clara', () => {
    const m = calcularMedidasBlocoIonico({ altura: 15, alturaEncaixe: 14 });
    expect(m.erros).toHaveLength(1);
    expect(() => geradorBlocoIonicoJSCAD({ altura: 15, alturaEncaixe: 14, formula: '' })).toThrow(/altura do encaixe/);
  });

  test('a área livre do ânion desconta o rasgo', () => {
    const c = calcularMedidasBlocoIonico({ tipo: 'cation' });
    const a = calcularMedidasBlocoIonico({ tipo: 'anion' });
    expect(c.area.largura - a.area.largura).toBeCloseTo(PADROES_BLOCO_IONICO.larguraEncaixe + PADROES_BLOCO_IONICO.folgaEncaixe, 5);
  });
});

describe('Blocos iônicos: posição do texto e do Braille', () => {
  const area = { x0: 0, x1: 50, y0: 0, y1: 20, largura: 50, altura: 20 };

  test('texto que cabe não é reduzido e fica centralizado', () => {
    const pos = posicionarConteudoIonico(area, { largura: 10, altura: 8 }, null);
    expect(pos.reducao).toBe(1);
    expect(pos.texto.x).toBeCloseTo(20);
    expect(pos.texto.y).toBeCloseTo(6);
  });

  test('texto largo demais é reduzido só o necessário', () => {
    const pos = posicionarConteudoIonico(area, { largura: 100, altura: 8 }, null);
    expect(pos.reducao).toBeCloseTo(0.5);
  });

  test('Braille embaixo e texto em cima, sem se sobrepor', () => {
    const b = medidasBraille(3);
    const pos = posicionarConteudoIonico(area, { largura: 10, altura: 8 }, b);
    expect(pos.texto.y).toBeGreaterThanOrEqual(pos.braille.y + b.altura);
  });
});

describe('Blocos iônicos: fórmula', () => {
  test('sinal de carga digitado sem sobrescrito vira sobrescrito', () => {
    expect(normalizarFormulaIonica('H+')).toBe('H⁺');
    expect(normalizarFormulaIonica('Cl-')).toBe('Cl⁻');
    expect(normalizarFormulaIonica('SO₄²⁻')).toBe('SO₄²⁻');
  });

  test('carga digitada com o sinal antes do número (SO₄⁻²) é reordenada para SO₄²⁻', () => {
    expect(normalizarFormulaIonica('SO₄⁻²')).toBe('SO₄²⁻');
    expect(normalizarFormulaIonica('Fe⁺³')).toBe('Fe³⁺');
  });

  test('carga depois de índice fica empilhada acima dele; sem índice, fica ao lado', () => {
    const so4 = [{ texto: 'SO', tipo: 'normal' }, { texto: '4', tipo: 'sub' }, { texto: '2-', tipo: 'sup' }];
    const p = posicionarTrechos(so4, [100, 30, 45]);
    expect(p.xs).toEqual([0, 100, 100]);
    expect(p.largura).toBe(145);
    expect(p.empilhado).toEqual([false, true, true]);
    const ca = [{ texto: 'Ca', tipo: 'normal' }, { texto: '2+', tipo: 'sup' }];
    expect(posicionarTrechos(ca, [80, 40])).toEqual({ xs: [0, 80], empilhado: [false, false], largura: 120 });
  });
});

describe('Blocos iônicos: Braille da carga', () => {
  test('SO₄⁻² e SO₄²⁻ geram o mesmo Braille depois de normalizados', () => {
    const b = (t) => cellsToBrailleUnicode(parseBraille(normalizarFormulaIonica(t)));
    expect(b('SO₄⁻²')).toBe(b('SO₄²⁻'));
  });
});
