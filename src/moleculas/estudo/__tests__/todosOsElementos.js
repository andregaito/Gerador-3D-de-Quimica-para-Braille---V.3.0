import { expect } from 'vitest';
import { elemento } from '../../elementos';
import { comprimentoIdeal } from '../../quimica';
import { estudar } from '../estudar';

/** Abre os quatro estudos, como a página faz, e confere se cada um tem o que mostrar. */
export async function conferirEstudos(mol, nome) {
  const { ocupacao, energias } = await estudar('orbitais', mol);
  expect(energias.every(Number.isFinite), nome).toBe(true);
  const nuvem = await estudar('nuvem', mol, ocupacao.findLastIndex(Boolean));
  expect(nuvem.positiva.indices.length, `${nome}: orbital`).toBeGreaterThan(300);
  expect(nuvem.positiva.vertices.every(Number.isFinite), nome).toBe(true);
  const p = await estudar('potencial', mol);
  expect(p.indices.length, `${nome}: potencial`).toBeGreaterThan(300);
  expect(p.valores.every(v => Math.abs(v) < 2500), `${nome}: potencial de ${p.minimo} a ${p.maximo}`).toBe(true);
  const { modos } = await estudar('vibracoes', mol);
  expect(modos, `${nome}: vibrações`).toHaveLength(mol.atomos.length === 1 ? 0 : 1);
  modos.forEach(m => expect(m.frequencia, `${nome}: vibração`).toBeGreaterThan(20));
  expect((await estudar('simetria', mol)).grupo).toBe(mol.atomos.length === 1 ? 'Kh' : 'C∞v');
}

export const TODOS = Array.from({ length: 118 }, (_, i) => i + 1);
export const nomeDo = (z) => elemento(z).simbolo;
export const sozinho = (z) => ({ atomos: [{ id: 1, z, q: 0, p: [0, 0, 0] }], ligacoes: [] });
export const ligado = (z, x) => ({ atomos: [{ id: 1, z, q: 0, p: [0, 0, 0] }, { id: 2, z: x, q: 0, p: [comprimentoIdeal(z, x, 1), 0, 0] }], ligacoes: [{ a: 1, b: 2, o: 1 }] });
