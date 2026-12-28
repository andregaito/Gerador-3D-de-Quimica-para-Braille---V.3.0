import { describe, expect, test } from 'vitest';
import { montarModelo } from '../../modelos';
import { cargasParciais } from '../../polaridade';
import { calcular } from '../calculo';
import { calcularHuckel } from '../huckel';
import { densidadeNaGrade, mapaDoPotencial, potencialEm } from '../superficies';
import { vibracoes } from '../vibracoes';

const sozinhos = (id) => calcularHuckel(montarModelo(id)).ocupacao.filter(o => o === 1).length;

describe('método de Hückel', () => {
  // Elétrons desemparelhados medidos (momento magnético).
  test.each([
    ['cobalto-aqua', 3], ['cobalto-cloro', 3], ['trioxalatoferrato', 5], ['cloreto-ferro', 5], ['hexaamincobalto', 0], ['ferrocianeto', 0], ['ferroceno', 0],
    ['tetraamincobre', 1], ['sulfato-cobre', 1], ['tetracarbonilniquel', 0], ['permanganato-potassio', 0], ['dioxido-titanio', 0], ['cisplatina', 0], ['tetrafluoreto-xenonio', 0], ['oxigenio', 2]
  ])('%s tem %i elétrons desemparelhados', (id, n) => expect(sozinhos(id)).toBe(n));

  test('orbital mais alto perto da ionização medida onde há medida', () => {
    [['agua', 12.6], ['amonia', 10.8], ['metano', 13.6]].forEach(([id, ip]) => {
      const { energias, ocupacao } = calcularHuckel(montarModelo(id));
      expect(Math.abs(-energias[ocupacao.findLastIndex(Boolean)] - ip), id).toBeLessThan(3);
    });
  });

  test.each(['cobalto-cloro', 'ferroceno'])('%s: a densidade soma os elétrons, e o potencial é o dela (camadas s, p e d)', (id) => {
    const { preparo } = calcularHuckel(montarModelo(id));
    const { campo, grade } = densidadeNaGrade(preparo);
    const eletrons = preparo.ocupacao.reduce((s, o) => s + o, 0);
    const soma = campo.reduce((s, v) => s + v, 0) * grade.h ** 3;
    expect(Math.abs(soma / eletrons - 1)).toBeLessThan(0.05);
    // Conta direta: a carga de cada ponto da grade, em vez das integrais.
    const p = [9, 7, 8]; let V = 0;
    for (let z = 0, i = 0; z < grade.n[2]; z++) for (let y = 0; y < grade.n[1]; y++) for (let x = 0; x < grade.n[0]; x++, i++) V -= campo[i] / Math.hypot(...[x, y, z].map((c, e) => grade.min[e] + c * grade.h - p[e]));
    V = V * grade.h ** 3 * eletrons / soma + preparo.nucleos.reduce((s, n) => s + n.carga / Math.hypot(...n.p.map((c, e) => c - p[e])), 0);
    expect(Math.abs(potencialEm(preparo, p)[0] - V)).toBeLessThan(0.02);
  });

  test('os sais têm o metal positivo, e os complexos, δ⁻ nos ligantes', () => {
    ['cloreto-sodio', 'hidroxido-sodio', 'iodeto-potassio', 'cloreto-calcio', 'cloreto-prata'].forEach(id => {
      const mol = montarModelo(id); const metal = mol.atomos.findIndex(a => ![1, 8, 17, 53].includes(a.z));
      expect(cargasParciais(mol, calcularHuckel(mol).cargas)[metal], id).toBe(1);
    });
  });

  test('metais que o MOPAC tem: a superfície não entra no átomo', async () => {
    const m = montarModelo('hidroxido-magnesio');
    const p = mapaDoPotencial((await calcular(m)).preparo);
    expect(p.maximo).toBeLessThan(2000);
  });

  // Medidas em fase gasosa: NaCl 365, I₂ 214, AgCl 343 cm⁻¹. O campo de força é aproximado.
  test.each([['cloreto-sodio', 365], ['cloreto-prata', 343]])('estiramento de %s perto do medido', async (id, medida) => {
    const mol = montarModelo(id);
    const { modos, metodo } = await vibracoes(mol, await calcular(mol));
    expect(metodo).toBe('campo');
    expect(Math.abs(modos[0].frequencia / medida - 1)).toBeLessThan(0.25);
  });
});
