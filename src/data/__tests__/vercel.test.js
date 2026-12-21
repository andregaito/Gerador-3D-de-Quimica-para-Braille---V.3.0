import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { PAGINAS } from '../paginas.js';

// O build cria um HTML por página (gerador.html, ...). O vercel.json precisa
// entregar /gerador a partir de gerador.html e mandar todo o resto (cartas do
// QuimiCards pelo QR code, endereços errados) para o index.html do React.
const config = JSON.parse(readFileSync(new URL('../../../vercel.json', import.meta.url), 'utf8'));

describe('vercel.json', () => {
  it('não usa cleanUrls (quebrava os endereços internos das cartas)', () => {
    expect(config.cleanUrls).toBeFalsy();
  });

  it('entrega cada página principal pelo seu HTML próprio', () => {
    const regra = config.rewrites.find(r => r.destination === '/:pagina.html');
    const lista = regra.source.match(/\(([^)]*)\)/)[1].split('|').sort();
    const paginas = Object.keys(PAGINAS).filter(c => !c.includes('/')).sort();
    expect(lista).toEqual(paginas);
  });

  it('manda os outros endereços para o index.html, por último', () => {
    const ultima = config.rewrites.at(-1);
    expect(ultima.destination).toBe('/index.html');
    expect(new RegExp(`^${ultima.source.replace(/^\/\(/, '/(')}$`).test('/quimicards/blindagem-de-chumbo')).toBe(true);
  });
});
