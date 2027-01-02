import { describe, expect, test, vi } from 'vitest';
import { booleans, measurements, primitives, transforms } from '@jscad/modeling';

// O texto vetorial precisa do canvas do navegador: aqui ele vira um "L".
// Sem os laços, a peça sai pelos cortes 3D do JSCAD em vez da montagem direta.
const texto = vi.hoisted(() => ({ comLacos: true }));
vi.mock('../textoRelevo3d', async (original) => ({
  ...(await original()),
  gerarTextoRelevo: ({ alturaTextoMM: h, espessura }) => {
    const e = Math.abs(espessura);
    const barra = transforms.translate([h, h / 4, 0], primitives.cuboid({ size: [2 * h, h / 2, e] }));
    const canto = transforms.translate([h / 4, h / 2, 0], primitives.cuboid({ size: [h / 2, h, e] }));
    const lacos = texto.comLacos ? [[[0, 0], [2 * h, 0], [2 * h, h / 2], [h / 2, h / 2], [h / 2, h], [0, h]]] : undefined;
    return { geometria: booleans.union(barra, canto), lacos, largura: 2 * h, altura: h };
  }
}));

import { arestasAbertas } from './malha';
import { executarGeracao } from '../gerador3d/executar';
import { corDosDetalhes } from '../gerador3d/cores';
import { arquivo3mf, modelo3mfXml } from '../gerador3d/arquivo3mf';
import { strFromU8, unzipSync } from 'fflate';
import { estimarPlacaBraille, passaDaMesa, LIMITE_MESA_MM, MEDIDAS_BRAILLE_NORMA } from '../brailleMedidas';
import { parseBraille, quebrarLinhas } from '../utils/brailleParser';
import { geradorGiroscopioJSCAD } from '../giroscopio3d';
import { PADROES_BLOCO_IONICO } from '../blocoIonicoLayout';

// Lê o STL como o fatiador: vértices iguais viram o mesmo ponto.
const lerStl = (stl) => {
  const v = new DataView(stl); const ids = new Map(); const pontos = []; const indices = [];
  for (let t = 0; t < v.getUint32(80, true); t++) {
    for (let k = 0; k < 3; k++) {
      const p = [0, 4, 8].map(e => v.getFloat32(96 + t * 50 + k * 12 + e, true));
      const chave = p.join(' ');
      if (!ids.has(chave)) { ids.set(chave, ids.size); pontos.push(p); }
      indices.push(ids.get(chave));
    }
  }
  const volume = indices.reduce((s, _, i) => {
    if (i % 3) return s;
    const [a, b, c] = [0, 1, 2].map(k => pontos[indices[i + k]]);
    return s + (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6;
  }, 0);
  return { indices, volume };
};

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

describe('malha do Monocor STL', () => {
  const verso = { ativo: true, espessura: -0.6, tamanho: 6.3, texto: 'H₂O', quebrarLinhas: true };
  const braille = (config3D, extra) => ['braille', { celas: parseBraille('H2O'), config3D, textoVerso: { ...verso, ...extra } }];
  const ionico = (ion) => ['ionico', { ionConfig: { ...PADROES_BLOCO_IONICO, formula: 'Ca²⁺', incluirBraille: true, ...ion }, celasBraille: parseBraille('Ca2+') }];
  const pecas = {
    'Braille com verso gravado': braille({}),
    'Braille com verso em relevo': braille({}, { espessura: 0.8 }),
    'Braille com borda arredondada': braille({ borda: 0.5 }),
    'cátion +2 com Braille': ionico({ tipo: 'cation', valencia: 2 }),
    'ânion -2 com Braille': ionico({ tipo: 'anion', valencia: 2 }),
    'cátion com texto em relevo': ionico({ tipo: 'cation', valencia: 1, incluirBraille: false }),
    'cátion com texto gravado': ionico({ tipo: 'cation', valencia: 1, incluirBraille: false, espessuraTexto: -1 })
  };

  test.each(Object.entries(pecas))('%s: fechada, e igual à dos cortes 3D', async (_, [tipo, dados]) => {
    const direta = await executarGeracao(tipo, dados);
    texto.comLacos = false;
    const cortes = await executarGeracao(tipo, dados).finally(() => { texto.comLacos = true; });
    const malha = lerStl(direta.stl);
    expect(arestasAbertas(malha)).toBe(0);
    expect(arestasAbertas(lerStl(cortes.stl))).toBe(0);
    expect(direta.medidas).toEqual(cortes.medidas);
    expect(Math.abs(malha.volume / lerStl(cortes.stl).volume - 1)).toBeLessThan(1e-4);
    direta.partes.forEach((p, i) => {
      expect(arestasAbertas(p), p.nome).toBe(0);
      expect(limitesY(p)[0]).toBeCloseTo(limitesY(cortes.partes[i])[0], 3);
      expect(limitesY(p)[1]).toBeCloseTo(limitesY(cortes.partes[i])[1], 3);
    });
  });

  test('bolinhas que se tocam ou na borda arredondada: a peça continua fechada', async () => {
    for (const config of [{ distPontos: 1.8 }, { borda: 2 }, { margem: 1 }]) {
      const r = await executarGeracao(...braille(config));
      expect(arestasAbertas(lerStl(r.stl)), JSON.stringify(config)).toBe(0);
    }
  });
});

describe('giroscópio colorido (3MF)', () => {
  const alturasZ = ({ vertices }) => {
    const zs = vertices.filter((_, i) => i % 3 === 2);
    return [zs.reduce((a, b) => Math.min(a, b)), zs.reduce((a, b) => Math.max(a, b))];
  };
  const neonio = { simbolo: 'Ne', numeroAtomico: '10', massa: '20.1797', numCamadas: 2, camadas: [2, 8] };
  const gerar = (config) => executarGeracao('giroscopio', { config: { ...neonio, ...config } });

  test('cada triângulo vai para a peça móvel certa, para girar os anéis no visualizador', async () => {
    const casos = [{ furoChaveiro: true }, { simbolo: 'H', numeroAtomico: '1', massa: '1.008', numCamadas: 1, camadas: [1] },
      { numCamadas: 7, camadas: [2, 8, 18, 32, 32, 18, 8] }];
    for (const caso of casos) {
      const r = await gerar(caso);
      const { eixos, raios, altura, folga, triangulos, triangulosDasPartes } = r.giro;
      expect(eixos).toHaveLength(raios.length);
      eixos.slice(1).forEach((e, k) => expect(e).not.toBe(eixos[k]));
      expect(new DataView(r.stl).getUint32(80, true)).toBe(triangulos.length);

      // Nenhum triângulo fica numa peça que ele não alcança, e cada anel recebe o
      // disco inteiro: o raio máximo dele é o da peça, e os pinos vão com ele.
      const visao = new DataView(r.stl);
      const alcance = raios.map(() => 0); const perto = raios.map(() => Infinity);
      triangulos.forEach((k, t) => {
        for (let v = 0; v < 3; v++) {
          const [x, y, z] = [0, 4, 8].map(d => visao.getFloat32(84 + 50 * t + 12 + 12 * v + d, true));
          const d = Math.hypot(x, y, z - altura);
          alcance[k] = Math.max(alcance[k], d); perto[k] = Math.min(perto[k], d);
        }
      });
      raios.forEach((raio, k) => {
        expect(Math.abs(alcance[k] - raio)).toBeLessThan(folga / 2 + 0.02);
        // O pino do anel entra na peça de dentro: o ponto mais perto do centro fica antes da borda dela.
        if (k) { expect(perto[k]).toBeLessThan(raios[k - 1]); expect(perto[k]).toBeGreaterThan(raios[k - 1] - 2.5); }
      });

      // Peça colorida: o texto é só do núcleo, e as bolinhas, só dos anéis.
      const pecasDa = (nome) => [...new Set(triangulosDasPartes[r.partes.findIndex(p => p.nome === nome)])].sort();
      expect(pecasDa('Corpo')).toEqual(raios.map((_, k) => k));
      expect(pecasDa('Texto do núcleo')).toEqual([0]);
      expect(pecasDa('Elétrons')).toEqual(raios.map((_, k) => k).slice(1));
    }
  }, 60_000);

  test('corpo, texto do núcleo e elétrons separados, fechados e presos no corpo', async () => {
    const r = await gerar({});
    expect(r.partes.map(p => [p.nome, p.detalhe])).toEqual([['Corpo', false], ['Texto do núcleo', true], ['Elétrons', true]]);
    r.partes.forEach(p => expect(arestasAbertas(p), p.nome).toBe(0));
    // Espessura 5 mm; texto com 0,8 mm de relevo; bolinha com 1,2 mm de raio.
    const [baixoCorpo, topoCorpo] = alturasZ(parteDe(r, 'Corpo'));
    expect([baixoCorpo, topoCorpo].map(n => +n.toFixed(3))).toEqual([0, 5]);
    const [baixoTexto, topoTexto] = alturasZ(parteDe(r, 'Texto do núcleo'));
    // O texto entra um pouco menos que 1,5 mm: embaixo dele passa o furo do pino.
    expect(baixoTexto).toBeCloseTo(3.7, 1);
    expect(topoTexto).toBeCloseTo(5.8, 3);
    const [baixoEletrons, topoEletrons] = alturasZ(parteDe(r, 'Elétrons'));
    expect(baixoEletrons).toBeCloseTo(3.5, 3);
    expect(topoEletrons).toBeCloseTo(6.2, 3);
  }, 60000);

  test('peça fina: a segunda cor não chega ao furo do pino', async () => {
    const config = { espessura: 5.6, diametroEletron: 2 };
    const r = await gerar(config);
    const { pecas } = geradorGiroscopioJSCAD({ ...neonio, ...config, espessuraTexto: 0 });
    // Cada pino de elétron fica inteiro dentro do anel dele: nada sobra no vão nem no furo.
    const { partes } = geradorGiroscopioJSCAD({ ...neonio, ...config });
    const abaixoDaFace = transforms.translate([0, 0, 5.6 / 2 - 0.1], primitives.cuboid({ size: [100, 100, 5.6] }));
    const pinos = booleans.intersect(partes.find(p => p.nome === 'Elétrons').geometria, abaixoDaFace);
    const dentro = booleans.intersect(pinos, booleans.union(...pecas));
    expect(measurements.measureVolume(pinos)).toBeGreaterThan(1);
    expect(measurements.measureVolume(dentro)).toBeCloseTo(measurements.measureVolume(pinos), 1);
    r.partes.forEach(p => expect(arestasAbertas(p), p.nome).toBe(0));
  }, 60000);

  test('furo de chaveiro: corta o corpo, com a malha fechada nas duas versões', async () => {
    const sem = await gerar({ numCamadas: 1, camadas: [2], larguraAnel: 5.5 });
    const com = await gerar({ numCamadas: 1, camadas: [2], larguraAnel: 5.5, furoChaveiro: true });
    expect(com.partes.map(p => p.nome)).toEqual(sem.partes.map(p => p.nome));
    com.partes.forEach(p => expect(arestasAbertas(p), p.nome).toBe(0));
    const malha = lerStl(com.stl);
    expect(arestasAbertas(malha)).toBe(0);
    expect(com.medidas).toEqual(sem.medidas); // nada sai para fora da peça
    // Túnel de 2,5 mm de diâmetro com cerca de 11 mm de comprimento.
    const cortado = lerStl(sem.stl).volume - malha.volume;
    expect(cortado).toBeGreaterThan(45);
    expect(cortado).toBeLessThan(62);
    // As bolinhas do anel furado não descem até o túnel (que vai até 3,75 mm).
    expect(alturasZ(parteDe(com, 'Elétrons'))[0]).toBeGreaterThanOrEqual(3.75);
  }, 60000);

  test('sem relevo no texto, só os elétrons ficam na segunda cor', async () => {
    const r = await gerar({ espessuraTexto: 0 });
    expect(r.partes.map(p => p.nome)).toEqual(['Corpo', 'Elétrons']);
  }, 60000);
});
