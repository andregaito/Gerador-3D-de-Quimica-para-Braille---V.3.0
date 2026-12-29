import { writeFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { MODELOS } from '../../listaModelos';
import { baixarTextos, contextosDe } from '..';
import { CATEGORIAS, fechoDe } from '../categorias';
import { F } from '../fontes';
import { INDICE } from '../indice';

// Depois de incluir ou tirar um texto:
// ATUALIZAR_CONTEXTOS=1 npx vitest run contextos
const textos = Object.fromEntries(await Promise.all(CATEGORIAS.map(async ({ id }) => [id, await baixarTextos(id)])));
const doModelo = (id) => CATEGORIAS.map(c => c.id).filter(c => textos[c][id]);
const todos = CATEGORIAS.flatMap(categoria => Object.entries(textos[categoria.id]).map(([id, texto]) => ({ categoria, id, texto })));
const nomeDe = ({ categoria, id }) => `${categoria.nome}: ${id}`;

/** A seção da lista em que a molécula está já diz uma categoria que ela tem de ter. */
const DA_SECAO = {
  Agrotóxicos: 'agricola', 'Armas Químicas': 'belico', 'Bases nitrogenadas': 'medicinal',
  Biomoléculas: 'medicinal', Medicamentos: 'medicinal', Polímeros: 'industrial'
};

test.runIf(process.env.ATUALIZAR_CONTEXTOS)('atualiza o índice', () => {
  const linhas = MODELOS.map(({ id }) => `  ${/^[a-z]+$/.test(id) ? id : `'${id}'`}: [${doModelo(id).map(c => `'${c}'`).join(', ')}]`);
  writeFileSync(new URL('../indice.js', import.meta.url), [
    '/** Categorias de contexto de cada molécula pronta. Arquivo gerado a partir dos textos:',
    ' * ATUALIZAR_CONTEXTOS=1 npx vitest run contextos */',
    'export const INDICE = {', linhas.join(',\n'), '};', ''
  ].join('\n'));
});

describe.skipIf(process.env.ATUALIZAR_CONTEXTOS)('contextos', () => {
  test('o índice diz exatamente os textos que existem', () => {
    expect(INDICE).toEqual(Object.fromEntries(MODELOS.map(({ id }) => [id, doModelo(id)])));
    expect(contextosDe(null)).toEqual([]);
  });

  test('nenhum texto é de uma molécula que não está na lista', () => {
    const ids = new Set(MODELOS.map(m => m.id));
    expect(todos.filter(t => !ids.has(t.id)).map(nomeDe)).toEqual([]);
  });

  test('toda molécula pronta tem contexto, e o da seção dela', () => {
    expect(MODELOS.filter(({ id }) => doModelo(id).length === 0).map(m => m.id)).toEqual([]);
    const falta = MODELOS.flatMap(({ id, grupos }) => grupos.map(g => DA_SECAO[g]).filter(c => c && !textos[c][id]).map(c => `${id}: ${c}`));
    expect(falta).toEqual([]);
  });

  test('cada texto segue o modelo da categoria: tópicos conhecidos, na ordem, e fontes', () => {
    for (const t of todos) {
      const campos = t.categoria.campos.map(([campo]) => campo);
      const usados = Object.keys(t.texto).filter(c => c !== 'fontes' && c !== 'fecho');
      expect(usados, nomeDe(t)).toEqual(campos.filter(c => usados.includes(c)));
      expect(usados.length, `${nomeDe(t)} tem poucos tópicos`).toBeGreaterThanOrEqual(3);
      for (const campo of usados) expect(t.texto[campo], `${nomeDe(t)}, ${campo}`).toMatch(/^[\p{Lu}\d"].{20,}[.!?]"?$/u);
      if (t.texto.fecho) expect(Object.keys(t.categoria.fechos), nomeDe(t)).toContain(t.texto.fecho);
      expect(t.texto.fontes.length, `${nomeDe(t)} sem fonte`).toBeGreaterThan(0);
      for (const f of [...t.texto.fontes, ...fechoDe(t.categoria, t.texto).fontes]) {
        expect(f?.nome, nomeDe(t)).toBeTruthy();
        expect(f.url, nomeDe(t)).toMatch(/^https?:\/\//);
      }
    }
    expect(Object.entries(F).filter(([, f]) => !f.nome || !f.url)).toEqual([]);
  });

  test('"veja o Contexto X" aponta para um contexto que a molécula tem', () => {
    const perdidos = todos.flatMap(t => Object.values(t.texto).filter(v => typeof v === 'string')
      .flatMap(v => [...v.matchAll(/(Contexto \p{Lu}\p{L}+)(?!\p{L}| d[aeo])/gu)].map(m => m[1]))
      .filter(nome => !doModelo(t.id).some(c => CATEGORIAS.find(({ id }) => id === c).nome === nome))
      .map(nome => `${nomeDe(t)} cita o ${nome}`));
    expect(perdidos).toEqual([]);
  });
});
