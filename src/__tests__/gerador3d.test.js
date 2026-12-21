import { describe, expect, test } from 'vitest';
import { executarGeracao } from '../gerador3d/executar';
import { estimarPlacaBraille, passaDaMesa, LIMITE_MESA_MM, MEDIDAS_BRAILLE_NORMA } from '../brailleMedidas';
import { parseBraille, quebrarLinhas } from '../utils/brailleParser';
import { PADROES_BLOCO_IONICO } from '../blocoIonicoLayout';

// Núcleo da geração 3D (o mesmo que roda no Web Worker).

describe('executarGeracao', () => {
  test('placa Braille: STL binário deitado, apoiado na mesa, nas medidas da norma', async () => {
    const celas = parseBraille('H2O');
    const r = await executarGeracao('braille', { celas, config3D: {}, textoVerso: null });
    expect(r.stl).toBeInstanceOf(ArrayBuffer);
    // STL binário: 80 bytes de cabeçalho + 4 do contador + 50 por triângulo.
    const triangulos = new DataView(r.stl).getUint32(80, true);
    expect(r.stl.byteLength).toBe(84 + 50 * triangulos);
    // Deitada: a espessura (placa 5 mm + ponto 0,65 mm) fica no eixo Z.
    expect(r.medidas.z).toBeCloseTo(5 + MEDIDAS_BRAILLE_NORMA.alturaPonto, 1);
    // A estimativa mostrada antes de gerar bate com a peça gerada.
    const est = estimarPlacaBraille(celas, {});
    expect(r.medidas.x).toBeCloseTo(est.x, 1);
    expect(r.medidas.y).toBeCloseTo(est.y, 1);
  });

  test('o resultado pode ser enviado pelo Worker (structuredClone)', async () => {
    const r = await executarGeracao('braille', { celas: parseBraille('Na+'), config3D: {}, textoVerso: null });
    expect(() => structuredClone(r.medidas)).not.toThrow();
    expect(() => structuredClone(r.info)).not.toThrow();
  });

  test('bloco iônico sai deitado (altura = espessura do bloco)', async () => {
    const r = await executarGeracao('ionico', {
      ionConfig: { ...PADROES_BLOCO_IONICO, tipo: 'cation', valencia: 1, formula: '', incluirBraille: false, textoVersoAtivo: false },
      celasBraille: []
    });
    expect(r.medidas.z).toBeCloseTo(PADROES_BLOCO_IONICO.espessura, 1);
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
