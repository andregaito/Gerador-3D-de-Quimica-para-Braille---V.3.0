import { writeFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { calcularModelo, montarModelo } from '../modelos';
import { MODELOS } from '../listaModelos';
import { POSICOES } from '../posicoesModelos';
import { resumo } from '../quimica';
import { escalar, girar, norma, sub, unitario, vetorial, vezes } from '../vetores';

// Depois de incluir um modelo grande ou mudar a geometria:
// ATUALIZAR_POSICOES=1 npx vitest run posicoes
const GRANDE = 24; // átomos

/** Cobalto com seis águas em posições simétricas (Th): cada par de águas opostas em um plano. */
function aquacomplexo() {
  const mol = calcularModelo('cobalto-aqua');
  const p = new Map([[1, [0, 0, 0]]]);
  const [fora, lado] = [0.96 * Math.cos(53 * Math.PI / 180), 0.96 * Math.sin(53 * Math.PI / 180)];
  mol.ligacoes.filter(l => l.a === 1).forEach(({ b }, i) => {
    const eixo = i % 3; const s = i < 3 ? 1 : -1;
    const ponto = (r, d) => [0, 1, 2].map(e => (e === eixo ? s * r : e === (eixo + 1) % 3 ? d : 0));
    p.set(b, ponto(2.09, 0));
    mol.ligacoes.filter(l => l.a === b).forEach((l, k) => p.set(l.b, ponto(2.09 + fora, k ? -lado : lado)));
  });
  return { ...mol, atomos: mol.atomos.map(a => ({ ...a, p: p.get(a.id) })) };
}

/** Diamante de frente, com um dos quatro cantos para cima: assim a pirâmide aparece ao abrir. */
function piramide() {
  const mol = calcularModelo('diamante');
  const pontas = mol.atomos.filter(a => a.z === 6 && mol.ligacoes.filter(l => [l.a, l.b].includes(a.id)).length === 4)
    .sort((a, b) => norma(b.p) - norma(a.p)).slice(0, 4).map(a => unitario(a.p));
  const cima = pontas[0];
  const lado = unitario(sub(pontas[1], vezes(cima, escalar(pontas[1], cima))));
  // Um canto da base fica para trás e a face para quem olha.
  const eixos = [vetorial(cima, vezes(lado, -1)), cima, vezes(lado, -1)];
  const inclinar = (p) => girar(p, [0, 0, 0], [1, 0, 0], 40);
  return { ...mol, atomos: mol.atomos.map(a => ({ ...a, p: inclinar(eixos.map(e => escalar(a.p, e))) })) };
}
const MONTADOS = { 'cobalto-aqua': aquacomplexo, diamante: piramide };

test.runIf(process.env.ATUALIZAR_POSICOES)('atualiza as posições guardadas', () => {
  const linhas = MODELOS.map(m => m.id).sort().flatMap(id => {
    const mol = MONTADOS[id]?.() ?? calcularModelo(id);
    if (!MONTADOS[id] && mol.atomos.length < GRANDE) return [];
    return [`  '${id}': [${mol.atomos.flatMap(a => a.p.map(x => Math.round(x * 1000) || 0)).join(',')}]`];
  });
  writeFileSync('src/moleculas/posicoesModelos.js', `// Posições (em milésimos de Å) dos modelos grandes. Arquivo gerado: ver __tests__/posicoes.test.js.\nexport const POSICOES = {\n${linhas.join(',\n')}\n};\n`);
}, 120_000);

test.skipIf(process.env.ATUALIZAR_POSICOES)('posições guardadas: uma por átomo, e nenhum modelo grande ficou de fora', () => {
  MODELOS.forEach(({ id }) => {
    const mol = montarModelo(id);
    if (POSICOES[id]) expect(POSICOES[id], id).toHaveLength(mol.atomos.length * 3);
    else expect(mol.atomos.length, id).toBeLessThan(GRANDE);
  });
  const calculado = calcularModelo('cafeina');
  const guardado = montarModelo('cafeina');
  expect(guardado.ligacoes).toEqual(calculado.ligacoes);
  expect(guardado.atomos.map(a => [a.id, a.z, a.q])).toEqual(calculado.atomos.map(a => [a.id, a.z, a.q]));
  expect(resumo(guardado).formula).toBe('C₈H₁₀N₄O₂');
}, 30_000);
