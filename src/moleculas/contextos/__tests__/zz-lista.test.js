import { test } from 'vitest';
import { MODELOS } from '../../listaModelos';
import { baixarTextos } from '..';
import { CATEGORIAS } from '../categorias';
import { writeFileSync } from 'node:fs';
test('lista', async () => {
  const textos = Object.fromEntries(await Promise.all(CATEGORIAS.map(async ({ id }) => [id, await baixarTextos(id)])));
  const linhas = [];
  for (const c of CATEGORIAS) for (const [id, t] of Object.entries(textos[c.id])) {
    const campos = c.campos.map(([k]) => k);
    const us = Object.keys(t).filter(k => k !== 'fontes' && k !== 'fecho');
    if (us.join() !== campos.filter(k => us.includes(k)).join()) linhas.push(`ORDEM ${c.id} ${id}: ${us}`);
    if (us.length < 3) linhas.push(`POUCOS ${c.id} ${id}`);
    for (const k of us) if (!/^[\p{Lu}\d"].{20,}[.!?]"?$/u.test(t[k])) linhas.push(`FORMA ${c.id} ${id}.${k}: ${t[k]}`);
    if (!t.fontes?.length) linhas.push(`SEM FONTE ${c.id} ${id}`);
    (t.fontes ?? []).forEach((f, i) => { if (!f?.url) linhas.push(`FONTE VAZIA ${c.id} ${id} #${i}`); });
    for (const k of us) for (const m of t[k].matchAll(/(Contexto \p{Lu}\p{L}+)(?!\p{L}| d[aeo])/gu)) {
      const alvo = CATEGORIAS.find(x => x.nome === m[1]);
      if (!alvo) linhas.push(`CONTEXTO INEXISTENTE ${c.id} ${id}: ${m[1]}`);
      else if (!textos[alvo.id][id]) linhas.push(`PERDIDO ${c.id} ${id}: ${m[1]}`);
    }
  }
  const sem = MODELOS.filter(m => !CATEGORIAS.some(c => textos[c.id][m.id])).map(m => `${m.id} (${m.grupos.join('|')}) ${m.nome}`);
  writeFileSync('/tmp/pesquisa/lista.txt', [...linhas, '', `SEM CONTEXTO (${sem.length}):`, ...sem].join('\n'));
});
