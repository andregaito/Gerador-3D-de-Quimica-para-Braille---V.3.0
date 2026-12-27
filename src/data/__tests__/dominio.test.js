import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { SITE_URL, dadosDaPagina } from '../paginas.js';

const ler = (caminho) => readFileSync(new URL(`../../../${caminho}`, import.meta.url), 'utf8');

describe('endereço oficial do site', () => {
  it('é o domínio próprio, sem www', () => {
    expect(SITE_URL).toBe('https://quimicaaoalcancedasmaos.com.br');
    expect(dadosDaPagina('/reguas').url).toBe(`${SITE_URL}/reguas`);
  });

  it('o index.html usa o mesmo endereço do SITE_URL', () => {
    const enderecos = ler('index.html').match(/https:\/\/[^/"]+/g);
    expect(enderecos.length).toBeGreaterThan(0);
    expect(new Set(enderecos)).toEqual(new Set([SITE_URL]));
  });

  it('o endereço antigo não é redirecionado (QR codes impressos e dados salvos)', () => {
    expect(JSON.parse(ler('vercel.json')).redirects).toBeUndefined();
  });
});
