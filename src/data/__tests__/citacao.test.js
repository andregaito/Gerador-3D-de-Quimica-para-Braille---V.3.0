import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { lerVersao } from '../../../build/versao.js';
import { SITE_URL } from '../paginas.js';

const ler = (caminho) => readFileSync(new URL(`../../../${caminho}`, import.meta.url), 'utf8');

describe('autoria do projeto', () => {
  it('o CITATION.cff acompanha a versão e a data do CHANGELOG', () => {
    const { numero, data } = lerVersao();
    const cff = ler('CITATION.cff');
    expect(cff).toContain(`version: "${numero}"`);
    expect(cff).toContain(`date-released: "${data}"`);
  });

  it('os dados estruturados do index.html são válidos e apontam o autor', () => {
    const json = ler('index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    const itens = JSON.parse(json)['@graph'];
    const autor = itens.find(i => i['@type'] === 'Person');
    expect(autor.name).toBe('André Vinnicios S. Gaito');
    expect(autor['@id']).toBe(`${SITE_URL}/#autor`);
    expect(itens.find(i => i['@type'] === 'WebSite').creator['@id']).toBe(autor['@id']);
    expect(itens.find(i => i['@type'] === 'Organization').founder['@id']).toBe(autor['@id']);
  });
});
