import { describe, expect, test, vi } from 'vitest';

// As páginas são carregadas sob demanda; nos testes basta saber que existem.
vi.mock('react', async (original) => ({ ...(await original()), lazy: (fn) => fn }));

const { ROTAS, montarMenu, tituloDaRota, REDIRECIONAMENTOS } = await import('../rotas');
const { getTheme, razaoContraste, CORES_LINHA_1, CORES_LINHA_2, CORES_ACESSIBILIDADE, ehTemaEscuro, corLegivelNaCaixa, getIonColorBasedOnTheme } = await import('../theme');

describe('rotas e menu', () => {
  test('não há duas páginas com o mesmo endereço', () => {
    const caminhos = ROTAS.map(r => r.path);
    expect(new Set(caminhos).size).toBe(caminhos.length);
  });

  test('o menu tem o Início, o Gerador e o submenu "Materiais Didáticos", nesta ordem, com Blocos Iônicos primeiro', () => {
    const menu = montarMenu();
    expect(menu[0]).toEqual({ id: '', label: 'Início' });
    expect(menu[1].id).toBe('gerador');
    expect(menu[2].label).toBe('Materiais Didáticos');
    expect(menu[2].subItems[0].id).toBe('ionicos');
  });

  test('páginas fora do menu (cartas) continuam com rota', () => {
    const idsMenu = montarMenu().flatMap(i => (i.subItems ? i.subItems.map(s => s.id) : [i.id]));
    expect(idsMenu).not.toContain('quimicards');
    expect(ROTAS.some(r => r.path === 'quimicards/blindagem-de-chumbo')).toBe(true);
  });

  test('endereço antigo do escudo de chumbo redireciona para a blindagem', () => {
    expect(REDIRECIONAMENTOS).toContainEqual({ de: 'quimicards/escudo-de-chumbo', para: '/quimicards/blindagem-de-chumbo' });
  });

  test('título da aba do navegador segue a página', () => {
    expect(tituloDaRota('/')).toBe('Início');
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

  const todas = [...cores, ...CORES_ACESSIBILIDADE.map(c => c.hex), '#7f7f7f', '#fefefe', '#0000ff'];
  const contraste = (a, b) => razaoContraste(hexParaRgb(a), hexParaRgb(b));

  test.each(todas)('textos, botões e rodapé legíveis no tema %s', (cor) => {
    const t = getTheme(cor);
    for (const fundo of [t.fundoCaixa, t.fundoSubCaixa]) {
      expect(contraste(t.corTexto, fundo)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(corLegivelNaCaixa(t, '#dc2626'), fundo)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(corLegivelNaCaixa(t, '#16a34a'), fundo)).toBeGreaterThanOrEqual(4.5);
    }
    expect(contraste(t.textoSubCaixa, t.fundoSubCaixa)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(t.textoSolido, t.corSolida)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(t.textoBtnVis, t.btnVisualizar)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(t.textoBtnBaixar, t.btnBaixar)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(t.textoAba, t.abaAtiva)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(t.corNoEscuro, '#0f172a')).toBeGreaterThanOrEqual(7);
  });

  test('nenhuma página escreve direto na cor principal (some no bege, no branco e no preto): use corTexto', () => {
    const paginas = import.meta.glob(['../../tabs/**/*.jsx', '../../components/**/*.jsx'], { query: '?raw', import: 'default', eager: true });
    const erradas = Object.entries(paginas).filter(([, codigo]) => /\b(color|accentColor): (theme\.)?corPrincipal\b/.test(codigo)).map(([arquivo]) => arquivo);
    expect(Object.keys(paginas).length).toBeGreaterThan(20);
    expect(erradas).toEqual([]);
  });

  test('só o tema preto usa caixas escuras, e o azul padrão não muda', () => {
    expect(todas.filter(c => ehTemaEscuro(getTheme(c)))).toEqual(['#000000']);
    expect(getTheme('#0e52c2').corTexto).toBe('#0e52c2');
  });

  test('alto contraste: cátion de corpo branco e ânion de corpo amarelo', () => {
    expect(getIonColorBasedOnTheme('#010101', 'cation')).toBe('#ffffff');
    expect(getIonColorBasedOnTheme('#010101', 'anion')).toBe('#ffd400');
  });
});
