import { describe, expect, test, vi } from 'vitest';
import { measurements, primitives, transforms, booleans } from '@jscad/modeling';

// O texto vetorial precisa do canvas do navegador. Nos testes, cada fórmula
// vira um "L" (barra na base + quadrado no canto de cima à esquerda), com o
// mesmo formato de retorno de gerarTextoRelevo; assim dá para checar posição
// e espelhamento sem navegador.
vi.mock('../textoRelevo3d', async (original) => {
  const real = await original();
  return {
    ...real,
    gerarTextoRelevo: ({ texto, alturaTextoMM = 6, espessura = 1 }) => {
      if (!texto || !texto.trim() || espessura === 0) return null;
      const h = alturaTextoMM;
      const w = 0.6 * h * texto.length;
      const e = Math.abs(espessura);
      const barra = transforms.translate([w / 2, h / 4, 0], primitives.cuboid({ size: [w, h / 2, e] }));
      const canto = transforms.translate([h / 4, 3 * h / 4, 0], primitives.cuboid({ size: [h / 2, h / 2, e] }));
      const lacos = [[[0, 0], [w, 0], [w, h / 2], [h / 2, h / 2], [h / 2, h], [0, h]]];
      return { geometria: booleans.union(barra, canto), lacos, largura: w, altura: h };
    }
  };
});
import {
  calcularMedidasBlocoIonico, quebrarBrailleIonico, posicionarConteudoIonico, normalizarFormulaIonica, medidasBraille, PADROES_BLOCO_IONICO, BRAILLE_IONICO
} from '../blocoIonicoLayout';
import { geradorBlocoIonicoJSCAD } from '../braille3d';
import { parseBraille, cellsToBrailleUnicode } from '../utils/brailleParser';
import { posicionarTrechos } from '../textoRelevo3d';

const caixa = (geom) => {
  const [[x0, y0, z0], [x1, y1, z1]] = measurements.measureBoundingBox(geom);
  return [x1 - x0, y1 - y0, z1 - z0].map(v => Math.round(v * 100) / 100);
};

describe('Blocos iônicos: medidas padronizadas', () => {
  test('cátion (com o pino) e ânion têm a mesma largura final; altura = altura por carga x carga', () => {
    for (const valencia of [1, 2, 3, 4]) {
      const cation = geradorBlocoIonicoJSCAD({ tipo: 'cation', valencia, formula: '' });
      const anion = geradorBlocoIonicoJSCAD({ tipo: 'anion', valencia, formula: '' });
      const { largura, altura, espessura } = PADROES_BLOCO_IONICO;
      expect(largura).toBe(60);
      expect(caixa(cation.geometria)).toEqual([largura, altura * valencia, espessura]);
      expect(caixa(anion.geometria)).toEqual([largura, altura * valencia, espessura]);
    }
  });

  test('a largura escolhida é a da peça inteira, com qualquer encaixe; o par encaixado desconta o pino', () => {
    for (const [largura, larguraEncaixe] of [[60, 9.1], [45, 12], [80, 5]]) {
      const p = { valencia: 1, formula: '', largura, larguraEncaixe };
      ['cation', 'anion'].forEach(tipo => expect(caixa(geradorBlocoIonicoJSCAD({ ...p, tipo }).geometria)[0]).toBeCloseTo(largura, 2));
      const m = calcularMedidasBlocoIonico({ ...p, tipo: 'cation' });
      expect(m.larguraCorpo + larguraEncaixe).toBeCloseTo(largura, 5);
      expect(m.larguraPar).toBeCloseTo(m.larguraCorpo + largura, 5);
    }
  });

  test('o rasgo do ânion tem exatamente o volume do pino mais a folga', () => {
    const p = { valencia: 2, formula: '', largura: 50, altura: 20, espessura: 4, larguraEncaixe: 8, alturaEncaixe: 10, folgaEncaixe: 0.2 };
    const cation = geradorBlocoIonicoJSCAD({ ...p, tipo: 'cation' });
    const anion = geradorBlocoIonicoJSCAD({ ...p, tipo: 'anion' });
    expect(measurements.measureVolume(cation.geometria)).toBeCloseTo(42 * 40 * 4 + 2 * 8 * 10 * 4, 1);
    expect(measurements.measureVolume(anion.geometria)).toBeCloseTo(50 * 40 * 4 - 2 * 8.2 * 10.2 * 4, 1);
  });

  test('o Braille fica em relevo dentro da área livre do bloco', () => {
    const r = geradorBlocoIonicoJSCAD({ tipo: 'anion', valencia: 1, formula: '', incluirBraille: true, cellsBraille: parseBraille('Cl-') });
    const [[x0], [x1, , z1]] = measurements.measureBoundingBox(r.geometria);
    expect(z1).toBeCloseTo(PADROES_BLOCO_IONICO.espessura + BRAILLE_IONICO.alturaPonto, 2);
    expect(x1 - x0).toBeCloseTo(PADROES_BLOCO_IONICO.largura, 2);
  });

  test('encaixe grande demais para a altura é recusado com mensagem clara', () => {
    const m = calcularMedidasBlocoIonico({ altura: 15, alturaEncaixe: 14 });
    expect(m.erros).toHaveLength(1);
    expect(() => geradorBlocoIonicoJSCAD({ altura: 15, alturaEncaixe: 14, formula: '' })).toThrow(/altura do encaixe/);
  });

  test('a área livre desconta o pino (cátion) ou o rasgo com folga (ânion)', () => {
    const c = calcularMedidasBlocoIonico({ tipo: 'cation' });
    const a = calcularMedidasBlocoIonico({ tipo: 'anion' });
    expect(c.area.largura - a.area.largura).toBeCloseTo(PADROES_BLOCO_IONICO.folgaEncaixe, 5);
    expect(c.area.x1).toBeCloseTo(60 - 9.1 - 2.5, 5);
  });
});

describe('Blocos iônicos: posição do texto e do Braille', () => {
  const area = { x0: 0, x1: 50, y0: 0, y1: 20, largura: 50, altura: 20 };

  test('texto que cabe não é reduzido e fica centralizado', () => {
    const pos = posicionarConteudoIonico(area, { largura: 10, altura: 8 }, null);
    expect(pos.reducao).toBe(1);
    expect(pos.texto.x).toBeCloseTo(20);
    expect(pos.texto.y).toBeCloseTo(6);
  });

  test('texto largo demais é reduzido só o necessário', () => {
    const pos = posicionarConteudoIonico(area, { largura: 100, altura: 8 }, null);
    expect(pos.reducao).toBeCloseTo(0.5);
  });

  test('Braille embaixo e texto em cima, sem se sobrepor', () => {
    const b = medidasBraille(3);
    const pos = posicionarConteudoIonico(area, { largura: 10, altura: 8 }, b);
    expect(pos.texto.y).toBeGreaterThanOrEqual(pos.braille.y + b.altura);
  });
});

describe('Blocos iônicos: fórmula', () => {
  test('sinal de carga digitado sem sobrescrito vira sobrescrito', () => {
    expect(normalizarFormulaIonica('H+')).toBe('H⁺');
    expect(normalizarFormulaIonica('Cl-')).toBe('Cl⁻');
    expect(normalizarFormulaIonica('SO₄²⁻')).toBe('SO₄²⁻');
  });

  test('carga digitada com o sinal antes do número (SO₄⁻²) é reordenada para SO₄²⁻', () => {
    expect(normalizarFormulaIonica('SO₄⁻²')).toBe('SO₄²⁻');
    expect(normalizarFormulaIonica('Fe⁺³')).toBe('Fe³⁺');
  });

  test('carga depois de índice fica empilhada acima dele; sem índice, fica ao lado', () => {
    const so4 = [{ texto: 'SO', tipo: 'normal' }, { texto: '4', tipo: 'sub' }, { texto: '2-', tipo: 'sup' }];
    const p = posicionarTrechos(so4, [100, 30, 45]);
    expect(p.xs).toEqual([0, 100, 100]);
    expect(p.largura).toBe(145);
    expect(p.empilhado).toEqual([false, true, true]);
    const ca = [{ texto: 'Ca', tipo: 'normal' }, { texto: '2+', tipo: 'sup' }];
    expect(posicionarTrechos(ca, [80, 40])).toEqual({ xs: [0, 80], empilhado: [false, false], largura: 120 });
  });

  test('massa e número atômico ficam empilhados antes do símbolo, encostados nele', () => {
    const carbono = [{ texto: '14', tipo: 'sup' }, { texto: '6', tipo: 'sub' }, { texto: 'C', tipo: 'normal' }];
    expect(posicionarTrechos(carbono, [40, 20, 80])).toEqual({ xs: [0, 20, 40], empilhado: [true, true, false], largura: 120 });
    const agua = [{ texto: 'H', tipo: 'normal' }, { texto: '2', tipo: 'sub' }, { texto: '18', tipo: 'sup' }, { texto: 'O', tipo: 'normal' }];
    expect(posicionarTrechos(agua, [80, 20, 40, 90]).xs).toEqual([0, 80, 100, 140]);
  });
});

describe('Blocos iônicos: posição do Braille e segunda cor', () => {
  const base = { tipo: 'cation', valencia: 1, formula: 'Na⁺', espessuraTexto: 1.0, incluirBraille: true, cellsBraille: parseBraille('Na⁺') };
  const limites = (r, nome) => measurements.measureBoundingBox(r.partes.find(p => p.nome === nome).geometria);
  const E = PADROES_BLOCO_IONICO.espessura;

  test('centralizado (padrão): fórmula nivelada e Braille no centro; na peça de uma cor, a frente só tem Braille', () => {
    const r = geradorBlocoIonicoJSCAD(base);
    const [t0, t1] = limites(r, 'Texto da frente');
    const [b0, b1] = limites(r, 'Braille');
    expect(t1[2]).toBeCloseTo(E, 4);
    expect(t0[2]).toBeCloseTo(E - 1.5, 4);
    expect(b1[2]).toBeCloseTo(E + BRAILLE_IONICO.alturaPonto, 4);
    expect(b0[2]).toBeCloseTo(E - 1.5, 4);
    expect((b0[1] + b1[1]) / 2).toBeCloseTo(0, 4);
    expect((t0[1] + t1[1]) / 2).toBeCloseTo(0, 4);
    expect(measurements.measureBoundingBox(r.geometria)[1][2]).toBeCloseTo(E + BRAILLE_IONICO.alturaPonto, 4);
  });

  test('abaixo: Braille embaixo da fórmula em relevo, que também entra 1,5 mm no corpo', () => {
    const r = geradorBlocoIonicoJSCAD({ ...base, posicaoBraille: 'abaixo' });
    const [t0, t1] = limites(r, 'Texto da frente');
    expect(limites(r, 'Braille')[1][1]).toBeLessThan(t0[1]);
    expect(t1[2]).toBeCloseTo(E + 1, 4);
    expect(t0[2]).toBeCloseTo(E - 1.5, 4);
  });

  test('a segunda cor não encontra a gravação funda do verso', () => {
    const r = geradorBlocoIonicoJSCAD({ ...base, espessura: 3, profundidadeVerso: -2 });
    expect(limites(r, 'Texto da frente')[0][2]).toBeGreaterThanOrEqual(2.4);
    expect(limites(r, 'Braille')[0][2]).toBeGreaterThanOrEqual(2.4);
  });

  test('SO₄²⁻ num ânion: o Braille quebra antes da carga e cabe no bloco padrão', () => {
    const celas = parseBraille('SO₄²⁻');
    const { area } = calcularMedidasBlocoIonico({ tipo: 'anion', valencia: 1 });
    const linhas = quebrarBrailleIonico(celas, area.largura);
    expect(linhas.map(l => l.length)).toEqual([5, 4]);
    expect(linhas[1][0].description).toBe('Indicador de carga');
    expect(quebrarBrailleIonico(celas, 200)).toEqual([celas]);
    expect(() => geradorBlocoIonicoJSCAD({ ...base, tipo: 'anion', formula: 'SO₄²⁻', cellsBraille: celas })).not.toThrow();
  });
});

describe('Blocos iônicos: Braille da carga', () => {
  test('SO₄⁻² e SO₄²⁻ geram o mesmo Braille depois de normalizados', () => {
    const b = (t) => cellsToBrailleUnicode(parseBraille(normalizarFormulaIonica(t)));
    expect(b('SO₄⁻²')).toBe(b('SO₄²⁻'));
  });
});

describe('Blocos iônicos: texto gravado no verso', () => {
  const base = { tipo: 'cation', valencia: 1, formula: 'Na⁺', espessuraTexto: 1.0 };
  const vol = (g) => measurements.measureVolume(g);

  test('vem ligado por padrão com 0,65 mm e não muda o tamanho da peça', () => {
    const com = geradorBlocoIonicoJSCAD(base);
    const sem = geradorBlocoIonicoJSCAD({ ...base, textoVersoAtivo: false });
    expect(com.verso.ativo).toBe(true);
    expect(com.verso.profundidade).toBeCloseTo(PADROES_BLOCO_IONICO.profundidadeVerso, 5);
    expect(caixa(com.geometria)).toEqual(caixa(sem.geometria));
    expect(vol(com.geometria)).toBeLessThan(vol(sem.geometria) - 1);
    expect(sem.verso.ativo).toBe(false);
  });

  test('aceita a profundidade como -2 a 0 e quanto mais fundo, mais material sai', () => {
    const raso = geradorBlocoIonicoJSCAD({ ...base, profundidadeVerso: -0.5 });
    const fundo = geradorBlocoIonicoJSCAD({ ...base, profundidadeVerso: -2.0 });
    const zero = geradorBlocoIonicoJSCAD({ ...base, profundidadeVerso: 0 });
    expect(fundo.verso.profundidade).toBeCloseTo(2.0, 5);
    expect(vol(fundo.geometria)).toBeLessThan(vol(raso.geometria));
    expect(zero.verso.ativo).toBe(false);
  });

  test('a gravação do verso deixa ao menos 0,6 mm até a gravação da frente', () => {
    const r = geradorBlocoIonicoJSCAD({ ...base, espessura: 3, espessuraTexto: -1.5, profundidadeVerso: -2 });
    expect(r.verso.profundidade).toBeCloseTo(3 - 0.6 - 1.5, 5);
  });

  test('o texto do verso fica dentro da área livre, também no ânion', () => {
    const r = geradorBlocoIonicoJSCAD({ tipo: 'anion', valencia: 2, formula: 'SO₄²⁻', espessuraTexto: 0 });
    expect(r.verso.ativo).toBe(true);
    expect(caixa(r.geometria)).toEqual([PADROES_BLOCO_IONICO.largura, PADROES_BLOCO_IONICO.altura * 2, PADROES_BLOCO_IONICO.espessura]);
  });

  test('o texto do verso é espelhado em Y: lido certo ao virar o bloco no eixo X', () => {
    // No "L" de teste, o quadrado fica no alto do texto. Visto de baixo, depois
    // de virar o bloco no eixo X, o alto do texto precisa ficar no Y menor do modelo.
    const p = { ...base, formula: 'KCl', espessuraTexto: 0, profundidadeVerso: -1 };
    const r = geradorBlocoIonicoJSCAD(p);
    const liso = geradorBlocoIonicoJSCAD({ ...p, textoVersoAtivo: false });
    const [[x0, y0], [x1, y1]] = measurements.measureBoundingBox(r.geometria);
    const cy = (y0 + y1) / 2;
    const fatia = (ya, yb) => primitives.cuboid({ size: [x1 - x0 + 2, yb - ya, 0.5], center: [(x0 + x1) / 2, (ya + yb) / 2, 0.25] });
    const removido = (ya, yb) => measurements.measureVolume(booleans.intersect(liso.geometria, fatia(ya, yb)))
      - measurements.measureVolume(booleans.intersect(r.geometria, fatia(ya, yb)));
    const embaixo = removido(y0 - 1, cy);
    const emCima = removido(cy, y1 + 1);
    // Canto (alto do texto) fica na metade de Y menor; barra (base do texto,
    // mais larga) na metade de Y maior.
    expect(embaixo).toBeGreaterThan(1);
    expect(emCima).toBeGreaterThan(embaixo * 1.5);
  });
});
