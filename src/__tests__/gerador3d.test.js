import { describe, expect, test, vi } from 'vitest';
import { booleans, primitives, transforms } from '@jscad/modeling';

// O texto vetorial precisa do canvas do navegador: aqui ele vira um "L".
vi.mock('../textoRelevo3d', async (original) => ({
  ...(await original()),
  gerarTextoRelevo: ({ alturaTextoMM: h, espessura }) => {
    const e = Math.abs(espessura);
    const barra = transforms.translate([h, h / 4, 0], primitives.cuboid({ size: [2 * h, h / 2, e] }));
    const canto = transforms.translate([h / 4, h / 2, 0], primitives.cuboid({ size: [h / 2, h, e] }));
    return { geometria: booleans.union(barra, canto), largura: 2 * h, altura: h };
  }
}));

import { executarGeracao } from '../gerador3d/executar';
import { corDosDetalhes } from '../gerador3d/cores';
import { arquivo3mf, modelo3mfXml } from '../gerador3d/arquivo3mf';
import { strFromU8, unzipSync } from 'fflate';
import { estimarPlacaBraille, passaDaMesa, LIMITE_MESA_MM, MEDIDAS_BRAILLE_NORMA } from '../brailleMedidas';
import { parseBraille, quebrarLinhas } from '../utils/brailleParser';
import { PADROES_BLOCO_IONICO } from '../blocoIonicoLayout';

// Núcleo da geração 3D (o mesmo que roda no Web Worker).

describe('executarGeracao', () => {
  test('placa Braille: STL binário em pé, apoiado na mesa, nas medidas da norma', async () => {
    const celas = parseBraille('H2O');
    const r = await executarGeracao('braille', { celas, config3D: {}, textoVerso: null });
    expect(r.stl).toBeInstanceOf(ArrayBuffer);
    // STL binário: 80 bytes de cabeçalho + 4 do contador + 50 por triângulo.
    const triangulos = new DataView(r.stl).getUint32(80, true);
    expect(r.stl.byteLength).toBe(84 + 50 * triangulos);
    // Em pé: a espessura (placa 5 mm + ponto 0,65 mm) fica no eixo Y.
    expect(r.medidas.y).toBeCloseTo(5 + MEDIDAS_BRAILLE_NORMA.alturaPonto, 1);
    // A estimativa mostrada antes de gerar bate com a peça gerada.
    const est = estimarPlacaBraille(celas, {});
    expect(r.medidas.x).toBeCloseTo(est.x, 1);
    expect(r.medidas.z).toBeCloseTo(est.y, 1);
  });

  test('o resultado pode ser enviado pelo Worker (structuredClone)', async () => {
    const r = await executarGeracao('braille', { celas: parseBraille('Na+'), config3D: {}, textoVerso: null });
    expect(() => structuredClone(r.medidas)).not.toThrow();
    expect(() => structuredClone(r.info)).not.toThrow();
  });

  test('bloco iônico sai em pé (altura do bloco no eixo Z)', async () => {
    const r = await executarGeracao('ionico', {
      ionConfig: { ...PADROES_BLOCO_IONICO, tipo: 'cation', valencia: 1, formula: '', incluirBraille: false, textoVersoAtivo: false },
      celasBraille: []
    });
    expect(r.medidas.y).toBeCloseTo(PADROES_BLOCO_IONICO.espessura, 1);
    expect(r.medidas.z).toBeCloseTo(PADROES_BLOCO_IONICO.altura, 1);
  });

  test('em pé, o Braille fica virado para a frente da mesa e não espelhado', async () => {
    const r = await executarGeracao('braille', { celas: [{ dots: [1] }], config3D: {}, textoVerso: null });
    const { vertices } = r.partes.find(p => p.nome === 'Braille');
    const pontos = Array.from({ length: vertices.length / 3 }, (_, i) => [...vertices.slice(i * 3, i * 3 + 3)]);
    const media = (e) => pontos.reduce((s, p) => s + p[e], 0) / pontos.length;
    expect(media(0)).toBeLessThan(0); // ponto 1: à esquerda...
    expect(media(2)).toBeGreaterThan(r.medidas.z / 2); // ...e em cima
    expect(Math.min(...pontos.map(p => p[1]))).toBeCloseTo(-r.medidas.y / 2, 1); // na frente (-Y)
  });

  test('sem celas não gera peça e explica o motivo', async () => {
    await expect(executarGeracao('braille', { celas: [], config3D: {}, textoVerso: null })).rejects.toMatchObject({ name: 'ErroModeloVazio' });
  });
});

describe('aviso de tamanho da mesa (25 cm)', () => {
  const frase = 'A química estuda a matéria, suas propriedades, composição e transformações que ocorrem nela.';

  test('texto longo numa linha só passa de 25 cm; com a quebra automática, cabe', () => {
    const celas = parseBraille(frase);
    expect(passaDaMesa(estimarPlacaBraille(celas, {}))).toBe(true);
    expect(passaDaMesa(estimarPlacaBraille(quebrarLinhas(celas, 25), {}))).toBe(false);
  });

  test('o limite é 250 mm em qualquer direção', () => {
    expect(LIMITE_MESA_MM).toBe(250);
    expect(passaDaMesa({ x: 250, y: 10, z: 5 })).toBe(false);
    expect(passaDaMesa({ x: 10, y: 250.1, z: 5 })).toBe(true);
  });
});

/** Arestas sem a face vizinha: 0 quando o sólido está fechado. */
const arestasAbertas = ({ indices }) => {
  const saldo = new Map();
  for (let i = 0; i < indices.length; i += 3) {
    const t = indices.slice(i, i + 3);
    t.forEach((a, k) => {
      const b = t[(k + 1) % 3];
      const [chave, sentido] = a < b ? [`${a} ${b}`, 1] : [`${b} ${a}`, -1];
      saldo.set(chave, (saldo.get(chave) || 0) + sentido);
    });
  }
  return [...saldo.values()].filter(n => n !== 0).length;
};
const limitesY = ({ vertices }) => {
  const ys = vertices.filter((_, i) => i % 3 === 1);
  return [ys.reduce((a, b) => Math.min(a, b)), ys.reduce((a, b) => Math.max(a, b))];
};
const parteDe = (r, nome) => r.partes.find(p => p.nome === nome);

describe('peça colorida (3MF)', () => {
  const verso = { ativo: true, espessura: -0.6, tamanho: 6.3, fonte: 'arial', texto: 'H₂O', quebrarLinhas: true };
  const gerar = (textoVerso) => executarGeracao('braille', { celas: parseBraille('H2O'), config3D: {}, textoVerso });

  test('texto da frente nivelado com a face, verso só no corpo, tudo fechado', async () => {
    const r = await gerar(verso);
    expect(r.partes.map(p => [p.nome, p.detalhe])).toEqual([['Corpo', false], ['Texto da frente', true], ['Braille', true]]);
    r.partes.forEach(p => expect(arestasAbertas(p)).toBe(0));

    const [frente, fundo] = limitesY(parteDe(r, 'Corpo'));
    const [frenteTexto, fundoTexto] = limitesY(parteDe(r, 'Texto da frente'));
    expect(frenteTexto).toBeCloseTo(frente, 3);
    expect(fundoTexto - frenteTexto).toBeCloseTo(1.5, 3);
    expect(fundo - frente).toBeCloseTo(5, 3); // gravação do verso não sai da placa
    expect(limitesY(parteDe(r, 'Braille'))[0]).toBeCloseTo(frente - MEDIDAS_BRAILLE_NORMA.alturaPonto, 2);
    expect(limitesY(parteDe(r, 'Braille'))[1]).toBeCloseTo(frente + 1.5, 3); // pinos presos no corpo
  });

  test('placa fina: a segunda cor não chega à gravação do verso', async () => {
    const r = await executarGeracao('braille', { celas: parseBraille('H2O'), config3D: { espessuraPlaca: 2 }, textoVerso: verso });
    const [frente] = limitesY(parteDe(r, 'Corpo'));
    ['Texto da frente', 'Braille'].forEach(n => expect(limitesY(parteDe(r, n))[1] - frente).toBeCloseTo(0.8, 3));
    r.partes.forEach(p => expect(arestasAbertas(p)).toBe(0));
  });

  test('margem pequena: o pino afina e não aparece na lateral', async () => {
    const r = await executarGeracao('braille', { celas: parseBraille('H'), config3D: { margem: 1 }, textoVerso: null });
    const { vertices } = parteDe(r, 'Braille');
    const xs = vertices.filter((_, i) => i % 3 === 0 && vertices[i + 1] > limitesY(parteDe(r, 'Corpo'))[0] + 0.2);
    expect(Math.max(...xs.map(Math.abs))).toBeLessThan(r.medidas.x / 2 - 0.3);
  });

  test('com o verso desligado, a frente ainda leva o texto e o STL fica sem ele', async () => {
    const desligado = await gerar({ ...verso, ativo: false });
    const semTexto = await gerar(null);
    expect(new Uint8Array(desligado.stl)).toEqual(new Uint8Array(semTexto.stl));
    expect(parteDe(desligado, 'Texto da frente').indices.length).toBeGreaterThan(0);
    expect(arestasAbertas(parteDe(desligado, 'Corpo'))).toBe(0);
  });

  test('o 3MF traz uma peça com três partes, cada uma de uma cor só', async () => {
    const r = await gerar(verso);
    const zip = unzipSync(arquivo3mf(r.partes, '#0e52c2', '#ffffff', 'MatrizBraille_H2O'));
    expect(Object.keys(zip).sort()).toEqual(['3D/3dmodel.model', 'Metadata/model_settings.config', '[Content_Types].xml', '_rels/.rels']);
    const xml = strFromU8(zip['3D/3dmodel.model']);
    expect([...xml.matchAll(/<m:color color="([^"]+)"/g)].map(m => m[1])).toEqual(['#0E52C2FF', '#FFFFFFFF']);
    expect([...xml.matchAll(/<object id="(\d+)" type="model" name="([^"]+)" pid="(\d+)"/g)].map(m => m.slice(1)))
      .toEqual([['3', 'Corpo', '1'], ['4', 'Texto da frente', '2'], ['5', 'Braille', '2']]);
    // Nome e filamento de cada parte para o OrcaSlicer.
    const config = strFromU8(zip['Metadata/model_settings.config']);
    expect([...config.matchAll(/<part id="(\d+)".*?key="name" value="([^"]+)".*?key="extruder" value="(\d)"/g)].map(m => m.slice(1)))
      .toEqual([['3', 'Corpo', '1'], ['4', 'Texto da frente', '2'], ['5', 'Braille', '2']]);
    expect(xml.match(/<component /g)).toHaveLength(3);
    expect(xml.match(/<item /g)).toHaveLength(1);
    expect(xml.match(/<triangle /g)).toHaveLength(r.partes.reduce((n, p) => n + p.indices.length / 3, 0));
  });

  test('caracteres especiais do XML no nome não quebram o arquivo', () => {
    const parte = { nome: 'A<B', detalhe: false, vertices: new Float32Array(9), indices: new Uint32Array([0, 1, 2]) };
    expect(modelo3mfXml([parte], '#000000', '#ffffff', 'X&"Y')).toContain('name="X&amp;&quot;Y"');
  });

  test('a cor dos detalhes contrasta com a peça', () => {
    expect(corDosDetalhes('#0e52c2')).toBe('#ffffff');
    expect(corDosDetalhes('#ffffff')).toBe('#1e293b');
    expect(corDosDetalhes('#511576')).toBe('#ffffff');
  });
});
