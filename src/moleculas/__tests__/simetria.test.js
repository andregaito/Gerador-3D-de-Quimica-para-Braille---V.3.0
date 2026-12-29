import { describe, expect, test } from 'vitest';
import { montarModelo } from '../modelos';
import { analisarSimetria } from '../simetria';
import { MODELOS } from '../listaModelos';
import { dominios, vizinhos } from '../quimica';
import { angulo, girar } from '../vetores';

const ESPERADOS = {
  agua: 'C2v', amonia: 'C3v', amonio: 'Td', metano: 'Td', 'gas-carbonico': 'D∞h', oxigenio: 'D∞h', 'cloreto-hidrogenio': 'C∞v',
  'trifluoreto-boro': 'D3h', 'pentacloreto-fosforo': 'D3h', 'tetrafluoreto-enxofre': 'C2v', 'trifluoreto-cloro': 'C2v', 'hexafluoreto-enxofre': 'Oh',
  'tetrafluoreto-xenonio': 'D4h', etano: 'D3d', eteno: 'D2h', etino: 'D∞h', etanol: 'Cs', 'acido-acetico': 'Cs', propanona: 'C2v',
  benzeno: 'D6h', 'ciclo-hexano': 'D3d', fenol: 'Cs', glicina: 'C1',
  fulereno: 'Ih', diamante: 'Td', grafeno: 'D2h', pireno: 'D2h', perileno: 'D2h', naftaleno: 'D2h', 'cobalto-aqua': 'Th', 'cobalto-cloro': 'Td',
  trioxalatoferrato: 'D3', helio: 'Kh', ozonio: 'C2v', 'peroxido-hidrogenio': 'C2', 'trioxido-enxofre': 'D3h', cloroformio: 'C3v', 'hidroxido-sodio': 'C∞v'
};
const contar = (r) => Object.fromEntries(r.elementos.map(e => [e.id, e.quantos]));
const solta = (lista) => ({ atomos: lista.map(([z, ...p], i) => ({ id: i + 1, z, q: 0, p })), ligacoes: [] });

describe('simetria', () => {
  test.each(Object.entries(ESPERADOS))('%s: %s', (id, grupo) => {
    expect(analisarSimetria(montarModelo(id)).grupo).toBe(grupo);
  });

  test('conta os elementos do metano, do SF₆ e do benzeno', () => {
    expect(contar(analisarSimetria(montarModelo('metano')))).toEqual({ C3: 4, C2: 3, S4: 3, σd: 6 });
    expect(contar(analisarSimetria(montarModelo('hexafluoreto-enxofre')))).toEqual({ C4: 3, C3: 4, C2: 6, S6: 4, S4: 3, σh: 3, σd: 6, i: 1 });
    expect(contar(analisarSimetria(montarModelo('benzeno')))).toEqual({ C6: 1, C2: 6, S6: 1, σh: 1, σv: 3, σd: 3, i: 1 });
  });

  test('grupos raros: C2h, Ci, C2, D2d, D2, S4 e Ih', () => {
    const grupo = (lista) => analisarSimetria(solta(lista)).grupo;
    expect(grupo([[17, 1.6, 0.6, 0], [6, 0.6, 0, 0], [6, -0.6, 0, 0], [17, -1.6, -0.6, 0]])).toBe('C2h');
    expect(grupo([[9, 1, 2, 3], [9, -1, -2, -3], [17, 2, -1, 1], [17, -2, 1, -1], [1, 0.5, 1, -2], [1, -0.5, -1, 2]])).toBe('Ci');
    expect(grupo([[8, 0.7, 0, 0], [8, -0.7, 0, 0], [1, 1, 0.8, 0.5], [1, -1, -0.8, 0.5]])).toBe('C2'); // água oxigenada
    const aleno = [[6, 0, 0, 0], [6, 0, 0, 1.3], [6, 0, 0, -1.3], [1, 0.9, 0, 1.9], [1, -0.9, 0, 1.9], [1, 0, 0.9, -1.9], [1, 0, -0.9, -1.9]];
    expect(grupo(aleno)).toBe('D2d');
    expect(grupo(aleno.map(([z, x, y, w]) => [z, ...(w < -1.5 ? girar([x, y, w], [0, 0, 0], [0, 0, 1], 25) : [x, y, w])]))).toBe('D2');
    const f = (1 + Math.sqrt(5)) / 2;
    expect(grupo([-1, 1].flatMap(a => [-f, f].flatMap(b => [[5, 0, a, b], [5, a, b, 0], [5, b, 0, a]])))).toBe('Ih');
    expect(grupo([[18, 1, 1, 1]])).toBe('Kh');
  });

  test('girar o desenho não muda o grupo, e uma deformação grande muda', () => {
    const m = montarModelo('amonia');
    const girada = { ...m, atomos: m.atomos.map(a => ({ ...a, p: girar(a.p, [1, 2, 3], [0.6, 0, 0.8], 71) })) };
    expect(analisarSimetria(girada).grupo).toBe('C3v');
    expect(analisarSimetria({ ...m, atomos: m.atomos.map(a => (a.id === 2 ? { ...a, p: a.p.map(x => x * 1.5) } : a)) }).grupo).toBe('Cs');
  });
});

// Pedaços de cristal: os ângulos são os medidos na estrutura real (fósforo roxo: Thurn e
// Krebs, 1969), e nas gaiolas eles vão de 85° a 116°, mais longe da média do que a regra geral.
const DO_CRISTAL = ['fosforo-roxo'];

test('modelos: nenhum ângulo dos centros planos e tetraédricos fica muito fora do usual', () => {
  MODELOS.forEach(({ id }) => {
    const mol = montarModelo(id);
    const posicao = new Map(mol.atomos.map(a => [a.id, a.p]));
    const dom = dominios(mol);
    const viz = vizinhos(mol);
    // Em um anel de 4 (penicilinas), os ângulos ficam perto de 90° dentro dele e se abrem fora.
    const noAnelDeQuatro = (c) => viz.get(c).some((a, i) => viz.get(c).slice(i + 1).some(b => viz.get(a.id).some(x => x.id !== c && viz.get(b.id).some(y => y.id === x.id))));
    viz.forEach((ligados, centro) => {
      const z = mol.atomos.find(a => a.id === centro).z;
      const lugares = dom.get(centro).n + dom.get(centro).pares;
      if (lugares !== 3 && lugares !== 4) return;
      // Enxofre e fósforo com pares isolados: perto de 90° (H₂S, tiazol, PH₃, gaiolas de P).
      const ideal = lugares === 3 ? 120 : (z === 16 || z === 15) && dom.get(centro).pares ? 96 : 109.5;
      ligados.forEach((l, i) => ligados.slice(i + 1).forEach(m => {
        if (viz.get(l.id).some(x => x.id === m.id)) return; // anel de 3: 60°
        const graus = angulo(posicao.get(l.id), posicao.get(centro), posicao.get(m.id));
        const limite = DO_CRISTAL.includes(id) ? 22 : noAnelDeQuatro(centro) ? 35 : 18;
        expect(Math.abs(graus - ideal), `${id}, átomo ${centro}`).toBeLessThan(limite);
      }));
    });
  });
}, 30_000);
