import { describe, expect, test } from 'vitest';
import { buscarModelos } from '../busca';
import { MODELOS, GRUPOS } from '../listaModelos';

const ids = (texto) => buscarModelos(texto).map(m => m.id);

describe('busca de moléculas prontas', () => {
  test.each([
    ['acido fosforico', 'acido-fosforico'], ['ÁCIDO FOSF', 'acido-fosforico'], ['h3po4', 'acido-fosforico'], ['H₂O', 'agua'], ['h2o', 'agua'],
    ['naoh', 'hidroxido-sodio'], ['soda', 'hidroxido-sodio'], ['HCl', 'cloreto-hidrogenio'], ['he', 'helio'], ['c60', 'fulereno'], ['glicerina', 'glicerol'],
    ['acetileno', 'etino'], ['aas', 'aspirina'], ['tnt', 'tnt'], ['ferrioxalato', 'trioxalatoferrato'], ['co2', 'gas-carbonico'], ['hexaaqua', 'cobalto-aqua'], ['tetraidrofurano', 'thf']
  ])('"%s" acha primeiro %s', (texto, id) => expect(ids(texto)[0]).toBe(id));

  test('cobalto acha o par rosa e azul e o complexo com amônia; texto vazio e nome desconhecido não acham nada', () => {
    expect(ids('cobalto').sort()).toEqual(['cobalto-aqua', 'cobalto-cloro', 'hexaamincobalto']);
    expect(ids('  ')).toEqual([]);
    expect(ids('xyzw')).toEqual([]);
  });

  test('cada modelo é achado pelo próprio nome', () => {
    MODELOS.forEach(m => expect(ids(m.nome), m.nome).toContain(m.id));
  });
});

test('lista: ids sem repetição e nomes em ordem alfabética em cada grupo', () => {
  expect(new Set(MODELOS.map(m => m.id)).size).toBe(MODELOS.length);
  const nomes = (grupo) => MODELOS.filter(m => m.grupos.includes(grupo)).map(m => m.nome);
  expect(nomes('Hidrocarbonetos').slice(0, 2)).toEqual(['Antraceno', 'Azuleno']);
  const organicas = nomes('Outras orgânicas');
  expect(organicas.indexOf('2,3-Dimetilquinoxalina')).toBe(organicas.indexOf('Dietilenoglicol') + 1);
  expect(GRUPOS).toHaveLength(16);
  expect(MODELOS).toHaveLength(314);
  // Uma molécula pode aparecer em mais de um grupo: o gás cloro é também uma arma química.
  expect(nomes('Armas Químicas')).toContain('Gás cloro');
  expect(MODELOS.find(m => m.id === 'cloro').grupos).toEqual(['Outras inorgânicas', 'Armas Químicas']);
});
