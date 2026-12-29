import { describe, expect, test } from 'vitest';
import { elemento } from '../../elementos';
import { montarModelo } from '../../modelos';
import { lugaresDasEtiquetas } from '../../etiquetas';
import { distancia, escalar, sub, unitario, vetorial } from '../../vetores';
import { calcular, spinDe } from '../calculo';
import { cargasParciais } from '../../polaridade';
import { encaixar } from '../algebra';
import { estudar } from '../estudar';
import { densidadeNaGrade, mapaDoPotencial, nuvemDoOrbital, potencialEm } from '../superficies';
import { vibracoes } from '../vibracoes';

const agua = {
  atomos: [{ id: 1, z: 8, q: 0, p: [0, 0.066772, 0] }, { id: 2, z: 1, q: 0, p: [0.763466, -0.529952, 0] }, { id: 3, z: 1, q: 0, p: [-0.763466, -0.529952, 0] }],
  ligacoes: [{ a: 1, b: 2, o: 1 }, { a: 1, b: 3, o: 1 }]
};
// Pontos (bohr, nas posições do MOPAC) para comparar o potencial.
const PONTOS = [[3, 0, 0], [0, 4, 0], [-3, 1, 1], [1, 1, 4], [5, 5, 2]];
const PYSCF = [0.083305, 0.028844, 0.0071, 0.000361, 0.007387];
const atomo = (z, q = 0) => ({ atomos: [{ id: 1, z, q, p: [0, 0, 0] }], ligacoes: [] });

describe('orbitais e potencial', () => {
  test('água: energias do AM1, dipolo e potencial iguais aos de outros programas', async () => {
    const base = await calcular(agua);
    expect(base.metodo).toBe('AM1');
    expect(base.ocupacao).toEqual([2, 2, 2, 2, 0, 0]);
    // Valores medidos, para comparar: primeira ionização 12,6 eV e dipolo 1,85 D.
    expect(base.bruto.orbitals[3].energy).toBeCloseTo(-12.46, 1);
    expect(base.dipolo).toBeCloseTo(1.86, 1);
    const { preparo } = base;
    // Referência: mesma base e mesmos coeficientes no PySCF 2 (integral int1e_rinv).
    const V = potencialEm(preparo, PONTOS.flat());
    V.forEach((v, i) => expect(v).toBeCloseTo(PYSCF[i], 4));
    const { campo, grade } = densidadeNaGrade(preparo);
    expect(campo.reduce((s, v) => s + v, 0) * grade.h ** 3).toBeCloseTo(8, 0); // elétrons de valência
    const { positiva, negativa } = nuvemDoOrbital(preparo, 3); // par isolado: dois lobos iguais
    expect(positiva.indices.length).toBeGreaterThan(300);
    expect(Math.abs(positiva.indices.length / negativa.indices.length - 1)).toBeLessThan(0.05);
  });

  test('o potencial é negativo no oxigênio e positivo nos hidrogênios, no lugar do desenho', async () => {
    const m = await estudar('potencial', agua);
    const perto = (v) => { const i = m.valores.indexOf(v) * 3; const p = Array.from(m.vertices.slice(i, i + 3)); return agua.atomos.reduce((a, b) => (distancia(b.p, p) < distancia(a.p, p) ? b : a)).z; };
    expect(m.minimo).toBeLessThan(-100);
    expect(m.maximo).toBeGreaterThan(100);
    expect(perto(m.minimo)).toBe(8);
    expect(perto(m.maximo)).toBe(1);
  });

  test('δ⁻ e δ⁺ como nos livros', async () => {
    const parciais = async (id) => { const mol = montarModelo(id); return cargasParciais(mol, (await calcular(mol)).cargas).map((s, i) => `${mol.atomos[i].z}${s > 0 ? '+' : s < 0 ? '-' : ''}`).join(' '); };
    expect(await parciais('agua')).toBe('8- 1+ 1+');
    expect(await parciais('cloreto-hidrogenio')).toBe('17- 1+');
    expect(await parciais('gas-carbonico')).toBe('8- 6+ 8-');
    expect(await parciais('metano')).toBe('6 1 1 1 1');
    expect(await parciais('nitrogenio')).toBe('7 7');
    expect(await parciais('propanona')).toBe('6 6+ 8- 6 1 1 1 1 1 1');
    // O AM1 dá carga quase nula, ou de sinal trocado, a um dos átomos destas.
    expect(await parciais('acido-cianidrico')).toBe('6+ 7- 1');
    expect(await parciais('cloroformio')).toBe('17- 6+ 17- 17- 1');
    expect(await parciais('etanol')).toBe('6 6+ 8- 1 1 1 1 1 1+');
    // N–O: a diferença é de 0,4 exatos, que em ponto flutuante dá um pouco menos.
    expect(await parciais('nitrato')).toBe('8- 7+ 8- 8-');
    // A carga formal do carbono é negativa: não vira δ⁺.
    expect(await parciais('cianeto')).toBe('6 7-');
    // Cl–O (0,28) e S–H (0,38) ficam abaixo de 0,4, mas o cálculo mostra que são polares.
    expect(await parciais('acido-cloroso')).toBe('8- 17+ 8- 1+');
    expect(await parciais('acido-perclorico')).toBe('8- 17+ 8- 8- 8- 1+');
    expect(await parciais('sulfeto-hidrogenio')).toBe('16- 1+ 1+');
    // Só oxigênio: os polos vêm das cargas formais.
    expect(await parciais('ozonio')).toBe('8- 8+ 8-');
  });

  test('a superfície do potencial é lisa e fica na densidade pedida', async () => {
    for (const id of ['acido-cianidrico', 'agua', 'acido-sulfurico', 'cloreto-sodio']) {
      const { preparo } = await calcular(montarModelo(id));
      const m = mapaDoPotencial(preparo);
      // Ângulo entre a face e as normais dela: a escada da v4.4.0 passava de 40° em muitas faces.
      let tortas = 0;
      for (let i = 0; i < m.indices.length; i += 3) {
        const [a, b, c] = [0, 1, 2].map(k => m.indices[i + k] * 3);
        const p = (j) => Array.from(m.vertices.slice(j, j + 3));
        const face = unitario(vetorial(sub(p(b), p(a)), sub(p(c), p(a))));
        if (Math.abs(escalar(face, Array.from(m.normais.slice(a, a + 3)))) < Math.cos(25 * Math.PI / 180)) tortas++;
      }
      expect(tortas / (m.indices.length / 3), id).toBeLessThan(0.02);
    }
  });

  test('as bolinhas δ ficam fora da superfície e não se cobrem', { timeout: 20_000 }, async () => {
    for (const id of ['acido-cianidrico', 'cloroformio', 'tetracloreto-carbono', 'glicose', 'cloreto-sodio']) {
      const mol = montarModelo(id);
      const m = await estudar('potencial', mol);
      const noLugar = { ...mol, atomos: mol.atomos.map((a, i) => ({ ...a, p: m.posicoes[i] })) };
      const parciais = cargasParciais(noLugar, m.cargas);
      const lugares = lugaresDasEtiquetas(noLugar, parciais, m);
      expect(lugares.map(Boolean), id).toEqual(parciais.map(Boolean));
      const postas = lugares.filter(Boolean);
      postas.forEach((p, i) => {
        let perto = { d: Infinity };
        for (let k = 0; k < m.vertices.length; k += 3) { const d = Math.hypot(p[0] - m.vertices[k], p[1] - m.vertices[k + 1], p[2] - m.vertices[k + 2]); if (d < perto.d) perto = { d, k }; }
        const { k } = perto;
        expect(escalar(sub(p, m.vertices.slice(k, k + 3)), m.normais.slice(k, k + 3)), `${id} ${i}`).toBeGreaterThan(0.2);
        postas.slice(i + 1).forEach(q => expect(distancia(p, q), id).toBeGreaterThan(0.6));
      });
    }
  });

  test('cada bolinha δ fica junto do seu átomo, em uma área da cor dela', async () => {
    for (const id of ['acido-cloroso', 'acido-perclorico', 'agua', 'gas-carbonico', 'nitrato', 'cloroformio', 'cloreto-sodio']) {
      const mol = montarModelo(id); const m = await estudar('potencial', mol);
      const noLugar = { ...mol, atomos: mol.atomos.map((a, i) => ({ ...a, p: m.posicoes[i] })) };
      const parciais = cargasParciais(noLugar, m.cargas);
      const medio = [...m.valores].sort((a, b) => a - b)[m.valores.length >> 1];
      lugaresDasEtiquetas(noLugar, parciais, m).forEach((p, i) => {
        if (!p) return;
        const ate = noLugar.atomos.map(a => distancia(p, a.p) - elemento(a.z).vdw);
        // O C do clorofórmio está coberto pelos três Cl e quase não tem superfície dele.
        if (id !== 'cloroformio' || noLugar.atomos[i].z !== 6) expect(ate.indexOf(Math.min(...ate)), `${id} ${i}`).toBe(i);
        let [perto, valor] = [Infinity, 0];
        for (let k = 0; k < m.valores.length; k++) { const d = Math.hypot(p[0] - m.vertices[k * 3], p[1] - m.vertices[k * 3 + 1], p[2] - m.vertices[k * 3 + 2]); if (d < perto) { perto = d; valor = m.valores[k]; } }
        expect((valor - medio) * parciais[i] / (m.maximo - m.minimo), `${id} ${i}`).toBeGreaterThan(-0.05);
      });
    }
  });

  test('não aparece superfície dentro dos átomos da terceira linha', async () => {
    expect((await estudar('potencial', montarModelo('acido-sulfurico'))).maximo).toBeLessThan(600);
  });

  test('oxigênio com dois elétrons desemparelhados e radicais com um', async () => {
    const o2 = await estudar('orbitais', montarModelo('oxigenio'));
    expect(o2.ocupacao.filter(o => o === 1)).toHaveLength(2);
    const metila = { atomos: montarModelo('metano').atomos.slice(0, 4), ligacoes: montarModelo('metano').ligacoes.filter(l => l.b < 5) };
    expect(spinDe(metila)).toBe('doublet');
    expect(spinDe(atomo(7))).toBe('quartet');
    expect(spinDe(montarModelo('amonio'))).toBe('singlet');
  });

  test('avisa quando o método muda a forma da molécula', async () => {
    expect((await estudar('orbitais', montarModelo('trifluoreto-cloro'))).outraForma).toBe(true); // T vira triângulo
    expect((await estudar('orbitais', montarModelo('fenol'))).outraForma).toBe(false);
  });

  test('elementos: usa outro método quando falta no AM1, e o de Hückel quando falta em todos', async () => {
    const selano = { atomos: [{ id: 1, z: 34, q: 0, p: [0, 0, 0] }, { id: 2, z: 1, q: 0, p: [1.46, 0, 0] }, { id: 3, z: 1, q: 0, p: [0, 1.46, 0] }], ligacoes: [{ a: 1, b: 2, o: 1 }, { a: 1, b: 3, o: 1 }] };
    expect((await estudar('orbitais', selano)).metodo).toBe('PM3');
    expect((await estudar('orbitais', atomo(26))).metodo).toBe('átomo');
    expect((await estudar('orbitais', montarModelo('tetrafluoreto-xenonio'))).metodo).toBe('Hückel');
    await expect(estudar('orbitais', atomo(1, 1))).rejects.toThrow(/Sem elétrons/);
  });
});

describe('vibrações', () => {
  const calcularVibracoes = async (mol) => (await vibracoes(mol, await calcular(mol))).modos;

  test('3N − 6 modos, ou 3N − 5 nas lineares, com o tipo de movimento', async () => {
    const a = await calcularVibracoes(agua);
    expect(a.map(m => m.tipo)).toEqual(['deformação', 'estiramento', 'estiramento']);
    expect(a[0].ligacoes).toEqual(['O–H']);
    // Resultado do MOPAC 7 com AM1. Medido, para comparar: 1595, 3657 e 3756 cm⁻¹.
    [1885, 3506, 3585].forEach((f, i) => expect(Math.abs(a[i].frequencia - f)).toBeLessThan(15));
    const co2 = await calcularVibracoes(montarModelo('gas-carbonico'));
    expect(co2).toHaveLength(4);
    expect(co2[0].frequencia).toBeCloseTo(co2[1].frequencia, 0); // as duas deformações são iguais
    expect(await calcularVibracoes(montarModelo('metano'))).toHaveLength(9);
    expect(await calcularVibracoes(montarModelo('nitrogenio'))).toHaveLength(1);
    expect(await calcularVibracoes(atomo(9))).toHaveLength(0);
  });

  test('sai de uma posição instável antes de calcular', async () => {
    // Amônia desenhada plana: o cálculo precisa chegar à pirâmide.
    const plana = { atomos: [{ id: 1, z: 7, q: 0, p: [0, 0, 0] }, ...[0, 120, 240].map((g, i) => ({ id: i + 2, z: 1, q: 0, p: [Math.cos(g * Math.PI / 180), Math.sin(g * Math.PI / 180), 0] }))], ligacoes: [2, 3, 4].map(b => ({ a: 1, b, o: 1 })) };
    const modos = await calcularVibracoes(plana);
    expect(modos).toHaveLength(6);
    expect(modos[0].frequencia).toBeGreaterThan(900);
  });
});

test('encaixar leva uma molécula girada de volta ao lugar', () => {
  const p = [[0, 0, 0], [1, 0, 0], [0, 2, 0], [0, 0, 3]];
  const { ponto } = encaixar(p.map(([x, y, z]) => [5 - y, x + 1, z - 2]), p);
  p.forEach((q, i) => expect(distancia(ponto([5 - p[i][1], p[i][0] + 1, p[i][2] - 2]), q)).toBeLessThan(1e-6));
});
