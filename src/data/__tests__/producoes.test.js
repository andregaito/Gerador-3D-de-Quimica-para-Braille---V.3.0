import { describe, expect, it } from 'vitest';
import { dataAbnt, referenciasDoProjeto } from '../producoes.js';

describe('como citar o projeto', () => {
  const [abnt, apa, bibtex] = referenciasDoProjeto({ numero: '3.21.0', data: '2026-12-27' }, new Date(2027, 4, 3));

  it('usa a versão do site e a data de acesso', () => {
    expect(abnt.texto).toContain('Versão 3.21.0. Rio de Janeiro, 2026.');
    expect(abnt.texto).toContain('Acesso em: 3 maio 2027.');
    expect(apa.texto).toContain('(2026)');
    expect(bibtex.texto).toContain('urldate = {2027-05-03}');
  });

  it('abrevia os meses como a ABNT', () => {
    expect(dataAbnt(new Date(2026, 11, 27))).toBe('27 dez. 2026');
  });
});
