import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { PAGINAS } from '../paginas.js';
import { ROTAS } from '../rotas.js';
import { htmlNaoEncontrada } from '../../../build/plugins.js';

// O build cria um HTML por página (gerador.html, ...). O vercel.json precisa
// entregar /gerador a partir de gerador.html e as cartas abertas por QR code.
// Endereço errado cai no 404.html, também criado no build.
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

  it('os endereços impressos em QR code abrem pela página principal deles', () => {
    const filhas = ROTAS.map(r => r.path).filter(p => p.includes('/'));
    filhas.forEach(caminho => {
      const pasta = caminho.split('/')[0];
      expect(config.rewrites).toContainEqual({ source: `/${pasta}/:carta`, destination: `/${pasta}.html` });
    });
  });

  it('não manda endereço errado para o index.html (o 404.html responde com o código 404)', () => {
    expect(config.rewrites.some(r => r.destination === '/index.html')).toBe(false);
  });

  it('a página 404 pede para ficar fora do Google e não aponta para outra página', () => {
    const base = readFileSync(new URL('../../../index.html', import.meta.url), 'utf8');
    const html = htmlNaoEncontrada(base);
    expect(html).toContain('content="noindex, follow"');
    expect(html).not.toContain('rel="canonical"');
    expect(html).toContain('Página não encontrada');
  });
});
