import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { Euler, Vector3 } from 'three';
import { DOBRADICAS, LADO, lerPecas, passoDaMontagem, PASSOS, poseDaMontagem, TIPOS_DE_DADO } from '../components/dados/pecasDado';

const bin = readFileSync(new URL('../assets/dados-radioativos.bin', import.meta.url));
const pecas = lerPecas(bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength));

const dobrar = (ponto, nome, angulo) => {
  const { pivo, eixo, sentido } = DOBRADICAS[nome];
  const giro = new Euler(eixo === 'x' ? sentido * angulo : 0, eixo === 'y' ? sentido * angulo : 0, 0);
  return ponto.sub(new Vector3(...pivo)).applyEuler(giro).add(new Vector3(...pivo));
};

// Caixa do dado, na peça, com todas as partes em uma pose.
const caixa = (tipo, pose) => {
  const min = [Infinity, Infinity, Infinity]; const max = min.map(v => -v);
  ['base', ...Object.keys(DOBRADICAS)].forEach(nome => {
    const { posicoes } = pecas[`${nome}-${tipo.marcadas.includes(nome) ? 'marcada' : 'lisa'}`];
    for (let i = 0; i < posicoes.length; i += 3) {
      const v = new Vector3(posicoes[i], posicoes[i + 1], posicoes[i + 2]);
      if (nome === 'tampa') { dobrar(v, 'tampa', pose.tampa); dobrar(v, 'frente', pose.laterais); }
      else if (nome !== 'base') dobrar(v, nome, pose.laterais);
      v.toArray().forEach((c, e) => { min[e] = Math.min(min[e], c); max[e] = Math.max(max[e], c); });
    }
  });
  return { min, max, tamanho: max.map((m, e) => m - min[e]) };
};

describe('Dados radioativos: peças do visualizador', () => {
  it('há um tipo para cada quantidade de 1 a 5 faces, com malha marcada para cada símbolo', () => {
    expect(TIPOS_DE_DADO.map(t => t.faces)).toEqual([1, 2, 3, 4, 5]);
    TIPOS_DE_DADO.forEach(t => {
      expect(new Set(t.marcadas).size).toBe(t.faces);
      t.marcadas.forEach(nome => expect(pecas[`${nome}-marcada`].simbolo.length).toBeGreaterThan(0));
    });
  });

  it('a peça plana tem as medidas do 3MF e o dado montado fecha em um cubo', () => {
    TIPOS_DE_DADO.forEach(tipo => {
      const plana = caixa(tipo, poseDaMontagem(0)).tamanho;
      expect(plana[0]).toBeCloseTo(3 * LADO, 0);
      expect(plana[1]).toBeCloseTo(4 * LADO, 0);
      const montado = caixa(tipo, poseDaMontagem(1));
      montado.tamanho.forEach(aresta => expect(Math.abs(aresta - LADO)).toBeLessThan(0.5));
      // O centro usado no giro final é o centro do cubo.
      const { centro } = poseDaMontagem(1);
      centro.forEach((c, e) => expect(Math.abs(c - (montado.min[e] + montado.max[e]) / 2)).toBeLessThan(0.1));
    });
  });

  it('os passos avançam em ordem, da peça plana ao dado montado', () => {
    const passos = Array.from({ length: 101 }, (_, i) => passoDaMontagem(i / 100));
    expect(passos).toEqual([...passos].sort((a, b) => a - b));
    expect([...new Set(passos)]).toEqual(PASSOS.map((_, i) => i));
  });
});
