import { describe, expect, test } from 'vitest';
import { parseBraille, cellsToBrailleUnicode, caracteresIgnorados } from '../brailleParser';
import { translateBrailleToText } from '../brailleTranslator';
import { checarSugestaoQuimica } from '../chemSuggestions';

// Casos baseados na "Grafia Química Braille para Uso no Brasil" (IBC, 3ª ed., 2017).
// Se algum destes testes quebrar, a peça impressa para o aluno muda: confira a norma antes de ajustar.

const braille = (texto) => cellsToBrailleUnicode(parseBraille(texto));
const descricoes = (texto) => parseBraille(texto).map(c => c.description);

describe('parseBraille: texto -> celas Braille', () => {
  test('texto vazio não gera celas', () => {
    expect(parseBraille('')).toEqual([]);
    expect(parseBraille('   ')).toEqual([]);
  });

  test('H2O: maiúscula, letra, índice inferior', () => {
    expect(descricoes('H2O')).toEqual(['Maiúscula', 'Letra H', 'Índice 2', 'Maiúscula', 'Letra O']);
    expect(braille('H2O')).toBe('⠨⠓⠆⠨⠕');
  });

  test('Fe(OH)2: parênteses e índice fora do parêntese', () => {
    expect(braille('Fe(OH)2')).toBe('⠨⠋⠑⠣⠨⠕⠨⠓⠜⠆');
  });

  test('subscritos Unicode (H₂SO₄) equivalem a dígitos comuns', () => {
    expect(braille('H₂SO₄')).toBe(braille('H2SO4'));
  });

  test('carga iônica: indicador de carga + sinal numérico + número + sinal', () => {
    expect(descricoes('Ca2+')).toEqual(['Maiúscula', 'Letra C', 'Letra a', 'Ind. de Carga', 'Numérico', 'Número 2', 'Positivo']);
    expect(braille('Na+')).toBe('⠨⠝⠁⠐⠖');
    expect(braille('SO4 2-')).toBe('⠨⠎⠨⠕⠲⠐⠼⠃⠤');
  });

  test('quebra de linha vira parágrafo e não conta como cela física', () => {
    const celas = parseBraille('CO2\nH2O');
    expect(celas.filter(c => c.isNewline)).toHaveLength(1);
    expect(cellsToBrailleUnicode(celas)).toBe('⠨⠉⠨⠕⠆\n⠨⠓⠆⠨⠕');
  });

  test('cada cela gera um único caractere Unicode Braille', () => {
    const celas = parseBraille('Olá mundo');
    expect(cellsToBrailleUnicode(celas)).toHaveLength(celas.length);
  });
});

describe('caracteresIgnorados: avisa o que não entra na peça', () => {
  test('caracteres sem representação são listados sem repetição', () => {
    expect(caracteresIgnorados('C→O→C')).toEqual(['→']);
  });

  test('fórmulas, acentos, pontuação e cargas válidas não geram aviso', () => {
    ['Fe(OH)2', 'H₂SO₄', 'Ca2+', 'SO4 2-', 'água?', 'Olá, mundo!'].forEach((texto) => {
      expect(caracteresIgnorados(texto)).toEqual([]);
    });
  });
});

describe('translateBrailleToText: tradutor reverso', () => {
  test.each(['H2O', 'Fe(OH)2', 'H2SO4', 'Na+', 'Ca2+', 'água?', 'CO2\nH2O'])('ida e volta preserva "%s"', (texto) => {
    expect(translateBrailleToText(braille(texto))).toBe(texto);
  });

  test('"á" depois de letras comuns não vira colchete (Olá)', () => {
    expect(translateBrailleToText(braille('Olá mundo'))).toBe('Olá mundo');
  });
});

describe('checarSugestaoQuimica', () => {
  test('sugere a fórmula correta para erros comuns de estequiometria', () => {
    expect(checarSugestaoQuimica('NaCl2').sugestoes).toEqual(['NaCl']);
  });

  test('omite o 1 em carga unitária', () => {
    expect(checarSugestaoQuimica('Na1+').sugestoes).toEqual(['Na+']);
  });

  test('IUPAC: número antes do sinal', () => {
    expect(checarSugestaoQuimica('Fe+2').sugestoes).toEqual(['Fe2+']);
  });

  test('fórmulas corretas não geram sugestão', () => {
    expect(checarSugestaoQuimica('H2O')).toBeNull();
    expect(checarSugestaoQuimica('Ca2+')).toBeNull();
  });
});
