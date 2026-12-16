import { describe, expect, test } from 'vitest';
import { extrairContornos, simplificarLaco, contornosParaGeom2, dividirIndices } from '../textoRelevo3d';
import { parseBraille, cellsToBrailleUnicode } from '../utils/brailleParser';
import { extrusions, measurements } from '@jscad/modeling';

// Imagem de teste: um "anel" (quadrado 20x20 com furo 8x8 no meio), em alpha 0/255.
const anel = (x, y) => (x >= 4 && x < 24 && y >= 4 && y < 24 && !(x >= 10 && x < 18 && y >= 10 && y < 18) ? 255 : 0);

describe('Texto no verso: vetorização do contorno das letras', () => {
  test('acha o contorno externo e o furo de uma letra tipo "O"', () => {
    const contornos = extrairContornos(anel, 28, 28);
    expect(contornos).toHaveLength(2);
  });

  test('a forma extrudada tem a área certa (furo descontado), sem pixels soltos', () => {
    const contornos = extrairContornos(anel, 28, 28).map(c => simplificarLaco(c));
    // Laços retos viram poucos pontos depois de simplificar (sem "escada").
    contornos.forEach(c => expect(c.length).toBeLessThanOrEqual(12));
    const forma = contornosParaGeom2(contornos.map(c => c.map(([x, y]) => [x, 28 - y])));
    const volume = measurements.measureVolume(extrusions.extrudeLinear({ height: 1 }, forma));
    // Borda passa entre os pixels: 20x20 - 8x8 ≈ 336 (com cantos levemente chanfrados).
    expect(volume).toBeGreaterThan(320);
    expect(volume).toBeLessThan(345);
  });
});

describe('Números subscritos (₀-₉)', () => {
  test('o texto do verso separa os subscritos para desenhá-los menores e rebaixados', () => {
    expect(dividirIndices('H₂SO₄')).toEqual([
      { texto: 'H', tipo: 'normal' }, { texto: '2', tipo: 'sub' }, { texto: 'SO', tipo: 'normal' }, { texto: '4', tipo: 'sub' }
    ]);
    expect(dividirIndices('C₁₂')).toEqual([{ texto: 'C', tipo: 'normal' }, { texto: '12', tipo: 'sub' }]);
  });

  test('sobrescritos (cargas) também são separados para sair menores e elevados', () => {
    expect(dividirIndices('SO₄²⁻')).toEqual([
      { texto: 'SO', tipo: 'normal' }, { texto: '4', tipo: 'sub' }, { texto: '2\u2212', tipo: 'sup' }
    ]);
    expect(dividirIndices('H⁺')).toEqual([{ texto: 'H', tipo: 'normal' }, { texto: '+', tipo: 'sup' }]);
  });

  test('no Braille, índice subscrito e número comum geram as mesmas celas', () => {
    const b = (t) => cellsToBrailleUnicode(parseBraille(t));
    expect(b('Fe(OH)₂')).toBe(b('Fe(OH)2'));
    expect(b('H₂SO₄')).toBe(b('H2SO4'));
  });
});
