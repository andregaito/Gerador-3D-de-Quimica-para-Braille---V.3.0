import { describe, expect, test } from 'vitest';
import { montarModelo } from '../modelos';
import { deitar } from '../tracado';
import { MODELOS } from '../listaModelos';
import { adicionarHidrogenios, arrumarGeometria, energia, montarTermos } from '../geometria';
import { aneisPequenos, comprimentoIdeal, dominios, hidrogeniosFaltando, lerSmiles, nomeDaGeometria, resumo, valenciasExcedidas, vizinhos } from '../quimica';
import { elemento, lugarNaTabela, zDoSimbolo } from '../elementos';
import { angulo, diedro, distancia } from '../vetores';

const por = (mol, simbolo) => mol.atomos.filter(a => a.z === zDoSimbolo(simbolo));
const angulosEm = (mol, centro) => {
  const v = mol.ligacoes.filter(l => l.a === centro.id || l.b === centro.id).map(l => mol.atomos.find(a => a.id === (l.a === centro.id ? l.b : l.a)));
  return v.flatMap((a, i) => v.slice(i + 1).map(b => angulo(a.p, centro.p, b.p))).sort((a, b) => a - b);
};
const todosPertoDe = (lista, alvo, folga = 1.5) => lista.forEach(x => expect(Math.abs(x - alvo)).toBeLessThan(folga));

describe('geometria das moléculas (VSEPR)', () => {
  test.each([
    ['agua', 'O', [104.5]], ['amonia', 'N', [107, 107, 107]], ['metano', 'C', Array(6).fill(109.47)],
    ['amonio', 'N', Array(6).fill(109.47)], ['gas-carbonico', 'C', [180]], ['dioxido-enxofre', 'S', [118]],
    ['trifluoreto-boro', 'B', [120, 120, 120]], ['hexafluoreto-enxofre', 'S', [...Array(12).fill(90), 180, 180, 180]],
    ['pentacloreto-fosforo', 'P', [...Array(6).fill(90), 120, 120, 120, 180]], ['trifluoreto-cloro', 'Cl', [90, 90, 180]],
    ['tetrafluoreto-xenonio', 'Xe', [90, 90, 90, 90, 180, 180]], ['hidroxido-sodio', 'O', [180]], ['trioxido-enxofre', 'S', [120, 120, 120]],
    ['cobalto-aqua', 'Co', [...Array(12).fill(90), 180, 180, 180]], ['cobalto-cloro', 'Co', Array(6).fill(109.47)], ['trioxalatoferrato', 'Fe', [...Array(12).fill(90), 180, 180, 180], 10], ['tetrafluoreto-enxofre', 'S', [90, 90, 90, 90, 120, 180]]
  ])('%s: ângulos em volta de %s', (id, centro, esperados, folga = 1.5) => {
    const mol = montarModelo(id);
    const achados = angulosEm(mol, por(mol, centro)[0]);
    expect(achados).toHaveLength(esperados.length);
    achados.forEach((a, i) => expect(Math.abs(a - esperados[i])).toBeLessThan(folga));
  });

  test('benzeno: plano, com seis ligações iguais de 1,39 Å', () => {
    const mol = montarModelo('benzeno');
    const c = por(mol, 'C');
    for (let i = 0; i < 6; i++) {
      expect(distancia(c[i].p, c[(i + 1) % 6].p)).toBeCloseTo(1.395, 1);
      expect(Math.abs(diedro(...[0, 1, 2, 3].map(k => c[(i + k) % 6].p)))).toBeLessThan(2);
    }
  });

  test('ciclo-hexano: cadeira, também quando o anel é desenhado plano', () => {
    const plano = { atomos: Array.from({ length: 6 }, (_, i) => ({ id: i + 1, z: 6, q: 0, p: [1.4 * Math.cos(i * Math.PI / 3), 1.4 * Math.sin(i * Math.PI / 3), 0] })), ligacoes: Array.from({ length: 6 }, (_, i) => ({ a: i + 1, b: (i + 1) % 6 + 1, o: 1 })) };
    for (const mol of [montarModelo('ciclo-hexano'), arrumarGeometria(adicionarHidrogenios(plano))]) {
      expect(resumo(mol).formula).toBe('C₆H₁₂');
      const c = por(mol, 'C');
      const torcoes = c.map((_, i) => diedro(...[0, 1, 2, 3].map(k => c[(i + k) % 6].p)));
      torcoes.forEach((t, i) => { expect(Math.abs(t)).toBeGreaterThan(48); expect(Math.sign(t)).toBe(-Math.sign(torcoes[(i + 1) % 6])); });
    }
  });

  test('etano alternado e eteno plano', () => {
    const [etano, eteno] = ['etano', 'eteno'].map(montarModelo);
    const torcoes = (mol) => {
      const [c1, c2] = por(mol, 'C');
      const hs = (c) => mol.ligacoes.filter(l => l.a === c.id && l.b > 2).map(l => mol.atomos.find(a => a.id === l.b));
      return hs(c1).flatMap(a => hs(c2).map(b => Math.abs(diedro(a.p, c1.p, c2.p, b.p))));
    };
    torcoes(etano).forEach(t => expect(Math.min(Math.abs(t - 60), Math.abs(t - 180))).toBeLessThan(3));
    torcoes(eteno).forEach(t => expect(Math.min(t, Math.abs(t - 180))).toBeLessThan(3));
  });

  test.each(MODELOS.map(m => m.id))('modelo pronto %s: comprimentos corretos e nenhum átomo em cima do outro', (id) => {
    const mol = montarModelo(id);
    const viz = vizinhos(mol);
    const entreTriplas = (x) => viz.get(x).some(l => l.o === 3);
    mol.ligacoes.forEach(({ a, b, o }) => {
      const [p, q] = [a, b].map(i => mol.atomos.find(x => x.id === i));
      // A ligação simples entre dois carbonos de tripla é bem mais curta (1,37 Å no ciclocarbono).
      const ideal = o === 1 && p.z === 6 && q.z === 6 && entreTriplas(a) && entreTriplas(b) ? 1.37 : comprimentoIdeal(p.z, q.z, o);
      expect(Math.abs(distancia(p.p, q.p) - ideal)).toBeLessThan(0.17);
    });
    const ligados = new Set(mol.ligacoes.flatMap(l => [`${l.a} ${l.b}`, `${l.b} ${l.a}`]));
    mol.atomos.forEach((a, i) => mol.atomos.slice(i + 1).forEach(b => { if (!ligados.has(`${a.id} ${b.id}`)) expect(distancia(a.p, b.p)).toBeGreaterThan(1.4); }));
    expect(resumo(mol).pedacos).toBe(id === 'grafite' ? 3 : 1); // o grafite são três camadas soltas, uma sobre a outra
  });

  // Fórmulas conferidas com o RDKit, a partir dos mesmos SMILES.
  test.each([
    ['metilamina', 'CH5N'], ['dietilenoglicol', 'C4H10O3'], ['glicina', 'C2H5NO2'], ['vanilina', 'C8H8O3'], ['paba', 'C7H7NO2'], ['fenolftaleina', 'C20H14O4'],
    ['glufosinato', 'C5H12NO4P'], ['ddt', 'C14H9Cl5'], ['tnt', 'C7H5N3O6'], ['adenina', 'C5H5N5'], ['guanina', 'C5H5N5O'], ['citosina', 'C4H5N3O'],
    ['timina', 'C5H6N2O2'], ['uracila', 'C4H4N2O2'], ['peg', 'C8H18O5'], ['pet', 'C10H10O5'],
    ['glicerol', 'C3H8O3'], ['tiazol', 'C3H3NS'], ['benzamida', 'C7H7NO'], ['acido-salicilico', 'C7H6O3'], ['quinoxalina', 'C8H6N2'], ['dimetilquinoxalina', 'C10H10N2'],
    ['pireno', 'C16H10'], ['azuleno', 'C10H8'], ['edta', 'C10H16N2O8'], ['thf', 'C4H8O'], ['fluoresceina', 'C20H12O5'], ['dopamina', 'C8H11NO2'], ['perileno', 'C20H12'],
    ['sds', 'C12H25NaO4S'], ['macrociclo-pirrol-catecol', 'C40H28N4O8'], ['fulereno', 'C60'], ['grafeno', 'C42H16'], ['diamante', 'C14H24'], ['acido-citrico', 'C6H8O7'],
    ['acido-fosforico', 'H3PO4'], ['hidroxido-sodio', 'NaOH'], ['acido-nitrico', 'HNO3'], ['peroxido-hidrogenio', 'H2O2'], ['helio', 'He'], ['ozonio', 'O3']
  ])('%s tem a fórmula %s', (id, formula) => {
    const r = resumo(montarModelo(id));
    expect(r.formulaSimples).toBe(formula);
    expect(r.carga).toBe(0);
  });

  test('bases nitrogenadas: anéis planos', () => {
    for (const id of ['adenina', 'guanina', 'citosina', 'timina', 'uracila']) {
      const mol = deitar({ ...montarModelo(id) });
      const pesados = mol.atomos.filter(a => a.z > 1).map(a => a.p[2]);
      expect(Math.max(...pesados) - Math.min(...pesados)).toBeLessThan(0.25);
    }
  });

  test('cafeína: os nitrogênios ligados a C=O ficam planos', () => {
    const mol = montarModelo('cafeina');
    expect(resumo(mol).formula).toBe('C₈H₁₀N₄O₂');
    const n = mol.atomos.filter(a => dominios(mol).get(a.id).n === 3 && a.z === 7);
    expect(n).toHaveLength(3);
    n.forEach(a => expect(angulosEm(mol, a).reduce((s, x) => s + x, 0)).toBeGreaterThan(357));
  });

  test('arrumar não troca cis por trans nem inverte um centro quiral', () => {
    // CHFClBr com um lado definido
    const quiral = { atomos: [[6, [0, 0, 0]], [9, [1, 1, 1]], [17, [-1, -1, 1]], [35, [-1, 1, -1]], [1, [1, -1, -1]]].map(([z, p], i) => ({ id: i + 1, z, q: 0, p })), ligacoes: [2, 3, 4, 5].map(b => ({ a: 1, b, o: 1 })) };
    const lado = (m) => { const [, a, b, c] = m.atomos.map(x => x.p); return Math.sign(diedro(a, m.atomos[0].p, b, c)); };
    expect(lado(arrumarGeometria(quiral))).toBe(lado(quiral));
    for (const y of [1, -1]) {
      const buteno = { atomos: [[-1.9, 1], [-0.67, 0], [0.67, 0], [1.9, y]].map(([x, yy], i) => ({ id: i + 1, z: 6, q: 0, p: [x, yy, 0] })), ligacoes: [{ a: 1, b: 2, o: 1 }, { a: 2, b: 3, o: 2 }, { a: 3, b: 4, o: 1 }] };
      const t = Math.abs(diedro(...arrumarGeometria(adicionarHidrogenios(buteno)).atomos.slice(0, 4).map(a => a.p)));
      if (y === 1) expect(t).toBeLessThan(5); else expect(t).toBeGreaterThan(175);
    }
  });

  test('adicionar hidrogênios não move os átomos que já existem', () => {
    const mol = { atomos: [{ id: 3, z: 6, q: 0, p: [0, 0, 0] }, { id: 7, z: 8, q: 0, p: [1.6, 0.2, 0] }], ligacoes: [{ a: 3, b: 7, o: 1 }] };
    const nova = adicionarHidrogenios(mol);
    expect(nova.atomos).toHaveLength(6);
    expect(nova.atomos.slice(0, 2)).toEqual(mol.atomos);
    todosPertoDe(angulosEm(nova, nova.atomos[0]), 109.47, 10);
  });

  test('o gradiente da energia confere com a derivada numérica', () => {
    const base = montarModelo('aspirina');
    const x = Float64Array.from(base.atomos.flatMap((a, i) => a.p.map((v, k) => v + 0.2 * Math.sin(i * 7 + k * 3))));
    const t = montarTermos(base, base.atomos.map(a => a.p));
    const g = new Float64Array(x.length); const lixo = new Float64Array(x.length);
    energia(t, x, g);
    for (let i = 0; i < x.length; i++) {
      const h = 1e-5; const mais = x.slice(); const menos = x.slice(); mais[i] += h; menos[i] -= h;
      const numerica = (energia(t, mais, lixo) - energia(t, menos, lixo)) / (2 * h);
      expect(Math.abs(numerica - g[i])).toBeLessThan(1e-2 + 1e-4 * Math.abs(g[i]));
    }
  });
});

describe('regras químicas', () => {
  test('complexos: a carga vem do metal e dos ligantes, e as ligações coordenadas não passam do limite', () => {
    const carga = (id) => { const mol = montarModelo(id); expect(valenciasExcedidas(mol), id).toEqual([]); return resumo(mol).formula; };
    expect(carga('cobalto-aqua')).toBe('CoH₁₂O₆²⁺');
    expect(carga('cobalto-cloro')).toBe('CoCl₄²⁻');
    expect(carga('trioxalatoferrato')).toBe('C₆FeO₁₂³⁻');
    // Sem metal, três ligações no oxigênio continuam sendo avisadas.
    expect(valenciasExcedidas(lerSmiles('O(C)(C)C'))).toHaveLength(1);
  });

  test('fulereno: 12 pentágonos, 20 hexágonos e nenhuma dupla em pentágono', () => {
    const mol = montarModelo('fulereno');
    const aneis = aneisPequenos(mol);
    expect([5, 6].map(n => aneis.filter(r => r.length === n).length)).toEqual([12, 20]);
    const pentagonos = aneis.filter(r => r.length === 5);
    mol.ligacoes.filter(l => l.o === 2).forEach(l => expect(pentagonos.some(r => r.includes(l.a) && r.includes(l.b))).toBe(false));
  });

  test.each([
    ['C', 0, 0, 4], ['N', 1, 0, 4], ['N', 0, 1, 2], ['O', -1, 0, 1], ['O', 1, 1, 2], ['B', -1, 0, 4], ['B', 0, 0, 3], ['S', 0, 6, 0], ['S', 0, 2, 0],
    ['P', 0, 4, 1], ['P', 0, 0, 3], ['Cl', 0, 0, 1], ['Cl', -1, 0, 0], ['Na', 0, 0, 0], ['Fe', 0, 2, 0], ['He', 0, 0, 0]
  ])('%s com carga %i e %i ligações recebe %i H', (s, q, ordens, esperado) => {
    expect(hidrogeniosFaltando({ z: zDoSimbolo(s), q }, ordens)).toBe(esperado);
  });

  test('fórmula, massa molar, carga e geometria', () => {
    const etanol = montarModelo('etanol');
    expect(resumo(etanol).formula).toBe('C₂H₆O');
    expect(resumo(etanol).massa).toBeCloseTo(46.07, 1);
    const amonio = montarModelo('amonio');
    expect(resumo(amonio).formula).toBe('NH₄⁺');
    expect(nomeDaGeometria(dominios(amonio).get(1))).toBe('tetraédrica');
    expect(nomeDaGeometria(dominios(montarModelo('trifluoreto-cloro')).get(2))).toBe('em forma de T');
    expect(lerSmiles('OS(=O)(=O)O').ligacoes.map(l => l.o)).toEqual([1, 2, 2, 1]);
  });

  test('tabela periódica: 118 elementos, cada um no seu lugar', () => {
    const lugares = Array.from({ length: 118 }, (_, i) => { const l = lugarNaTabela(i + 1); return `${l.linha},${l.coluna}`; });
    expect(new Set(lugares).size).toBe(118);
    expect(lugarNaTabela(zDoSimbolo('Lu'))).toEqual({ linha: 6, coluna: 3 });
    expect(lugarNaTabela(zDoSimbolo('Au'))).toEqual({ linha: 6, coluna: 11 });
    expect(lugarNaTabela(zDoSimbolo('Og'))).toEqual({ linha: 7, coluna: 18 });
    expect(lugarNaTabela(zDoSimbolo('B'))).toEqual({ linha: 2, coluna: 13 });
    expect(elemento(26).valencia).toBeNull();
  });
});

test('cisplatina: os dois Cl são vizinhos no quadrado, e os dois N também', () => {
  const mol = montarModelo('cisplatina');
  const [pt] = por(mol, 'Pt');
  ['Cl', 'N'].forEach(s => { const [a, b] = por(mol, s); expect(angulo(a.p, pt.p, b.p)).toBeCloseTo(90, 0); });
});
