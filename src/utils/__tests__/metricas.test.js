import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { registrar, dadosDoDownload, preferenciaDeContagem, atributosDoRastreador } from '../metricas';

afterEach(() => vi.unstubAllGlobals());

describe('registrar', () => {
  it('envia o evento ao Umami quando ele está carregado', () => {
    const track = vi.fn();
    vi.stubGlobal('window', { umami: { track } });
    registrar('download', { ferramenta: 'braille' });
    expect(track).toHaveBeenCalledWith('download', { ferramenta: 'braille' });
  });

  it('não quebra o site se o Umami estiver bloqueado ou falhar', () => {
    vi.stubGlobal('window', {});
    expect(() => registrar('download')).not.toThrow();
    vi.stubGlobal('window', { umami: { track: () => { throw new Error('x'); } } });
    expect(() => registrar('download')).not.toThrow();
  });
});

describe('dadosDoDownload', () => {
  it('nunca leva o texto digitado no gerador Braille', () => {
    expect(dadosDoDownload('braille', 'MatrizBraille_Maria_Silva.stl', { celas: [] }))
      .toEqual({ ferramenta: 'braille', formato: 'stl' });
  });

  it('informa o íon baixado nos blocos iônicos', () => {
    const dados = { ionConfig: { formula: 'SO4', tipo: 'anion', valencia: 2 } };
    expect(dadosDoDownload('ionico', 'x.3mf', dados))
      .toEqual({ ferramenta: 'ionico', formato: '3mf', tipo: 'anion', valencia: 2, formula: 'SO4' });
  });

  it('omite a fórmula quando o campo tem texto livre', () => {
    const dados = { ionConfig: { formula: 'Maria', tipo: 'cation', valencia: 1 } };
    expect(dadosDoDownload('ionico', 'x.stl', dados)).not.toHaveProperty('formula');
  });
});

describe('preferenciaDeContagem', () => {
  it('lê ?metricas=off e ?metricas=on', () => {
    expect(preferenciaDeContagem('?metricas=off')).toBe('off');
    expect(preferenciaDeContagem('?metricas=on')).toBe('on');
    expect(preferenciaDeContagem('?outra=1')).toBeNull();
  });
});

describe('atributosDoRastreador', () => {
  it('não carrega nada sem Website ID', () => {
    expect(atributosDoRastreador('')).toBeNull();
  });

  it('conta só os endereços oficiais e ignora parâmetros da URL', () => {
    const a = atributosDoRastreador('abc');
    expect(a['data-website-id']).toBe('abc');
    expect(a['data-domains']).toContain('quimicaaoalcancedasmaos.vercel.app');
    expect(a['data-domains']).toContain('www.quimicaaoalcancedasmaos.com.br');
    expect(a['data-exclude-search']).toBe('true');
  });
});

describe('política de segurança (CSP)', () => {
  const csp = JSON.parse(readFileSync(new URL('../../../vercel.json', import.meta.url), 'utf8'))
    .headers.flatMap((h) => h.headers).find((h) => h.key === 'Content-Security-Policy').value;
  const diretiva = (nome) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${nome} `));

  it('libera o script e o envio dos dados do Umami', () => {
    expect(diretiva('script-src')).toContain('https://cloud.umami.is');
    expect(diretiva('connect-src')).toContain('https://gateway.umami.is');
  });
});
