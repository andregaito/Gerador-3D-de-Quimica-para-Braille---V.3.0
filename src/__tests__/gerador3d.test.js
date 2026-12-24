import { describe, expect, test } from 'vitest';
import { executarGeracao } from '../gerador3d/executar';
import { corDosDetalhes, objColorido } from '../gerador3d/cores';
import { estimarPlacaBraille, passaDaMesa, LIMITE_MESA_MM, MEDIDAS_BRAILLE_NORMA } from '../brailleMedidas';
import { parseBraille, quebrarLinhas } from '../utils/brailleParser';
import { PADROES_BLOCO_IONICO } from '../blocoIonicoLayout';

// Núcleo da geração 3D (o mesmo que roda no Web Worker).

/** Vértices de cada triângulo de um STL binário. */
const lerTriangulos = (stl) => {
  const d = new DataView(stl);
  return Array.from({ length: d.getUint32(80, true) }, (_, t) => [0, 1, 2]
    .map(v => [0, 1, 2].map(e => d.getFloat32(84 + t * 50 + 12 + v * 12 + e * 4, true))));
};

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
    const pontos = lerTriangulos(r.stl).filter((_, t) => r.cores[t] === 1).flat();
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

describe('peça colorida (OBJ)', () => {
  test('só os pontos Braille recebem a segunda cor, e a malha é a mesma do STL', async () => {
    const r = await executarGeracao('braille', { celas: parseBraille('H2O'), config3D: {}, textoVerso: null });
    const triangulos = lerTriangulos(r.stl);
    expect(r.cores).toHaveLength(triangulos.length);
    // A face da frente fica em Y = -(espessura total)/2 + altura do ponto.
    const frente = -r.medidas.y / 2 + MEDIDAS_BRAILLE_NORMA.alturaPonto;
    triangulos.forEach((t, i) => {
      const passaDaFace = Math.min(...t.map(p => p[1])) < frente - 0.05;
      expect(r.cores[i]).toBe(passaDaFace ? 1 : 0);
    });

    const linhas = objColorido(r.stl, r.cores, '#0e52c2', '#ffffff').split('\n');
    const v = linhas.filter(l => l.startsWith('v '));
    const f = linhas.filter(l => l.startsWith('f '));
    expect(f.length).toBeGreaterThan(triangulos.length * 0.99);
    // x y z r g b: exatamente duas cores no arquivo.
    expect(v.every(l => l.split(' ').length === 7)).toBe(true);
    expect(new Set(v.map(l => l.split(' ').slice(4).join(' '))).size).toBe(2);
    // Nenhum triângulo mistura as duas cores.
    const corDoVertice = v.map(l => l.split(' ').slice(4).join(' '));
    f.forEach(l => expect(new Set(l.split(' ').slice(1).map(i => corDoVertice[i - 1])).size).toBe(1));
  });

  test('a cor dos detalhes contrasta com a peça', () => {
    expect(corDosDetalhes('#0e52c2')).toBe('#ffffff');
    expect(corDosDetalhes('#ffffff')).toBe('#1e293b');
    expect(corDosDetalhes('#511576')).toBe('#a0f658');
  });
});
