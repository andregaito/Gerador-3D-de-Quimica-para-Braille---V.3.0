import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { SITE_URL, dadosDaPagina } from '../paginas.js';

const ler = (caminho) => readFileSync(new URL(`../../../${caminho}`, import.meta.url), 'utf8');

describe('endereço oficial do site', () => {
  it('é o domínio próprio, sem www', () => {
    expect(SITE_URL).toBe('https://quimicaaoalcancedasmaos.com.br');
    expect(dadosDaPagina('/').url).toBe(`${SITE_URL}/`);
    expect(dadosDaPagina('/reguas').url).toBe(`${SITE_URL}/reguas`);
  });

  it('o index.html usa o mesmo endereço do SITE_URL', () => {
    const enderecos = ler('index.html').match(/https:\/\/[^/"]+/g)
      // fora do domínio só podem aparecer o vocabulário dos dados estruturados e os perfis do projeto e do autor
      .filter(e => !['https://schema.org', 'https://github.com', 'https://www.linkedin.com'].includes(e));
    expect(enderecos.length).toBeGreaterThan(0);
    expect(new Set(enderecos)).toEqual(new Set([SITE_URL]));
  });

  it('o vercel.json não redireciona nada (o endereço antigo é redirecionado no painel da Vercel, mantendo a página)', () => {
    expect(JSON.parse(ler('vercel.json')).redirects).toBeUndefined();
  });
});
