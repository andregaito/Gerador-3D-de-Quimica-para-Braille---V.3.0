import { describe, it, expect } from 'vitest';
import { viewportPara } from '../janelaCelular.js';
import { migrarCorAntiga, CHAVE_COR } from '../corInicial.js';
import { versaoDoChangelog, lerVersao } from '../../../build/versao.js';

const armazenamento = (inicial) => {
  const m = new Map(Object.entries(inicial));
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k), tem: k => m.has(k) };
};

describe('largura no celular', () => {
  it('usa 750 px nos celulares e a largura do aparelho no resto', () => {
    expect(viewportPara(360)).toMatch(/^width=750,/);
    expect(viewportPara(430)).toMatch(/^width=750,/);
    expect(viewportPara(768)).toMatch(/^width=device-width/);
    expect(viewportPara(1920)).toMatch(/^width=device-width/);
  });
  it('nunca bloqueia o zoom', () => {
    [360, 1920].forEach(l => expect(viewportPara(l)).toMatch(/maximum-scale=5\.0, user-scalable=yes/));
  });
});

describe('cor inicial', () => {
  it('descarta o roxo gravado automaticamente pelas versões antigas', () => {
    const a = armazenamento({ 'qam:corPrincipal': '"#511576"' });
    migrarCorAntiga(a);
    expect(a.getItem(CHAVE_COR)).toBeNull();
    expect(a.tem('qam:corPrincipal')).toBe(false);
  });
  it('mantém outra cor que a pessoa tinha escolhido (ex.: alto contraste)', () => {
    const a = armazenamento({ 'qam:corPrincipal': '"#010101"' });
    migrarCorAntiga(a);
    expect(a.getItem(CHAVE_COR)).toBe('"#010101"');
  });
  it('respeita o roxo escolhido depois da mudança', () => {
    const a = armazenamento({ [CHAVE_COR]: '"#511576"' });
    migrarCorAntiga(a);
    expect(a.getItem(CHAVE_COR)).toBe('"#511576"');
  });
});

describe('versão do rodapé', () => {
  it('pega a versão mais recente do changelog', () => {
    expect(versaoDoChangelog('# C\n\n## [3.17.0] - 2026-12-27\n\n## [3.16.0] - 2026-12-26\n')).toEqual({ numero: '3.17.0', data: '2026-12-27' });
  });
  it('CHANGELOG.md e package.json estão na mesma versão', () => {
    expect(() => lerVersao()).not.toThrow();
  });
});
