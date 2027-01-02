import { describe, expect, test, vi } from 'vitest';

// As páginas são carregadas sob demanda; nos testes basta saber que existem.
vi.mock('react', async (original) => ({ ...(await original()), lazy: (fn) => fn }));

const { ROTAS, montarMenu, tituloDaRota, REDIRECIONAMENTOS } = await import('../rotas');
const { diferencaPerceptual, corDoTom } = await import('../../utils/cicloRGB');
const { getTheme, razaoContraste, CORES_LINHA_1, CORES_LINHA_2, CORES_ACESSIBILIDADE, ehTemaEscuro, corLegivelNaCaixa, getIonColorBasedOnTheme, coresBotaoIon, corDetalhesIon } = await import('../theme');

describe('rotas e menu', () => {
  test('não há duas páginas com o mesmo endereço', () => {
    const caminhos = ROTAS.map(r => r.path);
    expect(new Set(caminhos).size).toBe(caminhos.length);
  });

  test('o menu tem o Início, o Gerador, as Moléculas e o submenu "Materiais Didáticos", nesta ordem, com Blocos Iônicos primeiro', () => {
    const menu = montarMenu();
    expect(menu[0]).toEqual({ id: '', label: 'Início' });
    expect(menu[1].id).toBe('gerador');
    expect(menu[2]).toEqual({ id: 'moleculas', label: 'Gerador de Moléculas' });
    expect(menu[3].label).toBe('Materiais Didáticos');
    expect(menu[3].subItems[0].id).toBe('ionicos');
  });

  test('Sobre o Projeto, Saiba Mais e Equipe ficam juntos no submenu "O Projeto", depois dos Materiais Didáticos', () => {
    const menu = montarMenu();
    expect(menu[4]).toEqual({ id: 'projeto', label: 'O Projeto', subItems: [
      { id: 'sobre', label: 'Sobre o Projeto' }, { id: 'saiba-mais', label: 'Saiba Mais' }, { id: 'equipe', label: 'Equipe' }
    ] });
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
    for (const tipo of ['cation', 'anion']) {
      const { ativo, inativo } = coresBotaoIon(getTheme('#010101'), tipo);
      expect([ativo.texto, ativo.borda, inativo.texto, inativo.borda]).toEqual(Array(4).fill('#000000'));
    }
  });

  // Cores da paleta, cores livres (inclusive cinzas e tons extremos) e o ciclo do Arco-Íris.
  const livres = ['#123456', '#808080', '#fefefe', '#0a0a0a', '#ffff00', '#0000ff', '#c0ffee'];
  const ciclo = Array.from({ length: 72 }, (_, i) => corDoTom(i * 5));

  test.each([...todas, ...livres, ...ciclo])('cátion e ânion: par bem diferente e botões legíveis no tema %s', (cor) => {
    const t = getTheme(cor);
    const [cation, anion] = ['cation', 'anion'].map(tipo => getIonColorBasedOnTheme(cor, tipo));
    // Tons suaves escolhidos para bege e marrom têm um limite menor.
    expect(diferencaPerceptual(cation, anion)).toBeGreaterThanOrEqual(['#010101', '#f5f5dc', '#8b4513'].includes(cor) ? 0.12 : 0.2);
    for (const tipo of ['cation', 'anion']) {
      const b = coresBotaoIon(t, tipo);
      expect(b.ativo.fundo).toBe(getIonColorBasedOnTheme(cor, tipo));
      expect(contraste(b.ativo.texto, b.ativo.fundo)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(b.inativo.texto, b.inativo.fundo)).toBeGreaterThanOrEqual(4.5);
      expect(contraste(b.inativo.borda, t.fundoCaixa)).toBeGreaterThanOrEqual(3);
      expect(contraste(b.ativo.anel, t.fundoCaixa)).toBeGreaterThanOrEqual(3);
    }
  });

  // Pares definidos por André Gaito em 28/12/2026.
  test.each([
    ['Azul', '#0e52c2', '#0e52c2', '#dc2626'], ['Vermelho', '#dc2626', '#0e52c2', '#dc2626'],
    ['Roxo', '#511576', '#1a8441', '#511576'], ['Rosa', '#db2777', '#db2777', '#a855f7'],
    ['Laranja', '#ea580c', '#339b9b', '#ea580c'], ['Amarelo', '#ca8a04', '#ca8a04', '#5b35c9'],
    ['Verde', '#1a8441', '#1a8441', '#ea580c'], ['Ciano', '#06b6d4', '#06b6d4', '#ea580c'],
    ['Lilás', '#a855f7', '#7cc4f5', '#8764d1'], ['Bege', '#f5f5dc', '#e1cdb4', '#b78a5c'],
    ['Marrom', '#8b4513', '#3d6d8c', '#8a5a3a'], ['Branco', '#ffffff', '#ffffff', '#64748b'],
    ['Preto', '#000000', '#ffffff', '#000000'], ['Alto contraste', '#010101', '#ffffff', '#ffd400'],
    ['Protanopia', '#0072b2', '#0072b2', '#e69f00'], ['Deuteranopia', '#005a9c', '#005a9c', '#e69f00'],
    ['Tritanopia', '#ad1457', '#009e73', '#ad1457'], ['Acromatopsia', '#3d3d3d', '#bbbbbb', '#222222']
  ])('par da paleta %s', (_, tema, cation, anion) => {
    expect(['cation', 'anion'].map(tipo => getIonColorBasedOnTheme(tema, tipo))).toEqual([cation, anion]);
  });

  test.each([['#0000ff', 'cation'], ['#123456', 'cation'], ['#00ff80', 'cation'], ['#ff8000', 'anion'], ['#ff0000', 'anion'], ['#ffff00', 'cation'], ['#ff40b0', 'cation'], ['#8000ff', 'anion'], ['#7a5230', 'anion'], ['#fefefe', 'cation'], ['#0a0a0a', 'anion']])('Cor Livre %s fica com a mesma carga das paletas (%s)', (cor, tipo) => {
    expect(getIonColorBasedOnTheme(cor, tipo)).toBe(cor);
  });

  test('Cor Livre: azul não faz par com amarelo, nem verde com rosa (todos são cátions nas paletas)', () => {
    expect(getIonColorBasedOnTheme('#0000ff', 'anion')).toBe('#dc2626');
    expect(getIonColorBasedOnTheme('#ffff00', 'anion')).toBe('#5b35c9');
    expect(getIonColorBasedOnTheme('#00ff80', 'anion')).toBe('#ea580c');
    expect(getIonColorBasedOnTheme('#ff40b0', 'anion')).toBe('#a855f7');
  });

  test('Arco-Íris: o cátion segue a cor do site, mesmo quando ela passa por uma cor de paleta', () => {
    for (const cor of [...ciclo, '#ea580c']) expect(getIonColorBasedOnTheme(cor, 'cation', true)).toBe(cor);
  });

  test('letras e Braille: bege usa a outra cor do par; alto contraste usa preto', () => {
    expect(corDetalhesIon('#f5f5dc', '#e1cdb4', '#1e293b')).toBe('#b78a5c');
    expect(corDetalhesIon('#f5f5dc', '#b78a5c', '#1e293b')).toBe('#e1cdb4');
    expect(corDetalhesIon('#f5f5dc', '#0000ff', '#ffffff')).toBe('#ffffff'); // cor própria da peça
    expect(corDetalhesIon('#010101', '#ffd400', '#1e293b')).toBe('#000000');
    expect(corDetalhesIon('#0e52c2', '#0e52c2', '#ffffff')).toBe('#ffffff');
  });
});
