import { readFileSync, writeFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { arrumarGeometria } from '../geometria';
import { calcularModelo, grafoCompleto, montarModelo } from '../modelos';
import { MODELOS } from '../listaModelos';
import { POSICOES } from '../posicoesModelos';
import { resumo } from '../quimica';
import { deitar } from '../tracado';
import { escalar, girar, norma, sub, unitario, vetorial, vezes } from '../vetores';

// Depois de incluir um modelo grande ou mudar a geometria:
// ATUALIZAR_POSICOES=1 npx vitest run posicoes
// Um modelo com isomeria (@, / ou \\ no SMILES) precisa antes de scripts/gerar-estereo.py.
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

/** Ferroceno com os anéis alinhados (D5h), como na fase gasosa: Fe–C 2,06 Å, C–C 1,43 Å. */
function ferroceno() {
  const mol = calcularModelo('ferroceno');
  const p = new Map([[1, [0, 0, 0]]]);
  const doFerro = mol.ligacoes.filter(l => l.a === 1 || l.b === 1).map(l => l.a + l.b - 1);
  const vizinho = (id) => mol.ligacoes.filter(l => [l.a, l.b].includes(id)).map(l => l.a + l.b - id);
  const raio = 1.43 / 2 / Math.sin(Math.PI / 5); const altura = Math.sqrt(2.06 ** 2 - raio ** 2);
  [1, -1].forEach(lado => {
    let id = doFerro.find(c => !p.has(c));
    for (let k = 0; k < 5; k++) {
      const [c, s] = [Math.cos(k * 2 * Math.PI / 5), Math.sin(k * 2 * Math.PI / 5)];
      p.set(id, [raio * c, lado * altura, raio * s]);
      const h = vizinho(id).find(v => mol.atomos.find(a => a.id === v).z === 1);
      p.set(h, [(raio + 1.08) * c, lado * altura, (raio + 1.08) * s]);
      id = vizinho(id).find(v => v !== 1 && !p.has(v));
    }
  });
  return { ...mol, atomos: mol.atomos.map(a => ({ ...a, p: girar(p.get(a.id), [0, 0, 0], [1, 0, 0], 20) })) };
}

// Modelos que partem de um script: isômeros (gerar-estereo.py), duas cadeias em que a
// partida do site prende um hidrogênio entre dois anéis, e os pedaços de sólido (gerar-alotropos.py).
const DO_CRISTAL = ['nanotubo-c60', 'nanotubo-c120', 'ciclocarbono-18', 'grafite', 'fosforo-preto', 'fosforo-roxo', 'enxofre-s6'];
const partidaDeFora = (id) => ['baquelite', 'poliestireno', 'fosforo-vermelho', ...DO_CRISTAL].includes(id) || /[@/\\]/.test(MODELOS.find(m => m.id === id).smiles);
const deFora = process.env.ESTEREO ? JSON.parse(readFileSync(process.env.ESTEREO, 'utf8')) : {};
/** Modelo montado por um script (ou o já guardado), na geometria do site. */
function isomero(id) {
  const mol = deFora[id] ? (({ atomos, ligacoes }) => ({ ligacoes, atomos: atomos.map((a, i) => ({ ...a, p: deFora[id][i] })) }))(grafoCompleto(MODELOS.find(m => m.id === id).smiles)) : montarModelo(id);
  // Nos pedaços de cristal as medidas são as da estrutura real: ficam como vieram.
  // No grafite as camadas ficam empilhadas na vertical da tela (eixo y), como no desenho dos livros.
  if (id === 'grafite') return { ...mol, atomos: mol.atomos.map(a => ({ ...a, p: [a.p[0], a.p[2], a.p[1]] })) };
  return deitar(DO_CRISTAL.includes(id) ? mol : arrumarGeometria(mol, { tentativas: 1 }));
}
const MONTADOS = { ferroceno, 'cobalto-aqua': aquacomplexo, diamante: piramide };

test.runIf(process.env.ATUALIZAR_POSICOES)('atualiza as posições guardadas', () => {
  const linhas = MODELOS.map(m => m.id).sort().flatMap(id => {
    const mol = MONTADOS[id]?.() ?? (partidaDeFora(id) ? isomero(id) : calcularModelo(id));
    if (!MONTADOS[id] && !partidaDeFora(id) && mol.atomos.length < GRANDE) return [];
    return [`  '${id}': [${mol.atomos.flatMap(a => a.p.map(x => Math.round(x * 1000) || 0)).join(',')}]`];
  });
  writeFileSync('src/moleculas/posicoesModelos.js', `// Posições (em milésimos de Å) dos modelos grandes. Arquivo gerado: ver __tests__/posicoes.test.js.\nexport const POSICOES = {\n${linhas.join(',\n')}\n};\n`);
}, 120_000);

test.skipIf(process.env.ATUALIZAR_POSICOES)('posições guardadas: uma por átomo, e nenhum modelo grande ficou de fora', () => {
  MODELOS.forEach(({ id }) => {
    const mol = montarModelo(id);
    if (POSICOES[id]) expect(POSICOES[id], id).toHaveLength(mol.atomos.length * 3);
    else { expect(mol.atomos.length, id).toBeLessThan(GRANDE); expect(partidaDeFora(id), id).toBe(false); }
  });
  const calculado = calcularModelo('cafeina');
  const guardado = montarModelo('cafeina');
  expect(guardado.ligacoes).toEqual(calculado.ligacoes);
  expect(guardado.atomos.map(a => [a.id, a.z, a.q])).toEqual(calculado.atomos.map(a => [a.id, a.z, a.q]));
  expect(resumo(guardado).formula).toBe('C₈H₁₀N₄O₂');
}, 30_000);
