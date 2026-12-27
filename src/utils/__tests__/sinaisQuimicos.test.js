import { describe, expect, test } from 'vitest';
import { traduzirParaBraille, parseBraille, cellsToBrailleUnicode, caracteresIgnorados } from '../brailleParser';
import { translateBrailleToText } from '../brailleTranslator';
import { checarSugestaoQuimica } from '../chemSuggestions';
import { analisarEspecie, contarAtomos, nomeArquivoSeguro } from '../formulaQuimica';
import { trocarTrecho } from '../notasDeLeitura';

// Celas conferidas na Grafia Química Braille para Uso no Brasil (3ª ed., 2017).
// Os exemplos marcados com "norma" são os impressos no próprio documento.
const braille = (texto, opcoes) => cellsToBrailleUnicode(parseBraille(texto, opcoes));
const leitura = (texto) => traduzirParaBraille(texto).leitura;
const notas = (texto) => traduzirParaBraille(texto).notas;
const trocas = (texto) => notas(texto).flatMap(n => n.trocas.map(t => t.para));

describe('sinal e número comuns são lidos como estão escritos', () => {
  test.each([
    ['C-14', '⠨⠉⠤⠼⠁⠙'], ['U-235', '⠨⠥⠤⠼⠃⠉⠑'], ['Co-60', '⠨⠉⠕⠤⠼⠋⠚'],
    ['Fe+3', '⠨⠋⠑⠖⠼⠉'], ['H2O-18', '⠨⠓⠆⠨⠕⠤⠼⠁⠓'], ['SO4-2', '⠨⠎⠨⠕⠲⠤⠼⠃']
  ])('%s', (texto, esperado) => {
    expect(braille(texto)).toBe(esperado);
    expect(leitura(texto).replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c))).toBe(texto);
  });

  test('C-14 sugere ¹⁴C; Fe+3, SO4-2 e O-2 sugerem a carga', () => {
    expect(trocas('C-14')).toEqual(['¹⁴C']);
    expect(trocas('U-235 → Th-231')).toEqual(['²³⁵U', '²³¹Th']);
    expect(trocas('Fe+3')).toEqual(['Fe³⁺']);
    expect(trocas('SO4-2')).toEqual(['SO₄²⁻']);
    expect(trocas('O-2')).toEqual(['O²⁻']);
    expect(trocas('H-3')).toEqual(['³H']);
    expect(checarSugestaoQuimica('C-14')).toBeNull();
  });

  test('a carga com o sinal no final continua valendo', () => {
    expect(leitura('Na+ Ca2+ Cl- NH4+ SO42-')).toBe('Na⁺ Ca²⁺ Cl⁻ NH₄⁺ SO₄²⁻');
    expect(notas('Ca2+')).toEqual([]);
  });

  test('nos Blocos Iônicos, onde tudo é íon, Fe+3 continua sendo carga', () => {
    expect(braille('Fe+3', { ionico: true })).toBe(braille('Fe³⁺'));
  });
});

describe('carga escrita com sobrescritos', () => {
  test.each([
    ['C⁻¹⁴', 'C¹⁴⁻'], ['C¹⁴⁻', 'C¹⁴⁻'], ['Ca⁺²', 'Ca²⁺'], ['SO₄⁻²', 'SO₄²⁻'], ['Ca²+', 'Ca²⁺'], ['Ca2⁺', 'Ca²⁺'],
    ['SO₄2-', 'SO₄²⁻'], ['NH4⁺', 'NH₄⁺'], ['Ca⁺⁺', 'Ca²⁺'], ['O⁻⁻', 'O²⁻']
  ])('%s é lido como %s', (texto, lido) => {
    expect(leitura(texto)).toBe(lido);
    expect(braille(texto)).toBe(braille(lido));
    expect(caracteresIgnorados(texto)).toEqual([]);
  });

  test('C⁻¹⁴: ponto 5, sinal de número, 14 e sinal negativo; lembra que o isótopo é ¹⁴C', () => {
    expect(braille('C⁻¹⁴')).toBe('⠨⠉⠐⠼⠁⠙⠤');
    expect(trocas('C⁻¹⁴')).toEqual(['¹⁴C']);
  });
});

describe('número de massa e número atômico (cap. 3)', () => {
  test.each([
    ['₁₇Cl', '⠌⠼⠁⠛⠨⠉⠇'], ['₁H', '⠌⠼⠁⠨⠓'], ['¹²C', '⠡⠼⠁⠃⠨⠉'], ['¹⁴₇N', '⠌⠼⠛⠡⠼⠁⠙⠨⠝'], ['Ca⁴⁰', '⠡⠼⠙⠚⠨⠉⠁']
  ])('exemplo da norma %s', (texto, esperado) => expect(braille(texto)).toBe(esperado));

  test('²³⁵₉₂U e ₉₂²³⁵U dão as mesmas celas: atômico primeiro, depois massa', () => {
    expect(braille('₉₂²³⁵U')).toBe(braille('²³⁵₉₂U'));
    expect(leitura('₉₂²³⁵U')).toBe('²³⁵₉₂U');
  });

  test('dentro de fórmulas, com carga e coeficiente', () => {
    expect(braille('H₂¹⁸O')).toBe('⠨⠓⠆⠡⠼⠁⠓⠨⠕');
    expect(braille('³⁵Cl⁻')).toBe('⠡⠼⠉⠑⠨⠉⠇⠐⠤');
    expect(braille('2¹⁴CO₂')).toBe('⠼⠃⠡⠼⠁⠙⠨⠉⠨⠕⠆');
  });

  test('equação nuclear não perde nada', () => {
    const eq = '²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3¹₀n';
    expect(caracteresIgnorados(eq)).toEqual([]);
    expect(leitura(eq)).toBe(eq);
    expect(leitura('²³⁵₉₂U+¹₀n→²³⁶₉₂U')).toBe('²³⁵₉₂U + ¹₀n → ²³⁶₉₂U');
    expect(caracteresIgnorados('¹⁴₆C → ¹⁴₇N + ⁰₋₁e')).toEqual([]);
  });
});

describe('ligações químicas (cap. 8)', () => {
  test.each([
    ['H3C-CH2-CH3', '⠨⠓⠒⠨⠉⠐⠂⠨⠉⠨⠓⠆⠐⠂⠨⠉⠨⠓⠒'], ['H₃C–CH₂–CH₃', '⠨⠓⠒⠨⠉⠐⠂⠨⠉⠨⠓⠆⠐⠂⠨⠉⠨⠓⠒'],
    ['H2C=CH2', '⠨⠓⠆⠨⠉⠰⠆⠨⠉⠨⠓⠆'], ['HC≡CH', '⠨⠓⠨⠉⠸⠇⠨⠉⠨⠓'], ['H₃C–', '⠨⠓⠒⠨⠉⠐⠂']
  ])('exemplo da norma %s', (texto, esperado) => expect(braille(texto)).toBe(esperado));

  test('grupos, estado físico e carga no fim', () => {
    expect(braille('CH3-C(=O)-OH')).toBe('⠨⠉⠨⠓⠒⠐⠂⠨⠉⠣⠰⠆⠨⠕⠜⠐⠂⠨⠕⠨⠓');
    expect(leitura('CH3-CH2-OH(l)')).toBe('CH₃-CH₂-OH(l)');
    expect(leitura('CH3-COO-')).toBe('CH₃-COO⁻');
  });

  test('= com espaços, ou numa equação sem espaços, continua sendo igualdade', () => {
    expect(braille('A = B')).toContain('⠀⠶⠀');
    expect(leitura('2H2+O2=2H2O')).toBe('2H₂ + O₂ = 2H₂O');
    expect(leitura('CaCO3=CaO+CO2')).toBe('CaCO₃ = CaO + CO₂');
    expect(leitura('CH2=CH2+H2→CH3-CH3')).toBe('CH₂=CH₂ + H₂ → CH₃-CH₃');
  });

  test('explica na tela que = foi lido como ligação dupla', () => {
    expect(notas('H2C=CH2')[0].texto).toMatch(/ligação dupla/);
  });

  test('palavras com hífen continuam texto', () => {
    expect(braille('ácido-base')).toBe('⠷⠉⠊⠙⠕⠤⠃⠁⠎⠑');
    expect(braille('Bem-vindo')).toContain('⠤');
  });
});

describe('hidratos, frações e setas de gás e precipitado', () => {
  test.each(['CuSO4·5H2O', 'CuSO₄•5H₂O', 'CuSO4.5H2O', 'CuSO4⋅5H2O'])('%s: ponto 3, sinal de número e coeficiente', (texto) => {
    expect(braille(texto)).toBe('⠨⠉⠥⠨⠎⠨⠕⠲⠄⠼⠑⠨⠓⠆⠨⠕');
    expect(leitura(texto)).toBe('CuSO₄·5H₂O');
  });

  test('conta os átomos da água de hidratação', () => {
    expect(contarAtomos(analisarEspecie('CuSO4·5H2O'))).toEqual({ Cu: 1, S: 1, O: 9, H: 10 });
  });

  test('coeficiente fracionário', () => {
    expect(braille('½O2')).toBe('⠼⠂⠃⠨⠕⠆');
    expect(braille('1/2O2')).toBe(braille('½O2'));
    expect(leitura('H2 + ½O2 → H2O')).toBe('H₂ + ½O₂ → H₂O');
  });

  test('H2↑ e AgCl↓ não perdem a seta nem o índice, e sugerem (g) e (s)', () => {
    expect(braille('H2↑')).toBe('⠨⠓⠆⠸⠁');
    expect(braille('AgCl↓')).toBe('⠨⠁⠛⠨⠉⠇⠸⠄');
    expect(trocas('Zn + 2HCl → ZnCl2 + H2↑')).toEqual(['H₂(g)']);
    expect(trocas('AgCl↓')).toEqual(['AgCl(s)']);
  });

  test('radical livre: ponto 4 (exemplo da norma H3C•)', () => {
    expect(braille('H3C•')).toBe('⠨⠓⠒⠨⠉⠈');
    expect(braille('•OH')).toBe('⠈⠨⠕⠨⠓');
  });
});

describe('sinais de medidas e de matemática', () => {
  test.each([
    ['100 °C', '⠼⠁⠚⠚⠴⠨⠉'], ['25°C', '⠼⠃⠑⠴⠨⠉'], ['25ºC', '⠼⠃⠑⠴⠨⠉'], ['212 °F', '⠼⠃⠁⠃⠴⠨⠋'], ['180 K', '⠼⠁⠓⠚⠨⠅'],
    ['ΔH', '⠘⠙⠨⠓'], ['ΔH°', '⠘⠙⠨⠓⠡⠼⠚'], ['kJ/mol', '⠅⠨⠚⠠⠂⠍⠕⠇'], ['mol⁻¹', '⠍⠕⠇⠡⠤⠼⠁'],
    ['J·K⁻¹·mol⁻¹', '⠨⠚⠄⠨⠅⠡⠤⠼⠁⠄⠍⠕⠇⠡⠤⠼⠁'], ['10⁻¹⁰ m', '⠼⠁⠚⠡⠤⠼⠁⠚⠀⠍'],
    ['10²³', '⠼⠁⠚⠡⠼⠃⠉'], ['6,02 × 10²³', '⠼⠋⠂⠚⠃⠀⠦⠀⠼⠁⠚⠡⠼⠃⠉'], ['cm³', '⠉⠍⠡⠼⠉'],
    ['α', '⠈⠁'], ['β', '⠈⠃'], ['η', '⠈⠱'], ['θ', '⠈⠹'], ['µ', '⠈⠍'], ['χ', '⠈⠯'], ['ω', '⠈⠺'], ['Ω', '⠘⠺'],
    ['½', '⠼⠂⠃'], ['•', '⠪⠕'], ['8 ÷ 4', '⠼⠓⠀⠲⠀⠼⠙'], ['a < b', '⠁⠀⠪⠀⠃'], ['a > b', '⠁⠀⠕⠀⠃'], ['→ Δ', '⠒⠗⠀⠘⠙']
  ])('%s', (texto, esperado) => {
    expect(braille(texto)).toBe(esperado);
    expect(caracteresIgnorados(texto)).toEqual([]);
  });

  test('o que ainda não tem sinal continua avisado', () => {
    expect(caracteresIgnorados('a ± b #')).toEqual(['±', '#']);
  });
});

describe('tradutor reverso dos sinais novos', () => {
  test.each([
    'C-14', '¹⁴C', '¹⁴₇N', 'CH3-CH2-OH', 'H2C=CH2', 'HC≡CH', 'CuSO4·5H2O', 'H2↑', 'AgCl↓', '100°C', '10²³', '10⁻³',
    'kJ/mol', 'mol⁻¹', 'ΔH', 'α', '½O2', 'H3C•', '6,02 × 10²³', 'SO4-2', 'H₂¹⁸O'
  ])('%s volta igual', (texto) => {
    expect(translateBrailleToText(braille(texto))).toBe(texto.replace(/[₀-₉]/g, (c) => (texto === '¹⁴₇N' ? c : '₀₁₂₃₄₅₆₇₈₉'.indexOf(c))));
  });
});

test('nome do arquivo com isótopo e carga', () => {
  expect(nomeArquivoSeguro('¹⁴C')).toBe('14C');
  expect(nomeArquivoSeguro('C⁻¹⁴')).toBe('C(14-)');
  expect(nomeArquivoSeguro('C-14')).toBe('C-14');
  expect(nomeArquivoSeguro('¹⁴₆C')).toBe('14_6C');
  expect(nomeArquivoSeguro('CuSO4·5H2O')).toBe('CuSO4.5H2O');
  expect(nomeArquivoSeguro('HC≡CH')).toBe('HC(tripla)CH');
});

test('siglas com número não viram fórmula (COVID-19)', () => {
  expect(braille('COVID-19')).toBe('⠨⠨⠉⠕⠧⠊⠙⠤⠼⠁⠊');
});

test('avisa quando o número em cima ou embaixo não combina com o elemento', () => {
  expect(notas('H²O')[0].texto).toMatch(/subscrito \(H₂O\)/);
  expect(notas('₂H₂O')[0].texto).toMatch(/número atômico/);
  expect(notas('¹⁴₆C')).toEqual([]);
});

test('trocarTrecho muda só o trecho sugerido', () => {
  expect(trocarTrecho('C-141 e C-14 → N-14', 'C-14', '¹⁴C')).toBe('C-141 e ¹⁴C → N-14');
});
