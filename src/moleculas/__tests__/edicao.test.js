import { describe, expect, test } from 'vitest';
import { VAZIA, ajustarMedida, apagarAtomo, definirLigacao, ligarNovo, medir, moleculaValida, novoAtomo, trocarElemento } from '../edicao';
import { adicionarHidrogenios } from '../geometria';
import { MAX_ATOMOS, moleculasDiferentes, resumo, valenciasExcedidas } from '../quimica';
import { montarModelo } from '../modelos';
import { distancia } from '../vetores';

describe('edição da molécula', () => {
  test('colocar, ligar, trocar a ordem e apagar, sem alterar a molécula anterior', () => {
    const um = novoAtomo(VAZIA, 6, [0, 0, 0]);
    const dois = ligarNovo(um.mol, um.id, 8, [0, 1, 0]);
    expect(dois.mol.atomos[1].p).toEqual([0, 1.43, 0]);
    const dupla = definirLigacao(dois.mol, 2, 1, 2);
    expect(dupla.ligacoes).toEqual([{ a: 1, b: 2, o: 2 }]);
    expect(dois.mol.ligacoes[0].o).toBe(1);
    expect(definirLigacao(dupla, 1, 2, 0).ligacoes).toEqual([]);
    expect(apagarAtomo(dupla, 1)).toEqual({ atomos: [dupla.atomos[1]], ligacoes: [] });
    expect(VAZIA.atomos).toEqual([]);
  });

  test('ajustar muda só a medida pedida e leva junto o que está ligado', () => {
    const etanol = montarModelo('etanol'); // C1, C2, O3 e hidrogênios
    const h = etanol.ligacoes.find(l => l.a === 1 && l.b > 3).b;
    for (const [ids, valor] of [[[1, 2], 2], [[1, 2, 3], 95], [[h, 1, 2, 3], -30]]) {
      const nova = ajustarMedida(etanol, ids, valor);
      expect(medir(nova, ids).valor).toBeCloseTo(valor, 3);
      const co = (m) => distancia(m.atomos[1].p, m.atomos[2].p);
      expect(co(nova)).toBeCloseTo(co(etanol), 6);
    }
    expect(() => ajustarMedida(montarModelo('benzeno'), [1, 2], 2)).toThrow(/mesmo anel/);
    const linear = montarModelo('gas-carbonico'); // três átomos em linha também mudam de ângulo
    expect(medir(ajustarMedida(linear, [1, 2, 3], 120), [1, 2, 3]).valor).toBeCloseTo(120, 0);
  });

  test('avisa ligações demais e limita o número de átomos', () => {
    const metano = montarModelo('metano');
    expect(valenciasExcedidas(metano)).toEqual([]);
    expect(valenciasExcedidas(trocarElemento(metano, 1, 8))).toEqual([{ id: 1, ordens: 4, maximo: 2 }]);
    let mol = VAZIA;
    for (let i = 0; i < MAX_ATOMOS; i++) ({ mol } = novoAtomo(mol, 6, [i, 0, 0]));
    expect(() => novoAtomo(mol, 6, [0, 0, 0])).toThrow(/limite/);
  });

  test('molécula guardada com defeito vira vazia', () => {
    const agua = montarModelo('agua');
    expect(moleculaValida(JSON.parse(JSON.stringify(agua)))).toEqual(agua);
    for (const ruim of [null, {}, { ...agua, ligacoes: [{ a: 1, b: 99, o: 1 }] }, { atomos: [{ id: 1, z: 200, q: 0, p: [0, 0, 0] }], ligacoes: [] }]) expect(moleculaValida(ruim)).toBe(VAZIA);
  });
});

describe('várias moléculas no mesmo desenho', () => {
  const juntar = (...ids) => ids.reduce((s, id, i) => {
    const m = montarModelo(id); const n = s.atomos.length;
    return {
      atomos: [...s.atomos, ...m.atomos.map(a => ({ ...a, id: a.id + n, p: [a.p[0] + i * 12, a.p[1], a.p[2]] }))],
      ligacoes: [...s.ligacoes, ...m.ligacoes.map(l => ({ ...l, a: l.a + n, b: l.b + n }))]
    };
  }, VAZIA);
  const h2 = { atomos: [{ id: 1, z: 1, q: 0, p: [0, 0, 0] }, { id: 2, z: 1, q: 0, p: [0.74, 0, 0] }], ligacoes: [{ a: 1, b: 2, o: 1 }] };

  test('N₂ + 3 H₂ não vira H₆N₂', () => {
    const n2 = montarModelo('nitrogenio');
    const mol = [1, 2, 3].reduce((s, k) => ({ atomos: [...s.atomos, ...h2.atomos.map(a => ({ ...a, id: a.id + k * 10 }))], ligacoes: [...s.ligacoes, ...h2.ligacoes.map(l => ({ ...l, a: l.a + k * 10, b: l.b + k * 10 }))] }), n2);
    const r = resumo(mol);
    expect(r).toMatchObject({ formula: '3 H₂ + N₂', formulaSimples: '3H2_N2', pedacos: 4 });
    expect(r.moleculas.map(m => [m.formula, m.quantidade, m.massa.toFixed(2)])).toEqual([['H₂', 3, '2.02'], ['N₂', 1, '28.01']]);
    expect(r.massa.toFixed(2)).toBe('34.06');
    expect(moleculasDiferentes(mol).map(m => m.nome)).toEqual(['H₂', 'N₂']);
  });

  test('uma molécula só continua igual, e isômeros são separados', () => {
    expect(resumo(montarModelo('etanol'))).toMatchObject({ formula: 'C₂H₆O', formulaSimples: 'C2H6O', pedacos: 1 });
    expect(moleculasDiferentes(juntar('etanol', 'etanol')).map(m => m.nome)).toEqual(['C₂H₆O']);
    expect(resumo(juntar('etanol', 'agua')).formulaSimples).toBe('C2H6O_H2O');
    const propanal = adicionarHidrogenios({ atomos: [6, 6, 6, 8].map((z, i) => ({ id: i + 1, z, q: 0, p: [i * 1.5, i % 2, 0] })), ligacoes: [{ a: 1, b: 2, o: 1 }, { a: 2, b: 3, o: 1 }, { a: 3, b: 4, o: 2 }] });
    const propanona = montarModelo('propanona'); const n = 50;
    const dupla = { atomos: [...propanal.atomos, ...propanona.atomos.map(a => ({ ...a, id: a.id + n }))], ligacoes: [...propanal.ligacoes, ...propanona.ligacoes.map(l => ({ ...l, a: l.a + n, b: l.b + n }))] };
    expect(resumo(dupla).formula).toBe('2 C₃H₆O');
    expect(moleculasDiferentes(dupla).map(m => m.nome)).toEqual(['C₃H₆O (1)', 'C₃H₆O (2)']);
  });
});
