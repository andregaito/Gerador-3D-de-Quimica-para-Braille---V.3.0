import { describe, expect, test } from 'vitest';
import { buscarModelos, modelosPorSecao } from '../busca';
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

  test('o nome da seção traz as moléculas dela, depois das que têm a palavra no nome', () => {
    const agrotoxicos = MODELOS.filter(m => m.grupos.includes('Agrotóxicos')).map(m => m.id);
    expect(ids('agrotoxicos').sort()).toEqual([...agrotoxicos].sort());
    expect(ids('Agrotóxico')[0]).toBe('cloropicrina'); // "Cloropicrina (Primeira Guerra; hoje agrotóxico)"
    expect(ids('armas quimicas')).toHaveLength(11);
    expect(ids('sais')).toContain('cloreto-sodio');
  });

  test('cada modelo é achado pelo próprio nome', () => {
    MODELOS.forEach(m => expect(ids(m.nome), m.nome).toContain(m.id));
  });
});

test('lista: ids sem repetição e nomes em ordem alfabética em cada grupo', () => {
  expect(new Set(MODELOS.map(m => m.id)).size).toBe(MODELOS.length);
  const nomes = (grupo) => MODELOS.filter(m => m.grupos.includes(grupo)).map(m => m.nome);
  expect(nomes('Hidrocarbonetos').slice(0, 2)).toEqual(['Antraceno', 'Azuleno']);
  // Números, o-, m-, p-, cis- e trans- não contam: os três xilenos ficam juntos, no X.
  expect(nomes('Hidrocarbonetos').slice(-3).map(n => n.slice(0, 8))).toEqual(['o-Xileno', 'm-Xileno', 'p-Xileno']);
  expect(nomes('Hidrocarbonetos').indexOf('trans-But-2-eno')).toBe(nomes('Hidrocarbonetos').indexOf('cis-But-2-eno') + 1);
  const organicas = nomes('Outras orgânicas');
  expect(organicas.indexOf('2,3-Dimetilquinoxalina')).toBe(organicas.indexOf('Dietilenoglicol') + 1);
  expect(GRUPOS).toHaveLength(16);
  expect(MODELOS).toHaveLength(315);
  // Uma molécula pode aparecer em mais de um grupo: o gás cloro é também uma arma química.
  expect(nomes('Armas Químicas')).toContain('Gás cloro');
  expect(MODELOS.find(m => m.id === 'cloro').grupos).toEqual(['Outras inorgânicas', 'Armas Químicas']);
});

test('lista: as seções também em ordem alfabética, cada uma com as suas moléculas', () => {
  expect(GRUPOS).toEqual([
    'Ácidos inorgânicos', 'Agrotóxicos', 'Alótropos', 'Armas Químicas', 'Bases inorgânicas', 'Bases nitrogenadas', 'Biomoléculas', 'Complexos de coordenação',
    'Geometria molecular', 'Hidrocarbonetos', 'Medicamentos', 'Outras inorgânicas', 'Outras orgânicas', 'Óxidos', 'Polímeros', 'Sais'
  ]);
  const secoes = modelosPorSecao();
  expect(secoes.map(s => s.nome)).toEqual(GRUPOS);
  secoes.forEach((s, i) => {
    expect(s.modelos.map(m => m.id), s.nome).toEqual(MODELOS.filter(m => m.grupos.includes(s.nome)).map(m => m.id));
    // `inicio` é a posição da primeira molécula da seção na lista corrida.
    expect(s.inicio, s.nome).toBe(secoes.slice(0, i).reduce((n, x) => n + x.modelos.length, 0));
  });
  expect(secoes[0].modelos[0]).toMatchObject({ id: 'acido-borico', formula: 'H₃BO₃' });
});
