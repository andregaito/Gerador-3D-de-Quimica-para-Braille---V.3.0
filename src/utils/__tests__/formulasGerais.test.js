import { describe, expect, test } from 'vitest';
import { caracteresIgnorados, cellsToBrailleUnicode, parseBraille, traduzirParaBraille } from '../brailleParser';
import { translateBrailleToText } from '../brailleTranslator';
import { checarSugestaoQuimica } from '../chemSuggestions';
import { nomeArquivoSeguro } from '../formulaQuimica';
import { trocarTrecho } from '../notasDeLeitura';

const braille = (texto) => cellsToBrailleUnicode(parseBraille(texto));
const leitura = (texto) => traduzirParaBraille(texto).leitura;
const trocas = (texto) => traduzirParaBraille(texto).notas.flatMap(n => n.trocas);

describe('fórmulas gerais (Grafia Química, item 2.1)', () => {
  // Celas dos exemplos impressos na norma (página 24 do PDF).
  test.each([
    ['CnH2n+2', '⠨⠉⠌⠝⠨⠓⠌⠢⠼⠃⠝⠖⠼⠃⠔', 'CₙH₂ₙ₊₂'],
    ['CnH2n', '⠨⠉⠌⠝⠨⠓⠌⠼⠃⠝', 'CₙH₂ₙ'],
    ['CnH2n-2', '⠨⠉⠌⠝⠨⠓⠌⠢⠼⠃⠝⠤⠼⠃⠔', 'CₙH₂ₙ₋₂'],
    ['CnH2n+1OH', '⠨⠉⠌⠝⠨⠓⠌⠢⠼⠃⠝⠖⠼⠁⠔⠨⠕⠨⠓', 'CₙH₂ₙ₊₁OH'],
    ['CnH2n+2O', '⠨⠉⠌⠝⠨⠓⠌⠢⠼⠃⠝⠖⠼⠃⠔⠨⠕', 'CₙH₂ₙ₊₂O']
  ])('exemplo da norma %s, com números comuns ou subscritos', (texto, esperado, subscrito) => {
    expect(braille(texto)).toBe(esperado);
    expect(braille(subscrito)).toBe(esperado);
    expect(leitura(texto)).toBe(subscrito);
    expect(translateBrailleToText(esperado)).toBe(subscrito);
  });

  test('em equações sem espaços, com carga e em polímeros', () => {
    expect(leitura('CnH2n+2+O2→CO2+H2O')).toBe('CₙH₂ₙ₊₂ + O₂ → CO₂ + H₂O');
    expect(leitura('CnH2n+H2→CnH2n+2')).toBe('CₙH₂ₙ + H₂ → CₙH₂ₙ₊₂');
    expect(leitura('CnH2n+1COO-')).toBe('CₙH₂ₙ₊₁COO⁻');
    expect(leitura('(C2H4)n')).toBe('(C₂H₄)ₙ');
    expect(leitura('(ZnS)n')).toBe('(ZnS)ₙ');
  });

  test('copernício, manganês, zinco e estanho continuam elementos', () => {
    expect(braille('Cn')).toBe('⠨⠉⠝');
    expect(braille('MnO2')).toBe('⠨⠍⠝⠨⠕⠆');
    expect(leitura('Zn2+ Sn4+')).toBe('Zn²⁺ Sn⁴⁺');
  });

  test('não sugere correção de cargas e gera nome de arquivo legível', () => {
    expect(checarSugestaoQuimica('CnH2n+2')).toBeNull();
    expect(nomeArquivoSeguro('CₙH₂ₙ₊₂')).toBe('CnH2n+2');
  });
});

describe('radical R', () => {
  test.each([
    ['R-OH', '⠨⠗⠐⠂⠨⠕⠨⠓'], ['R-COOH', '⠨⠗⠐⠂⠨⠉⠨⠕⠨⠕⠨⠓'], ['R-O-R', '⠨⠗⠐⠂⠨⠕⠐⠂⠨⠗'], ["R-COO-R'", '⠨⠗⠐⠂⠨⠉⠨⠕⠨⠕⠐⠂⠨⠗⠄'],
    ['ROH', '⠨⠗⠨⠕⠨⠓'], ['R-NH2', '⠨⠗⠐⠂⠨⠝⠨⠓⠆'], ['R-COO-', '⠨⠗⠐⠂⠨⠉⠨⠕⠨⠕⠐⠤'], ['R-C(=O)-OH', '⠨⠗⠐⠂⠨⠉⠣⠰⠆⠨⠕⠜⠐⠂⠨⠕⠨⠓']
  ])('%s, ida e volta', (texto, esperado) => {
    expect(braille(texto)).toBe(esperado);
    expect(translateBrailleToText(esperado)).toBe(texto);
  });

  test.each([['RH', '⠨⠨⠗⠓'], ['PR', '⠨⠨⠏⠗'], ['R', '⠨⠗'], ['R-134', '⠨⠗⠤⠼⠁⠉⠙']])('%s continua texto', (texto, esperado) => {
    expect(braille(texto)).toBe(esperado);
  });
});

describe('isótopo metaestável, expoente com ^ e configuração eletrônica', () => {
  test('⁹⁹ᵐTc não perde o m', () => {
    expect(braille('⁹⁹ᵐTc')).toBe('⠡⠼⠊⠊⠍⠨⠞⠉');
    expect(caracteresIgnorados('⁹⁹ᵐTc → ⁹⁹Tc')).toEqual([]);
    expect(translateBrailleToText(braille('⁹⁹ᵐTc'))).toBe('⁹⁹ᵐTc');
    expect(leitura('⁹⁹ᵐ₄₃Tc')).toBe('⁹⁹ᵐ₄₃Tc');
  });

  test.each([['10^23', '10²³'], ['10^-3', '10⁻³'], ['m^2', 'm²'], ['mol^-1', 'mol⁻¹'], ['Fe^3+', 'Fe³⁺']])('%s é lido como %s', (texto, lido) => {
    expect(leitura(texto)).toBe(lido);
    expect(braille(texto)).toBe(braille(lido));
    expect(caracteresIgnorados(texto)).toEqual([]);
  });

  test('a troca sugerida encontra o texto digitado com ^', () => {
    const [troca] = trocas('C^-14');
    expect(trocarTrecho('C^-14', troca.de, troca.para)).toBe('¹⁴C');
  });

  test('1s2 2s2 2p6 sugere os elétrons em sobrescrito', () => {
    const [troca] = trocas('Ne: 1s2 2s2 2p6');
    expect(trocarTrecho('Ne: 1s2 2s2 2p6', troca.de, troca.para)).toBe('Ne: 1s² 2s² 2p⁶');
    expect(trocas('1s², 2s²')).toEqual([]);
    expect(trocas('1s9')).toEqual([]);
    // Exemplo da norma, cap. 11: 1s², 2s², 2p⁵
    expect(braille('1s², 2s², 2p⁵')).toBe('⠼⠁⠎⠡⠼⠃⠂⠀⠼⠃⠎⠡⠼⠃⠂⠀⠼⠃⠏⠡⠼⠑');
  });
});

describe('tradutor de Braille para texto', () => {
  test.each(['ferro(III)', 'óxido de cobre(I)', 'cloreto de ferro(II) e você', 'Olá (Você)', 'CH3-C(=O)-OH', '°', '↑', '↓'])('%s volta igual', (texto) => {
    expect(translateBrailleToText(braille(texto))).toBe(texto);
  });
});

test('as letras gregas dos botões têm as celas do anexo da norma e voltam iguais', () => {
  const letras = 'α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π';
  expect(braille(letras)).toBe('⠈⠁ ⠈⠃ ⠈⠛ ⠈⠙ ⠈⠑ ⠈⠵ ⠈⠱ ⠈⠹ ⠈⠊ ⠈⠅ ⠈⠇ ⠈⠍ ⠈⠝ ⠈⠭ ⠈⠕ ⠈⠏'.replace(/ /g, '⠀'));
  expect(translateBrailleToText(braille(letras))).toBe(letras);
});
