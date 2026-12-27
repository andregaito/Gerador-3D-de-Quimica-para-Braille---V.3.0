import { describe, expect, test, vi } from 'vitest';
import { booleans, measurements, primitives } from '@jscad/modeling';

// O texto vetorial precisa do canvas do navegador. Nos testes, cada texto
// vira um retângulo com 0,6 x altura de largura por caractere, com dois furos
// (como o "8").
vi.mock('../textoRelevo3d', async (original) => {
  const real = await original();
  return {
    ...real,
    gerarTextoContorno2D: ({ texto, alturaTextoMM = 6 }) => {
      if (!texto || !texto.trim()) return null;
      const w = 0.6 * alturaTextoMM * texto.length;
      const h = alturaTextoMM;
      const retangulo = (lw, lh, cy) => primitives.rectangle({ size: [lw, lh], center: [w / 2, cy] });
      const forma = booleans.subtract(retangulo(w, h, h / 2), retangulo(w / 2, h / 4, h / 4), retangulo(w / 2, h / 4, 3 * h / 4));
      const laco = (lw, lh, cy) => [[(w - lw) / 2, cy - lh / 2], [(w + lw) / 2, cy - lh / 2], [(w + lw) / 2, cy + lh / 2], [(w - lw) / 2, cy + lh / 2]];
      const lacos = [laco(w, h, h / 2), laco(w / 2, h / 4, h / 4).reverse(), laco(w / 2, h / 4, 3 * h / 4).reverse()];
      return { forma, lacos, largura: w, altura: h };
    }
  };
});

import {
  calcularMedidasRegua, marcacoesEscala, ajustarMeioCm, caixaElemento, foraDaArea, PADROES_REGUA, MARGEM_ESCALA
} from '../reguaLayout';
import { geradorReguaJSCAD } from '../regua3d';
import { executarGeracao } from '../gerador3d/executar';
import { arestasAbertas } from './malha';
import { FORMAS_REGUA, svgDaForma, formaPorId } from '../reguaFormas';

const caixa = (geom) => {
  const [[x0, y0, z0], [x1, y1, z1]] = measurements.measureBoundingBox(geom);
  return { x: +(x1 - x0).toFixed(2), y: +(y1 - y0).toFixed(2), z: +(z1 - z0).toFixed(2), z0: Math.abs(+z0.toFixed(3)) };
};

describe('Réguas: medidas de 0,5 em 0,5 cm', () => {
  test('comprimento e largura sempre múltiplos de 0,5 cm, entre 2 e 20 cm', () => {
    expect(ajustarMeioCm(8.3)).toBe(8.5);
    expect(ajustarMeioCm(8.2)).toBe(8);
    expect(ajustarMeioCm(1)).toBe(2);
    expect(ajustarMeioCm(35)).toBe(20);
    expect(ajustarMeioCm('abc')).toBe(2);
  });

  test('a escala começa a 2,5 mm da ponta e termina num traço de meio cm ou cm', () => {
    for (let cm = 2; cm <= 20; cm += 0.5) {
      const esc = marcacoesEscala(cm * 10);
      const ultimo = esc.tracos[esc.tracos.length - 1];
      expect(esc.tracos[0].x).toBe(MARGEM_ESCALA);
      expect(ultimo.x).toBeCloseTo(cm * 10 - MARGEM_ESCALA, 6);
      expect(['media', 'longa']).toContain(ultimo.tipo);
      expect(esc.tracos.length).toBe(cm * 10 - 2 * MARGEM_ESCALA + 1);
    }
  });

  test('régua base de 9 cm tem números de 0 a 8 (zero a 5 mm da ponta)', () => {
    const esc = marcacoesEscala(90);
    expect(esc.numeros.map(n => n.valor)).toEqual(['0', '1', '2', '3', '4', '5', '6', '7', '8']);
  });

  test('gravações da frente e do verso nunca se encontram', () => {
    const m = calcularMedidasRegua({ espessura: 1.2, profundidadeMarca: 1.5, profundidadeVerso: 1.5 });
    expect(m.profundidadeMarca + m.profundidadeVerso).toBeLessThanOrEqual(1.2 - 0.4 + 1e-9);
  });

  test('largura pequena demais com duas escalas avisa', () => {
    expect(calcularMedidasRegua({ larguraCm: 2 }).erros.length).toBe(1);
    expect(calcularMedidasRegua({ larguraCm: 2, escalaInferior: false }).erros.length).toBe(0);
  });
});

describe('Réguas: área útil dos recortes', () => {
  test('caixa de um elemento girado 90° troca largura e altura', () => {
    const b = caixaElemento({ x: 10, y: 10, w: 15, h: 17.32, rot: 90 });
    expect(b.x1 - b.x0).toBeCloseTo(17.32, 6);
    expect(b.y1 - b.y0).toBeCloseTo(15, 6);
  });

  test('elemento fora da área é detectado', () => {
    const { area } = calcularMedidasRegua(PADROES_REGUA);
    expect(foraDaArea({ x: 40, y: 27.5, w: 10, h: 10, rot: 0 }, area)).toBe(false);
    expect(foraDaArea({ x: 40, y: 5, w: 10, h: 10, rot: 0 }, area)).toBe(true);
  });
});

describe('Réguas: modelo 3D', () => {
  test('padrão = modelo base: 90 x 60 x 1,8 mm, deitada, apoiada em Z = 0', () => {
    const { geometria } = geradorReguaJSCAD({});
    const c = caixa(geometria);
    expect(c).toMatchObject({ x: 90, y: 60, z: 1.8, z0: 0 });
  });

  test('relevo positivo e negativo não mudam as medidas externas', () => {
    for (const relevoEscala of ['positivo', 'negativo']) {
      const c = caixa(geradorReguaJSCAD({ relevoEscala, comprimentoCm: 8.5, larguraCm: 5.5, espessura: 2 }).geometria);
      expect(c).toMatchObject({ x: 85, y: 55, z: 2, z0: 0 });
    }
  });

  test('relevo positivo rebaixa a faixa e o negativo só grava os traços', () => {
    const base = { profundidadeVerso: 0 };
    const liso = measurements.measureVolume(geradorReguaJSCAD({ ...base, profundidadeMarca: 0 }).geometria);
    const pos = measurements.measureVolume(geradorReguaJSCAD({ ...base, relevoEscala: 'positivo' }).geometria);
    const neg = measurements.measureVolume(geradorReguaJSCAD({ ...base, relevoEscala: 'negativo' }).geometria);
    // No positivo sai quase toda a faixa (2 faixas de ~88 x 9 mm x 0,55); no negativo, só os traços.
    expect(liso - pos).toBeGreaterThan(500);
    expect(liso - neg).toBeGreaterThan(20);
    expect(liso - neg).toBeLessThan(liso - pos);
  });

  test('recorte passante atravessa a régua inteira', () => {
    const quadrado = [[[40, 25], [50, 25], [50, 35], [40, 35]]];
    const sem = geradorReguaJSCAD({ espessura: 2 }).geometria;
    const com = geradorReguaJSCAD({ espessura: 2 }, [{ contornos: quadrado }]).geometria;
    const volSem = measurements.measureVolume(sem);
    const volCom = measurements.measureVolume(com);
    // 10 x 10 mm atravessando 2 mm de espessura = 200 mm³ a menos
    expect(volSem - volCom).toBeCloseTo(200, 0);
  });

  test('o verso tem a assinatura gravada (volume menor que sem ela)', () => {
    const com = geradorReguaJSCAD({ escalaSuperior: false, escalaInferior: false });
    const sem = geradorReguaJSCAD({ escalaSuperior: false, escalaInferior: false, profundidadeVerso: 0 });
    expect(com.verso.ativo).toBe(true);
    expect(measurements.measureVolume(sem.geometria) - measurements.measureVolume(com.geometria)).toBeGreaterThan(5);
  });

  test('a assinatura cabe no comprimento mesmo na régua de 2 cm', () => {
    const r = geradorReguaJSCAD({ comprimentoCm: 2, larguraCm: 4 });
    expect(r.verso.largura).toBeLessThanOrEqual(20 - 2 * (MARGEM_ESCALA + 0.5) + 1e-6);
  });

  test('os recortes do modelo base cabem na área útil da régua padrão', () => {
    const { area } = calcularMedidasRegua(PADROES_REGUA);
    FORMAS_REGUA.filter(fm => fm.posicaoBase).forEach(fm => {
      const [w, h] = fm.tamanho(1.2);
      expect(foraDaArea({ x: fm.posicaoBase[0], y: fm.posicaoBase[1], w, h, rot: 0 }, area), fm.id).toBe(false);
    });
  });
});

describe('Réguas: peça colorida (3MF)', () => {
  const volume = (g) => measurements.measureVolume(g);
  const furo = [{ contornos: [[[40, 25], [50, 25], [50, 35], [40, 35]]] }];
  const faixaZ = (p) => { const [[, , z0], [, , z1]] = measurements.measureBoundingBox(p.geometria); return [z0, z1]; };

  test('positivo: escala e borda na segunda cor, e as partes somam a mesma régua do STL', async () => {
    const { geometria, partes } = geradorReguaJSCAD({}, furo);
    expect(partes.map(p => [p.nome, p.detalhe])).toEqual([['Corpo', false], ['Escala e borda', true]]);
    expect(volume(partes[0].geometria) + volume(partes[1].geometria)).toBeCloseTo(volume(geometria), 0);
    const [z0, z1] = faixaZ(partes[1]);
    expect(z1).toBeCloseTo(1.8, 3);
    expect(z0).toBeCloseTo(1.25 - 0.375, 3); // presa no corpo, longe da gravação do verso
    const r = await executarGeracao('regua', { config: {}, recortes: furo });
    r.partes.forEach(p => expect(arestasAbertas(p), p.nome).toBe(0));
  });

  test('negativo: a segunda cor fica no fundo da gravação', async () => {
    const config = { relevoEscala: 'negativo' };
    const { geometria, partes } = geradorReguaJSCAD(config, furo);
    expect(partes.map(p => p.nome)).toEqual(['Corpo', 'Escala']);
    expect(volume(partes[0].geometria) + volume(partes[1].geometria)).toBeCloseTo(volume(geometria), 0);
    expect(faixaZ(partes[1])[1]).toBeCloseTo(1.25, 3);
    const r = await executarGeracao('regua', { config, recortes: furo });
    r.partes.forEach(p => expect(arestasAbertas(p), p.nome).toBe(0));
  });

  test('só uma escala, ou nenhuma: as partes continuam somando a régua do STL', () => {
    for (const config of [{ escalaInferior: false }, { escalaSuperior: false, moldura: 0 }, { escalaSuperior: false, escalaInferior: false }]) {
      const { geometria, partes } = geradorReguaJSCAD(config);
      expect(partes).toHaveLength(2);
      expect(volume(partes[0].geometria) + volume(partes[1].geometria)).toBeCloseTo(volume(geometria), 0);
    }
  });
});

describe('Réguas: formas pré-carregadas', () => {
  test('hexágono padrão mede 15 x 17,32 mm', () => {
    expect(formaPorId('hexagono').tamanho(1.2)).toEqual([15, 17.32]);
  });

  test('toda forma gera SVG válido no tamanho pedido', () => {
    FORMAS_REGUA.forEach(fm => {
      const [w, h] = fm.tamanho(1.2);
      const svg = svgDaForma(fm.id, w, h, 1.2);
      expect(svg).toContain(`viewBox="0 0 ${w} ${h}"`);
      expect(svg).not.toContain('NaN');
    });
  });
});
