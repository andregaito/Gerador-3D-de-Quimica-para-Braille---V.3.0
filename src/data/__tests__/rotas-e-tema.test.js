import { describe, expect, test, vi } from 'vitest';

// As páginas são carregadas sob demanda; nos testes basta saber que existem.
vi.mock('react', async (original) => ({ ...(await original()), lazy: (fn) => fn }));
// Imagens não existem no ambiente de teste do Node
vi.mock('../assets', () => Object.fromEntries(
  ['logoPrincipal', 'logoAmarelo', 'logoAzul', 'logoLaranja', 'logoRosa', 'logoRoxo', 'logoVerde', 'logoVermelho'].map(n => [n, `${n}.webp`])
));

const { ROTAS, montarMenu, tituloDaRota, REDIRECIONAMENTOS } = await import('../rotas');
const { getTheme, razaoContraste, CORES_LINHA_1, CORES_LINHA_2 } = await import('../theme');

describe('rotas e menu', () => {
  test('não há duas páginas com o mesmo endereço', () => {
    const caminhos = ROTAS.map(r => r.path);
    expect(new Set(caminhos).size).toBe(caminhos.length);
  });

  test('o menu tem o submenu "Materiais Didáticos" na 2ª posição, com Blocos Iônicos primeiro', () => {
    const menu = montarMenu();
    expect(menu[0].id).toBe('gerador');
    expect(menu[1].label).toBe('Materiais Didáticos');
    expect(menu[1].subItems[0].id).toBe('ionicos');
  });

  test('páginas fora do menu (QuimiCards) continuam com rota', () => {
    const idsMenu = montarMenu().flatMap(i => (i.subItems ? i.subItems.map(s => s.id) : [i.id]));
    expect(idsMenu).not.toContain('quimicards');
    expect(ROTAS.some(r => r.path === 'quimicards/blindagem-de-chumbo')).toBe(true);
  });

  test('endereço antigo do escudo de chumbo redireciona para a blindagem', () => {
    expect(REDIRECIONAMENTOS).toContainEqual({ de: 'quimicards/escudo-de-chumbo', para: '/quimicards/blindagem-de-chumbo' });
  });

  test('título da aba do navegador segue a página', () => {
    expect(tituloDaRota('/gerador')).toBe('Gerador Braille');
    expect(tituloDaRota('/quimicards/hibridizacao/')).toBe('Carta Hibridização');
    expect(tituloDaRota('/nao-existe')).toBeNull();
  });
});

describe('contraste do menu (WCAG AA 4,5:1)', () => {
  const hexParaRgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const cores = [...CORES_LINHA_1, ...CORES_LINHA_2].map(c => c.hex).filter(h => h !== 'rainbow').concat(['#ffff00', '#123456']);

  test.each(cores)('abas inativas legíveis no tema %s', (cor) => {
    const tema = getTheme(cor);
    const texto = tema.textoAbaNormal.startsWith('#') ? hexParaRgb(tema.textoAbaNormal) : null;
    if (texto) expect(razaoContraste(texto, hexParaRgb(tema.abaNormal))).toBeGreaterThanOrEqual(4.5);
  });
});
