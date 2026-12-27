import { describe, expect, test } from 'vitest';
import {
  parseBraille, cellsToBrailleUnicode, caracteresIgnorados, traduzirParaBraille,
  quebrarLinhas, medirLinhas, descreverCelasParaVoz
} from '../brailleParser';
import { translateBrailleToText } from '../brailleTranslator';
import { checarSugestaoQuimica } from '../chemSuggestions';
import { analisarEspecie, formatarEspecie, nomeArquivoSeguro, contarAtomos } from '../formulaQuimica';

// Casos conferidos na "Grafia Química Braille para Uso no Brasil" (IBC/MEC, 3ª ed.)
// e na Grafia Braille para a Língua Portuguesa. Se algum destes testes quebrar,
// a peça impressa para o aluno muda: confira a norma antes de ajustar o teste.

const braille = (texto) => cellsToBrailleUnicode(parseBraille(texto));
const descricoes = (texto) => parseBraille(texto).map(c => c.description);
const idaEVolta = (texto) => translateBrailleToText(braille(texto));

describe('Grafia Química: fórmulas', () => {
  test('texto vazio não gera celas', () => {
    expect(parseBraille('')).toEqual([]);
    expect(parseBraille('   ')).toEqual([]);
  });

  test('H2O: maiúscula, letra, índice na parte de baixo da cela', () => {
    expect(descricoes('H2O')).toEqual(['Maiúscula', 'Letra H', 'Índice 2', 'Maiúscula', 'Letra O']);
    expect(braille('H2O')).toBe('⠨⠓⠆⠨⠕');
  });

  test('Fe(OH)2: parênteses e índice fora do parêntese', () => {
    expect(braille('Fe(OH)2')).toBe('⠨⠋⠑⠣⠨⠕⠨⠓⠜⠆');
  });

  test('subscritos Unicode (H₂SO₄) equivalem a dígitos comuns', () => {
    expect(braille('H₂SO₄')).toBe(braille('H2SO4'));
  });

  test('índice com dois algarismos (C12H22O11)', () => {
    expect(braille('C12H22O11')).toBe('⠨⠉⠂⠆⠨⠓⠆⠆⠨⠕⠂⠂');
  });

  test('coeficiente: sinal de número + algarismo, colado na fórmula (2H2O)', () => {
    expect(braille('2H2O')).toBe('⠼⠃⠨⠓⠆⠨⠕');
    expect(descricoes('2H2O').slice(0, 2)).toEqual(['Coeficiente (sinal de número)', 'Número 2']);
  });

  test('colchetes do complexo [Fe(CN)6]3-', () => {
    expect(braille('[Fe(CN)6]3-')).toBe('⠷⠨⠋⠑⠣⠨⠉⠨⠝⠜⠖⠾⠐⠼⠉⠤');
  });
});

describe('Grafia Química: cargas', () => {
  test('carga unitária: ponto 5 + sinal (Na+, Cl-)', () => {
    expect(braille('Na+')).toBe('⠨⠝⠁⠐⠖');
    expect(braille('Cl-')).toBe('⠨⠉⠇⠐⠤');
  });

  test('carga com número: ponto 5 + sinal de número + algarismo + sinal (Ca2+)', () => {
    expect(descricoes('Ca2+')).toEqual(['Maiúscula', 'Letra C', 'Letra a', 'Indicador de carga', 'Sinal de número', 'Número 2', 'Carga positiva']);
  });

  test('SO4 2-, SO42- e SO₄²⁻ dão a mesma cela', () => {
    expect(braille('SO4 2-')).toBe('⠨⠎⠨⠕⠲⠐⠼⠃⠤');
    expect(braille('SO42-')).toBe(braille('SO4 2-'));
    expect(braille('SO₄²⁻')).toBe(braille('SO4 2-'));
  });

  test('NH4+: índice 4 e carga unitária (não "carga 4+")', () => {
    expect(braille('NH4+')).toBe('⠨⠝⠨⠓⠲⠐⠖');
    const { interpretacoes } = traduzirParaBraille('NH4+');
    expect(interpretacoes[0].formatada).toBe('NH₄⁺');
    expect(interpretacoes[0].ambigua).toBe(true);
  });

  test('íon de um elemento só: o algarismo é a carga (Fe3+)', () => {
    expect(braille('Fe3+')).toBe('⠨⠋⠑⠐⠼⠉⠖');
  });

  test('sinal antes do número (Fe+3) fica como está escrito, sem virar carga', () => {
    expect(braille('Fe+3')).toBe('⠨⠋⠑⠖⠼⠉');
  });

  test('Cr2O72-: último algarismo é a carga', () => {
    expect(braille('Cr2O72-')).toBe('⠨⠉⠗⠆⠨⠕⠶⠐⠼⠃⠤');
  });

  test('estado físico colado: Fe3+(aq)', () => {
    expect(braille('Fe3+(aq)')).toBe('⠨⠋⠑⠐⠼⠉⠖⠣⠁⠟⠜');
  });
});

describe('Grafia Química: equações', () => {
  test('sinais + e seta com uma cela vazia de cada lado', () => {
    expect(braille('2H2 + O2 → 2H2O')).toBe('⠼⠃⠨⠓⠆⠀⠖⠀⠨⠕⠆⠀⠒⠗⠀⠼⠃⠨⠓⠆⠨⠕');
  });

  test('equação digitada sem espaços ou com -> dá o mesmo resultado', () => {
    const esperado = braille('2H2 + O2 → 2H2O');
    expect(braille('2H2+O2→2H2O')).toBe(esperado);
    expect(braille('2H2 + O2 -> 2H2O')).toBe(esperado);
  });

  test('equilíbrio ⇌ (ou <=>) e igualdade', () => {
    expect(braille('N2 + 3H2 <=> 2NH3')).toBe('⠨⠝⠆⠀⠖⠀⠼⠉⠨⠓⠆⠀⠲⠒⠓⠀⠼⠃⠨⠝⠨⠓⠒');
    expect(braille('A = B')).toContain('⠀⠶⠀');
  });

  test('carga em íons de uma equação: Na+ + Cl- → NaCl', () => {
    expect(braille('Na++Cl-→NaCl')).toBe(braille('Na+ + Cl- → NaCl'));
  });

  test('elétron: e⁻ com o ponto 5', () => {
    expect(braille('e-')).toBe('⠑⠐⠤');
  });

  test('exemplo da norma: MnO4- + 8H+ + 5e- → Mn2+ + 4H2O', () => {
    expect(braille('MnO4- + 8H+ + 5e- → Mn2+ + 4H2O'))
      .toBe('⠨⠍⠝⠨⠕⠲⠐⠤⠀⠖⠀⠼⠓⠨⠓⠐⠖⠀⠖⠀⠼⠑⠀⠑⠐⠤⠀⠒⠗⠀⠨⠍⠝⠐⠼⠃⠖⠀⠖⠀⠼⠙⠨⠓⠆⠨⠕');
  });

  test('fórmula no meio de um texto ganha duas celas vazias de cada lado', () => {
    expect(braille('A água H2O ferve')).toContain('⠀⠀⠨⠓⠆⠨⠕⠀⠀');
  });
});

describe('Braille da língua portuguesa', () => {
  test('à é 1246 (não confundir com ç = 12346)', () => {
    expect(braille('à')).toBe('⠫');
    expect(braille('ç')).toBe('⠯');
  });

  test('vogais acentuadas e ü', () => {
    expect(braille('áéíóú')).toBe('⠷⠿⠌⠬⠾');
    expect(braille('âêô')).toBe('⠡⠣⠹');
    expect(braille('ãõ')).toBe('⠜⠪');
    expect(braille('ü')).toBe('⠳');
  });

  test('maiúscula (46) e palavra toda em maiúsculas (46 46)', () => {
    expect(braille('Ano')).toBe('⠨⠁⠝⠕');
    expect(braille('UFRJ')).toBe('⠨⠨⠥⠋⠗⠚');
  });

  test('números: sinal de número + algarismos na parte de cima', () => {
    expect(braille('Ano 2024')).toBe('⠨⠁⠝⠕⠀⠼⠃⠚⠃⠙');
    expect(braille('3,14')).toBe('⠼⠉⠂⠁⠙');
    expect(braille('10%')).toBe('⠼⠁⠚⠸⠴');
  });

  test('hífen (36) e pontuação', () => {
    expect(braille('ácido-base')).toBe('⠷⠉⠊⠙⠕⠤⠃⠁⠎⠑');
    expect(braille('Olá, mundo!')).toBe('⠨⠕⠇⠷⠂⠀⠍⠥⠝⠙⠕⠖');
    expect(braille('água?')).toBe('⠷⠛⠥⠁⠢');
  });

  test('quebra de linha digitada vira parágrafo e não conta como cela física', () => {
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
    expect(caracteresIgnorados('C#O#C')).toEqual(['#']);
  });

  test('fórmulas, acentos, pontuação, setas e cargas válidas não geram aviso', () => {
    ['Fe(OH)2', 'H₂SO₄', 'Ca2+', 'SO4 2-', 'água?', 'Olá, mundo!', 'C → O', 'N2 ⇌ 2N', 'à', '10%'].forEach((texto) => {
      expect(caracteresIgnorados(texto)).toEqual([]);
    });
  });
});

describe('translateBrailleToText: tradutor reverso', () => {
  test.each([
    'H2O', 'Fe(OH)2', 'H2SO4', 'Na+', 'Ca2+', 'água?', 'CO2\nH2O', '2H2O', 'NH4+', 'SO42-', 'Fe3+(aq)',
    '[Fe(CN)6]3-', 'Cr2O72-', 'à', 'Ano 2024', 'ácido-base', 'UFRJ', '10%',
    '2H2 + O2 → 2H2O', 'N2(g) + 3H2(g) ⇌ 2NH3(g)', 'MnO4- + 8H+ + 5e- → Mn2+ + 4H2O'
  ])('ida e volta preserva "%s"', (texto) => {
    expect(idaEVolta(texto)).toBe(texto);
  });

  test('"á" depois de letras comuns não vira colchete (Olá)', () => {
    expect(idaEVolta('Olá mundo')).toBe('Olá mundo');
  });

  test('parênteses dentro da palavra são letras acentuadas (ação)', () => {
    expect(idaEVolta('ação')).toBe('ação');
  });

  test('Fe+3 volta igual e Na++Cl- volta com espaços', () => {
    expect(idaEVolta('Fe+3')).toBe('Fe+3');
    expect(idaEVolta('Na++Cl-')).toBe('Na+ + Cl-');
  });
});

describe('quebrarLinhas: largura máxima da linha (como numa reglete)', () => {
  const frase = 'A química estuda a matéria, suas propriedades e transformações.';

  test('nenhuma linha passa do limite de celas', () => {
    const { celasPorLinha, linhas } = medirLinhas(quebrarLinhas(parseBraille(frase), 25));
    expect(celasPorLinha).toBeLessThanOrEqual(25);
    expect(linhas).toBeGreaterThan(1);
  });

  test('quebra entre palavras: o texto lido continua o mesmo', () => {
    const quebrado = quebrarLinhas(parseBraille(frase), 25);
    expect(translateBrailleToText(cellsToBrailleUnicode(quebrado)).replace(/\s+/g, ' ')).toBe(frase);
  });

  test('continuação de equação começa com duas celas vazias', () => {
    const linhas = cellsToBrailleUnicode(quebrarLinhas(parseBraille('MnO4- + 8H+ + 5e- → Mn2+ + 4H2O'), 20)).split('\n');
    expect(linhas.length).toBeGreaterThan(1);
    linhas.slice(1).forEach(l => expect(l.startsWith('⠀⠀')).toBe(true));
  });

  test('sem limite (0) nada muda', () => {
    const celas = parseBraille(frase);
    expect(quebrarLinhas(celas, 0)).toEqual(celas);
  });
});

describe('prévia falada', () => {
  test('lê as celas com os pontos', () => {
    const frases = descreverCelasParaVoz(parseBraille('Na+'));
    expect(frases.join(' ')).toMatch(/Maiúscula, pontos 4, 6/);
  });
});

describe('analisador de fórmulas', () => {
  test('separa coeficiente, elementos, índices, carga e estado', () => {
    const e = analisarEspecie('2Fe2(SO4)3(aq)');
    expect(e.coeficiente).toBe('2');
    expect(e.estados).toEqual(['aq']);
    expect(e.carga).toBeNull();
    expect(contarAtomos(e)).toEqual({ Fe: 2, S: 3, O: 12 });
  });

  test('formata com subscritos e sobrescritos', () => {
    expect(formatarEspecie(analisarEspecie('SO42-'))).toBe('SO₄²⁻');
    expect(formatarEspecie(analisarEspecie('Fe3+'))).toBe('Fe³⁺');
  });

  test('nome de arquivo seguro, com a carga legível', () => {
    expect(nomeArquivoSeguro('SO₄²⁻')).toBe('SO4(2-)');
    expect(nomeArquivoSeguro('2H2 + O2 → 2H2O')).toBe('2H2_+_O2_-_2H2O');
    expect(nomeArquivoSeguro('água/sal')).toBe('água_sal');
    expect(nomeArquivoSeguro('   ')).toBe('modelo');
  });
});

describe('checarSugestaoQuimica', () => {
  test('sugere a fórmula correta para erros comuns de estequiometria', () => {
    expect(checarSugestaoQuimica('NaCl2').sugestoes).toEqual(['NaCl']);
    expect(checarSugestaoQuimica('CaCl').sugestoes).toEqual(['CaCl2']);
    expect(checarSugestaoQuimica('AlO').sugestoes).toEqual(['Al2O3']);
    expect(checarSugestaoQuimica('MgNO3').sugestoes).toEqual(['Mg(NO3)2']);
  });

  test('omite o 1 em carga unitária', () => {
    expect(checarSugestaoQuimica('Na1+').sugestoes).toEqual(['Na+']);
  });

  test('IUPAC: número antes do sinal (sugerido junto da leitura)', () => {
    expect(traduzirParaBraille('Fe+2').notas[0].trocas[0].para).toBe('Fe²⁺');
    expect(checarSugestaoQuimica('Fe+2')).toBeNull();
  });

  test.each(['H2O', 'Ca2+', 'H2O2', 'Fe3O4', 'NH4Cl', '(NH4)2SO4', 'KMnO4', 'K2Cr2O7', 'NaHCO3', 'Al2(SO4)3', 'Hg2Cl2', 'CH4'])(
    'fórmula correta "%s" não gera sugestão', (formula) => {
      expect(checarSugestaoQuimica(formula)).toBeNull();
    });
});

describe('leitura mostrada em "Como o gerador entendeu"', () => {
  test('mostra a equação inteira, com os sinais e a seta', () => {
    expect(traduzirParaBraille('NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)').leitura).toBe('NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)');
    expect(traduzirParaBraille('2H2+O2->2H2O').leitura).toBe('2H₂ + O₂ → 2H₂O');
    expect(traduzirParaBraille('SO4 2-\nFe3+ + e- <=> Fe2+').leitura).toBe('SO₄²⁻\nFe³⁺ + e⁻ ⇌ Fe²⁺');
  });
});

test('equação inicial do site: o Unicode copiado volta igual, sem quebra de linha', () => {
  const unicode = cellsToBrailleUnicode(traduzirParaBraille('NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)').celas);
  expect(unicode).not.toContain('\n');
  expect(translateBrailleToText(unicode)).toBe('NaOH(s) + HCl(aq) → NaCl(aq) + H2O(l)');
});
