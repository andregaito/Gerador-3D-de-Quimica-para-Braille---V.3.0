import { describe, expect, test } from 'vitest';
import { cargaDaFormula } from '../formulaQuimica';

describe('cargaDaFormula: carga escrita na fórmula do íon', () => {
  test.each([
    ['H⁺', 1], ['H+', 1], ['H¹⁺', 1], ['Cl-', -1], ['Cl⁻', -1], ['Cl−', -1],
    ['Ca²⁺', 2], ['Ca2+', 2], ['Ca2⁺', 2], ['Ca²+', 2], ['Ca+2', 2], ['Ca⁺²', 2], ['Ca+²', 2], ['Ca++', 2], ['Ca⁺⁺', 2],
    ['Ca 2+', 2], ['Fe^3+', 3], ['Fe3+(aq)', 3], ['O--', -2], ['O2-', -2], ['N³⁻', -3], ['Pb⁴⁺', 4],
    ['NH4+', 1], ['NH₄⁺', 1], ['NH₄+', 1], ['H3O+', 1], ['OH-', -1], ['MnO4-', -1],
    ['SO₄²⁻', -2], ['SO42-', -2], ['SO4 2-', -2], ['SO₄2-', -2], ['PO43-', -3], ['CO₃⁻²', -2], ['Hg2 2+', 2],
    ['[Fe(CN)6]4-', -4], ['As5+', 5]
  ])('%s -> %i', (formula, carga) => expect(cargaDaFormula(formula)).toBe(carga));

  test.each(['', '   ', undefined, 'H', 'Ca2', 'H₂O', 'NaCl', '+', '2+', 'Na+ Cl-', 'íon+', 'H⁰⁺'])(
    'sem carga reconhecível: %s', (formula) => expect(cargaDaFormula(formula)).toBeNull()
  );
});
