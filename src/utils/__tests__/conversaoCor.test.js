import { describe, expect, test } from 'vitest';
import { hexParaHsv, hexParaRgb, hslParaRgb, hsvParaHex, lerHex, rgbParaHex, rgbParaHsl } from '../conversaoCor';

const CORES = ['#0e52c2', '#511576', '#ffffff', '#000000', '#808080', '#ff0000', '#00ff00', '#0000ff', '#f5f5dc', '#010101', '#ff00fe'];

describe('conversões do seletor de cor', () => {
  test('ida e volta por HSV e HSL devolve a mesma cor', () => {
    for (const hex of CORES) {
      expect(hsvParaHex(hexParaHsv(hex))).toBe(hex);
      expect(rgbParaHex(hslParaRgb(rgbParaHsl(hexParaRgb(hex))))).toBe(hex);
    }
  });

  test('valores conhecidos', () => {
    expect(hexParaRgb('#0e52c2')).toEqual([14, 82, 194]);
    expect(hexParaHsv('#00ff00')).toEqual([120, 100, 100]);
    expect(rgbParaHsl([255, 0, 0])).toEqual([0, 100, 50]);
  });

  test('lê hexadecimal digitado de vários jeitos e recusa o que não é cor', () => {
    expect(lerHex(' #0E52C2 ')).toBe('#0e52c2');
    expect(lerHex('abc')).toBe('#aabbcc');
    expect(lerHex('#12')).toBeNull();
    expect(lerHex('azul00')).toBeNull();
  });
});
