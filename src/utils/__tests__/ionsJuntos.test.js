import { describe, expect, test } from 'vitest';
import { cellsToBrailleUnicode, parseBraille, traduzirParaBraille } from '../brailleParser';
import { translateBrailleToText } from '../brailleTranslator';

// Grafia Química Braille para Uso no Brasil (3ª ed., 2017), cap. 6: carga = ponto 5.
const braille = (texto) => cellsToBrailleUnicode(parseBraille(texto));

describe('íons escritos juntos', () => {
  test.each([
    ['Na⁺Cl⁻', '⠨⠝⠁⠐⠖⠨⠉⠇⠐⠤'],
    ['Fe²⁺/Fe³⁺', '⠨⠋⠑⠐⠼⠃⠖⠠⠂⠨⠋⠑⠐⠼⠉⠖'],
    ['NO₃⁻/NO₂⁻', '⠨⠝⠨⠕⠒⠐⠤⠠⠂⠨⠝⠨⠕⠆⠐⠤'],
    ['[H⁺][OH⁻]', '⠷⠨⠓⠐⠖⠾⠷⠨⠕⠨⠓⠐⠤⠾'],
    ['A⁻', '⠨⠁⠐⠤']
  ])('%s', (texto, esperado) => {
    expect(braille(texto)).toBe(esperado);
    expect(traduzirParaBraille(texto).leitura).toBe(texto);
  });

  test.each(['Na⁺Cl⁻', 'Fe²⁺/Fe³⁺', 'Cu²⁺SO₄²⁻'])('%s volta do Braille com as mesmas celas', (texto) => {
    expect(braille(translateBrailleToText(braille(texto)))).toBe(braille(texto));
  });
});

describe('dipolo (norma, item 6.4)', () => {
  test('Hδ⁺-Clδ⁻ sai como no exemplo da norma e volta igual', () => {
    expect(braille('Hδ⁺-Clδ⁻')).toBe('⠨⠓⠐⠈⠙⠖⠐⠂⠨⠉⠇⠐⠈⠙⠤');
    expect(braille('Hδ⁺-Oδ⁻')).toBe('⠨⠓⠐⠈⠙⠖⠐⠂⠨⠕⠐⠈⠙⠤');
    expect(translateBrailleToText(braille('Hδ⁺-Clδ⁻'))).toBe('Hδ⁺-Clδ⁻');
  });
});

test.each([['mol⁻¹', '⠍⠕⠇⠡⠤⠼⠁'], ['10⁻⁷', '⠼⠁⠚⠡⠤⠼⠛'], ['kJ/mol', '⠅⠨⠚⠠⠂⠍⠕⠇'], ['m²', '⠍⠡⠼⠃']])('%s continua expoente ou medida', (texto, esperado) => {
  expect(braille(texto)).toBe(esperado);
});
