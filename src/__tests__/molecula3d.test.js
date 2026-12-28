import { describe, expect, test } from 'vitest';
import { executarGeracao } from '../gerador3d/executar';
import { configuracaoPartesXml, modelo3mfXml } from '../gerador3d/arquivo3mf';
import { montarModelo } from '../moleculas/modelos';
import { PADROES_MOLECULA, deitar, medidasPrevistas, raioDoAtomo, varetas } from '../moleculas/tracado';
import { arestasAbertas } from './malha';

const gerar = (id, extra) => executarGeracao('molecula', { molecula: montarModelo(id), config: { ...PADROES_MOLECULA, ...extra } });
const volume = ({ vertices: v, indices: t }) => {
  let s = 0;
  for (let i = 0; i < t.length; i += 3) {
    const [a, b, c] = [t[i] * 3, t[i + 1] * 3, t[i + 2] * 3];
    s += v[a] * (v[b + 1] * v[c + 2] - v[b + 2] * v[c + 1]) - v[a + 1] * (v[b] * v[c + 2] - v[b + 2] * v[c]) + v[a + 2] * (v[b] * v[c + 1] - v[b + 1] * v[c]);
  }
  return s / 6;
};
const lerStl = (stl) => { // junta os vértices iguais do STL, como faz o fatiador
  const d = new DataView(stl); const ids = new Map(); const vertices = []; const indices = [];
  for (let i = 0; i < d.getUint32(80, true); i++) for (let k = 0; k < 3; k++) {
    const p = [0, 4, 8].map(e => d.getFloat32(84 + i * 50 + 12 + k * 12 + e, true)); const chave = p.join(' ');
    if (!ids.has(chave)) { ids.set(chave, ids.size); vertices.push(...p); }
    indices.push(ids.get(chave));
  }
  return { vertices, indices };
};

/** Pedaços separados da malha, contados pelas arestas, como faz o fatiador. */
const pedacos = ({ indices }) => {
  const pai = Array.from({ length: indices.length / 3 }, (_, i) => i);
  const raiz = (i) => { while (pai[i] !== i) i = pai[i] = pai[pai[i]]; return i; };
  const arestas = new Map();
  indices.forEach((a, i) => {
    const b = indices[i % 3 === 2 ? i - 2 : i + 1]; const chave = a < b ? `${a} ${b}` : `${b} ${a}`; const t = Math.floor(i / 3);
    if (arestas.has(chave)) pai[raiz(t)] = raiz(arestas.get(chave)); else arestas.set(chave, t);
  });
  return pai.filter((p, i) => p === i).length;
};

describe('peça 3D da molécula', () => {
  test.each([['agua', {}], ['gas-carbonico', {}], ['etino', { basePlana: 0 }], ['benzeno', {}], ['cafeina', {}], ['aspirina', { estilo: 'cheio' }], ['agua', { estilo: 'cheio' }], ['trifluoreto-boro', { escala: 6, vareta: 180 }], ['tnt', { comprimento: 80 }], ['agua', { comprimento: 250 }], ['fulereno', {}], ['cobalto-aqua', {}], ['hidroxido-sodio', {}], ['helio', {}]])('%s %o: STL e partes fechados, e as partes somam a peça inteira', async (id, extra) => {
    const r = await gerar(id, extra);
    const peca = lerStl(r.stl);
    expect(arestasAbertas(peca)).toBe(0);
    expect(pedacos(peca)).toBe(1);
    r.partes.forEach(p => { expect(arestasAbertas(p)).toBe(0); expect(volume(p)).toBeGreaterThan(0); });
    const soma = r.partes.reduce((s, p) => s + volume(p), 0);
    expect(Math.abs(soma / volume(peca) - 1)).toBeLessThan(1e-3); // sem buraco e sem sobreposição entre as cores
    let menorZ = Infinity;
    for (let i = 2; i < peca.vertices.length; i += 3) menorZ = Math.min(menorZ, peca.vertices[i]);
    expect(menorZ).toBeCloseTo(0, 3);
  });

  test('o benzeno sai deitado, no tamanho da escala', async () => {
    const r = await gerar('benzeno');
    expect(r.medidas.z).toBeLessThan(16);
    expect(r.medidas.x).toBeGreaterThan(70);
    const dobro = await gerar('benzeno', { escala: 30, basePlana: 0 });
    expect(dobro.medidas.x).toBeGreaterThan(r.medidas.x * 1.9);
  });

  test('a escala só muda o tamanho: a peça continua com as mesmas proporções', async () => {
    const [pequena, grande] = await Promise.all([6, 24].map(escala => gerar('trifluoreto-boro', { escala, basePlana: 0 })));
    ['x', 'y', 'z'].forEach(e => expect(grande.medidas[e] / pequena.medidas[e]).toBeCloseTo(4, 1)); // as medidas vêm arredondadas em 0,1 mm
  });

  test('as ligações nunca ficam mais grossas que os átomos', () => {
    const mol = montarModelo('aspirina');
    for (const tamanhoAtomo of [70, 160]) {
      const config = { ...PADROES_MOLECULA, tamanhoAtomo, vareta: 180 };
      varetas(mol, config).forEach(v => expect(v.raio).toBeLessThan(Math.min(raioDoAtomo(v.za, config), raioDoAtomo(v.zb, config))));
    }
  });

  test('o comprimento das ligações alonga a peça, sem engordar os átomos, e as medidas previstas conferem', async () => {
    const mol = montarModelo('trifluoreto-boro');
    for (const comprimento of [80, 100, 200]) {
      const config = { ...PADROES_MOLECULA, comprimento };
      const { medidas } = await executarGeracao('molecula', { molecula: mol, config });
      const previstas = medidasPrevistas(mol, config);
      ['x', 'y', 'z'].forEach(e => expect(Math.abs(medidas[e] - previstas[e])).toBeLessThan(0.3));
      expect(previstas.ligacao).toBeCloseTo(5, 5);
    }
    const largura = (extra) => medidasPrevistas(mol, { ...PADROES_MOLECULA, ...extra });
    expect(largura({ comprimento: 200 }).x).toBeGreaterThan(largura({}).x * 1.5);
    expect(largura({ comprimento: 200 }).z).toBeCloseTo(largura({}).z, 3);
    expect(largura({ comprimento: 200, estilo: 'cheio' })).toEqual(largura({ estilo: 'cheio' }));
  });

  test('deitar gira sem espelhar', () => {
    const mol = { atomos: [[0, 0, 0], [3, 0, 0], [0, 2, 0], [0, 0, 1]].map((p, i) => ({ id: i + 1, z: 6, q: 0, p })), ligacoes: [] };
    const lado = (m) => { const [o, ...v] = m.atomos.map(a => a.p); const [a, b, c] = v.map(p => p.map((n, i) => n - o[i])); return a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); };
    expect(lado(deitar(mol))).toBeCloseTo(lado(mol), 6);
  });

  test('3MF: uma cor e um filamento por elemento', async () => {
    const { partes } = await gerar('ureia');
    expect(partes.map(p => p.nome)).toEqual(['Oxigênio', 'Nitrogênio', 'Carbono', 'Hidrogênio']);
    const xml = modelo3mfXml(partes, '#0e52c2', '#ffffff', 'Ureia');
    expect(xml.match(/<m:colorgroup/g)).toHaveLength(4);
    expect(xml).toContain('<m:colorgroup id="1"><m:color color="#FF0D0DFF"/>');
    expect(xml).toContain('<object id="5" type="model" name="Oxigênio" pid="1"');
    expect(configuracaoPartesXml(partes, 'Ureia').match(/key="extruder" value="4"/g)).toHaveLength(1);
  });
});
