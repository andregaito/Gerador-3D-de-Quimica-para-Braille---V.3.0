import { describe, test, expect } from 'vitest';
import { cellsToBrailleUnicode, parseBraille } from '../brailleParser';
import { translateBrailleToText } from '../brailleTranslator';

const braille = (t) => cellsToBrailleUnicode(parseBraille(t));

// As letras de a a j têm as mesmas celas dos algarismos: depois de um número,
// levam o ponto 5 (Grafia Química, cap. 11; Grafia da Língua Portuguesa, §16c).
describe('Letra de a a j logo depois de um número', () => {
  test.each([
    ['3d⁴', '⠼⠉⠐⠙⠡⠼⠙'], // exemplo da norma, p. 51 e 52
    ['4f¹⁰', '⠼⠙⠐⠋⠡⠼⠁⠚'],
    ['17a', '⠼⠁⠛⠐⠁'], // §16c
    ['7ab', '⠼⠛⠐⠁⠃'],
    ['100g', '⠼⠁⠚⠚⠐⠛'],
    ['1,5h', '⠼⠁⠂⠑⠐⠓']
  ])('%s leva o ponto 5 e volta igual do tradutor', (texto, celas) => {
    expect(braille(texto)).toBe(celas);
    expect(translateBrailleToText(celas)).toBe(texto);
  });

  test.each([
    ['4s²', '⠼⠙⠎⠡⠼⠃'], ['3p⁶', '⠼⠉⠏⠡⠼⠋'], ['5x', '⠼⠑⠭'], ['e7', '⠑⠼⠛'], ['5 g', '⠼⠑⠀⠛']
  ])('%s não leva o ponto 5', (texto, celas) => {
    expect(braille(texto)).toBe(celas);
    expect(translateBrailleToText(celas)).toBe(texto);
  });

  test('configuração do cromo inteira, como na norma', () => {
    const texto = '1s², 2s², 2p⁶, 3s², 3p⁶, 4s², 3d⁴';
    expect(braille(texto)).toBe('⠼⠁⠎⠡⠼⠃⠂⠀⠼⠃⠎⠡⠼⠃⠂⠀⠼⠃⠏⠡⠼⠋⠂⠀⠼⠉⠎⠡⠼⠃⠂⠀⠼⠉⠏⠡⠼⠋⠂⠀⠼⠙⠎⠡⠼⠃⠂⠀⠼⠉⠐⠙⠡⠼⠙');
    expect(translateBrailleToText(braille(texto))).toBe(texto);
  });

  test('[Ar] 3d10 com números comuns e 5e⁻ continuam legíveis', () => {
    expect(translateBrailleToText(braille('3d10'))).toBe('3d10');
    expect(braille('5e-')).toBe('⠼⠑⠀⠑⠐⠤');
    expect(braille('⁰₋₁e')).toBe('⠌⠤⠼⠁⠡⠼⠚⠑');
  });
});
