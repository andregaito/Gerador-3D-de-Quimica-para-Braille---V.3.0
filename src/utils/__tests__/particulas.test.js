import { describe, expect, test } from 'vitest';
import { caracteresIgnorados, cellsToBrailleUnicode, parseBraille, traduzirParaBraille } from '../brailleParser';
import { translateBrailleToText } from '../brailleTranslator';

const braille = (texto) => cellsToBrailleUnicode(parseBraille(texto));

describe('partículas das equações nucleares (Grafia Química, cap. 3)', () => {
  // A norma escreve sempre o número de baixo (34) antes do de cima (16), como em ¹⁴₇N.
  test.each([
    ['⁴₂α', '⠌⠼⠃⠡⠼⠙⠈⠁'],
    ['¹₀n', '⠌⠼⠚⠡⠼⠁⠝'],
    ['3¹₀n', '⠼⠉⠌⠼⠚⠡⠼⠁⠝'],
    ['¹₁p', '⠌⠼⠁⠡⠼⠁⠏'],
    ['⁰₋₁β', '⠌⠤⠼⠁⠡⠼⠚⠈⠃'],
    ['⁰₋₁e', '⠌⠤⠼⠁⠡⠼⠚⠑'],
    ['⁰₊₁e', '⠌⠖⠼⠁⠡⠼⠚⠑']
  ])('%s: número de baixo primeiro, ida e volta', (texto, esperado) => {
    expect(braille(texto)).toBe(esperado);
    expect(caracteresIgnorados(texto)).toEqual([]);
    expect(translateBrailleToText(esperado)).toBe(texto);
  });

  test('a mesma ordem dos elementos: ⁴₂α e ⁴₂He começam iguais', () => {
    expect(braille('⁴₂α').slice(0, 6)).toBe(braille('⁴₂He').slice(0, 6));
  });

  test('numa equação e no meio de um texto', () => {
    const eq = '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂α';
    expect(translateBrailleToText(braille(eq))).toBe(eq);
    expect(translateBrailleToText(braille('emissão de ⁴₂α.'))).toBe('emissão de ⁴₂α.');
  });

  test('índice e expoente depois de uma letra continuam na ordem digitada', () => {
    expect(braille('x²')).toBe('⠭⠡⠼⠃');
    expect(braille('x²₁')).toBe('⠭⠡⠼⠃⠌⠼⠁');
    expect(braille('σ²')).toBe('⠈⠎⠡⠼⠃');
  });
});

describe('carga em partículas: ponto 5, como no elétron (item 6.3)', () => {
  test.each([
    ['β⁻', '⠈⠃⠐⠤'], ['β⁺', '⠈⠃⠐⠖'], ['α²⁺', '⠈⠁⠐⠼⠃⠖'], ['⁴₂α²⁺', '⠌⠼⠃⠡⠼⠙⠈⠁⠐⠼⠃⠖'], ['e⁺', '⠑⠐⠖']
  ])('%s, ida e volta', (texto, esperado) => {
    expect(braille(texto)).toBe(esperado);
    expect(translateBrailleToText(esperado)).toBe(texto);
  });

  test('sinal antes do número continua sendo expoente', () => {
    expect(braille('μ⁻¹')).toBe('⠈⠍⠡⠤⠼⠁');
  });
});

describe('halogênio genérico e equações genéricas', () => {
  test('R-X usa a ligação simples e volta igual', () => {
    expect(braille('R-X')).toBe('⠨⠗⠐⠂⠨⠭');
    expect(translateBrailleToText('⠨⠗⠐⠂⠨⠭')).toBe('R-X');
  });

  test('X sem o grupo R não vira fórmula', () => {
    expect(braille('X')).toBe('⠨⠭');
    expect(braille('RX')).toBe('⠨⠨⠗⠭');
  });

  test.each([
    ['A+B→C', 'A + B → C'], ['2A+3B→C', '2A + 3B → C'], ['aA+bB⇌cC+dD', 'aA + bB ⇌ cC + dD']
  ])('%s é lida como %s', (junta, separada) => {
    expect(braille(junta)).toBe(braille(separada));
    expect(traduzirParaBraille(junta).leitura).toBe(separada);
  });

  test('siglas sem seta continuam em caixa alta', () => {
    expect(braille('UFRJ')).toBe('⠨⠨⠥⠋⠗⠚');
  });
});
