import { describe, expect, test } from 'vitest';
import { VAZIA, ajustarMedida, apagarAtomo, definirLigacao, ligarNovo, medir, moleculaValida, novoAtomo, trocarElemento } from '../edicao';
import { MAX_ATOMOS, valenciasExcedidas } from '../quimica';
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
