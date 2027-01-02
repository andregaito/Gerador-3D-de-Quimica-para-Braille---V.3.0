import { test, expect } from '@playwright/test';

test('endereço que não existe mostra a página 404 com atalhos', async ({ page }) => {
  await page.goto('/pagina-que-nao-existe');
  await expect(page.getByRole('heading', { name: /Erro 404/ })).toBeVisible();
  await expect(page).toHaveTitle(/não encontrada/);
  await page.getByRole('link', { name: 'Blocos Iônicos' }).last().click();
  await expect(page).toHaveURL(/\/ionicos$/);
});

test('cada página tem título, descrição e endereço canônico próprios', async ({ page }) => {
  await page.goto('/reguas');
  await expect(page).toHaveTitle('Réguas Químicas | Química ao Alcance das Mãos');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://quimicaaoalcancedasmaos.com.br/reguas');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /réguas/i);
});

test('a página inicial tem título próprio e pode ser indexada', async ({ page }) => {
  const conferir = async () => {
    await expect(page).toHaveTitle('Química ao Alcance das Mãos: materiais 3D em Braille');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://quimicaaoalcancedasmaos.com.br/');
  };
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Química que se lê com as mãos' })).toBeVisible();
  await conferir();
  // Voltar de uma página que não é indexada também refaz as informações.
  await page.goto('/spinner');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await page.getByRole('banner').getByRole('link').first().click();
  await conferir();
});

test('rodapé: versão na linha do "Criado por" e aviso contra golpes abaixo dos ícones', async ({ page }) => {
  await page.goto('/sobre');
  const rodape = page.locator('footer');
  const criador = await rodape.getByText('Criado por').boundingBox();
  const versao = await rodape.getByText(/^V \d/).boundingBox();
  expect(Math.abs(versao.y - criador.y)).toBeLessThan(2);
  const email = await rodape.getByRole('link', { name: 'Enviar E-mail' }).boundingBox();
  // No computador, uma linha para o e-mail oficial e outra para o resto.
  const linha1 = await rodape.getByText(/^Nosso único e-mail oficial é quimicaaoalcancedasmaos@gmail\.com\.$/).boundingBox();
  const linha2 = await rodape.getByText(/^Nunca pedimos senhas nem códigos\. .*Desconfie e nos avise!$/).boundingBox();
  expect(linha1.y).toBeGreaterThanOrEqual(email.y + email.height);
  expect(linha2.y).toBeGreaterThanOrEqual(linha1.y + linha1.height);
  expect(linha1.height).toBeLessThan(20);
  expect(linha2.height).toBeLessThan(20);
});

test('paleta: bolinha de alto contraste liga o modo para baixa visão', async ({ page }) => {
  await page.goto('/sobre');
  await page.getByRole('button', { name: 'Escolher cor do site' }).click();
  await page.getByRole('button', { name: /Alto contraste/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-contraste', 'alto');
  // Letras bem maiores e rodapé preto com links amarelos, só neste modo.
  const letraMenu = () => page.locator('nav a').first().evaluate(a => parseFloat(getComputedStyle(a).fontSize));
  await expect.poll(letraMenu).toBeGreaterThan(17);
  await expect(page.locator('footer')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
  await expect(page.locator('footer').getByRole('link', { name: /André/ })).toHaveCSS('color', 'rgb(255, 255, 0)');
  await page.getByRole('button', { name: 'Escolher cor do site' }).click();
  await page.getByRole('button', { name: /Deuteranopia/ }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-contraste', 'alto');
  await expect.poll(letraMenu).toBe(14);
});

test('tema preto: textos claros nas caixas escuras; branco: subtítulo aparece', async ({ page }) => {
  await page.goto('/sobre');
  const escolher = async (nome) => {
    await page.getByRole('button', { name: 'Escolher cor do site' }).click();
    await page.getByRole('button', { name: nome, exact: true }).click();
  };
  const titulo = page.locator('#conteudo h1');
  await escolher('Cor Preto');
  await expect(titulo).toHaveCSS('color', 'rgb(248, 250, 252)');
  await escolher('Cor Branco');
  await expect(titulo).toHaveCSS('color', 'rgb(15, 23, 42)');
  await expect(titulo.locator('+ p')).toHaveCSS('color', 'rgb(15, 23, 42)');
});

test('Blocos Iônicos: os botões de cátion e ânion e a peça mudam de cor com a paleta', async ({ page }) => {
  await page.goto('/ionicos');
  const cation = page.getByRole('button', { name: /Cátion \+1/ });
  const anion = page.getByRole('button', { name: /Ânion -1/ });
  const escolher = async (nome) => {
    await page.evaluate(() => window.scrollTo(0, 0)); // rolar a página fecha o menu de cores
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: 'Escolher cor do site' }).click();
    await page.getByRole('button', { name: nome, exact: true }).click();
  };
  await expect(cation).toHaveCSS('background-color', 'rgb(14, 82, 194)');
  await escolher('Cor Ciano');
  await expect(cation).toHaveCSS('background-color', 'rgb(6, 182, 212)');
  await anion.click();
  await expect(anion).toHaveCSS('background-color', 'rgb(234, 88, 12)');
  await page.getByRole('button', { name: /Visualizar STL/ }).click();
  await expect(page.getByTitle('Iniciar rotação')).toHaveCSS('border-top-color', 'rgb(234, 88, 12)', { timeout: 60_000 });
  await escolher('Cor Marrom');
  await expect(anion).toHaveCSS('background-color', 'rgb(138, 90, 58)');
  await expect(page.getByTitle('Iniciar rotação')).toHaveCSS('border-top-color', 'rgb(138, 90, 58)');
});

test('modo offline: depois da 1ª visita o gerador abre e gera sem internet', async ({ page, context }) => {
  await page.goto('/gerador');
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    // espera o service worker terminar de guardar os arquivos
    while (!reg.active || reg.installing) await new Promise(r => setTimeout(r, 100));
  });
  await page.reload(); // passa a ser controlada pelo service worker
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('Você está sem internet', { exact: false })).toBeVisible();
  const campo = page.locator('#ionInput');
  await expect(campo).toBeVisible();
  await campo.fill('CO2');
  await page.getByRole('button', { name: 'Visualizar STL' }).click();
  await expect(page.getByRole('button', { name: 'Baixar Monocor STL' })).toBeVisible({ timeout: 60_000 });
  // Os contextos das moléculas também ficam guardados, mesmo sem ninguém os ter aberto antes.
  await page.goto('/moleculas');
  await page.getByRole('combobox', { name: 'Buscar molécula' }).fill('dipirona');
  await page.getByRole('combobox', { name: 'Buscar molécula' }).press('Enter');
  await page.getByRole('button', { name: 'Contexto Medicinal' }).click();
  await expect(page.getByRole('heading', { name: 'Como age no corpo' })).toBeVisible();
  await context.setOffline(false);
});

test('Arco-Íris: o texto do menu mantém o contraste enquanto a cor muda', async ({ page }) => {
  await page.goto('/sobre');
  await page.getByRole('button', { name: 'Escolher cor do site' }).click();
  await page.getByRole('button', { name: 'Cor Arco-Íris (RGB)' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-rgb', 'sim');
  await page.waitForTimeout(700); // fim da transição da cor anterior
  const menor = await page.evaluate(async () => {
    const ler = (cor) => { const n = cor.match(/[\d.]+/g).map(Number); return n.length < 4 ? [...n, 1] : n; };
    const sobre = (c, f) => c.slice(0, 3).map((v, i) => v * c[3] + f[i] * (1 - c[3]));
    const luz = (c) => c.map(v => v / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
    const nav = document.querySelector('nav');
    const link = [...nav.querySelectorAll('a')].find(a => !a.hasAttribute('aria-current'));
    let min = 21;
    const fim = performance.now() + 14_500; // um ciclo inteiro
    while (performance.now() < fim) {
      const fundo = ler(getComputedStyle(nav).backgroundColor).slice(0, 3);
      const [a, b] = [luz(sobre(ler(getComputedStyle(link).color), fundo)), luz(fundo)].sort((x, y) => y - x);
      min = Math.min(min, (a + 0.05) / (b + 0.05));
      await new Promise(r => setTimeout(r, 40));
    }
    return min;
  });
  expect(menor).toBeGreaterThanOrEqual(4.45); // folga do arredondamento das cores
});

test.describe('celular', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });

  test('menu Materiais Didáticos abre com um toque e a página não rola para o lado', async ({ page }) => {
    await page.goto('/sobre');
    // O celular monta a página com 750 px (src/utils/janelaCelular.js); 1 px de folga do arredondamento.
    const largura = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(largura).toBeGreaterThanOrEqual(750);
    expect(largura).toBeLessThanOrEqual(751);
    await page.getByRole('button', { name: /Materiais Didáticos/ }).tap();
    await page.getByRole('link', { name: 'Réguas Químicas' }).first().tap();
    await expect(page).toHaveURL(/\/reguas$/);
  });

  for (const [modo, cor] of [['padrão', '#0e52c2'], ['alto contraste', '#010101']]) {
    test(`menu O Projeto abre com um toque e cabe na tela (${modo})`, async ({ page }) => {
      await page.addInitScript((c) => localStorage.setItem('qam:corEscolhida', JSON.stringify(c)), cor);
      await page.goto('/gerador');
      await page.getByRole('button', { name: /O Projeto/ }).tap();
      const submenu = page.locator('#submenu-projeto');
      await expect(submenu.getByRole('link')).toHaveText(['Sobre o Projeto', 'Saiba Mais', 'Equipe']);
      const sobra = await submenu.evaluate(e => document.documentElement.clientWidth - e.getBoundingClientRect().right);
      expect(sobra).toBeGreaterThanOrEqual(0);
      await submenu.getByRole('link', { name: 'Equipe' }).tap();
      await expect(page).toHaveURL(/\/equipe$/);
    });
  }

  test('alto contraste: página menos encolhida, com letra grande e sem rolar para o lado', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('qam:corEscolhida', '"#010101"'));
    for (const rota of ['/gerador', '/parcerias', '/saiba-mais', '/bug']) {
      await page.goto(rota);
      await expect(page.locator('#conteudo h2').first()).toBeVisible();
      // Letras mais espaçadas: imita os aparelhos com fonte mais larga que a deste computador.
      await page.addStyleTag({ content: '* { letter-spacing: 0.08em !important; }' });
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(481);
    }
  });

  test('alto contraste: teclas de números em uma linha, abaixo do nome, e botão de gerar abaixo do campo', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('qam:corEscolhida', '"#010101"'));
    await page.goto('/gerador');
    const caixa = (alvo) => alvo.boundingBox();
    for (const [grupo, nome] of [[/subscrito/, 'Subscritos:'], [/sobrescrito/, 'Sobrescritos:'], [/sinal/, 'Sinais:']]) {
      const teclas = page.getByRole('group', { name: grupo });
      const primeira = await caixa(teclas.getByRole('button').first());
      const ultima = await caixa(teclas.getByRole('button').last());
      const rotulo = await caixa(teclas.getByText(nome));
      expect(Math.abs(primeira.y - ultima.y)).toBeLessThan(1);
      expect(rotulo.y + rotulo.height).toBeLessThanOrEqual(primeira.y);
    }
    // As 16 letras gregas ficam em duas linhas de oito, com o mesmo alinhamento.
    const gregas = page.getByRole('group', { name: /letra grega/ }).getByRole('button');
    await expect(gregas).toHaveCount(16);
    const [alfa, teta, pi] = [await caixa(gregas.nth(0)), await caixa(gregas.nth(7)), await caixa(gregas.nth(15))];
    expect(Math.abs(alfa.y - teta.y)).toBeLessThan(1);
    expect(pi.y).toBeGreaterThan(alfa.y);
    expect(Math.abs(pi.x - teta.x)).toBeLessThan(1);
    const campo = await caixa(page.locator('#ionInput'));
    const gerar = await caixa(page.getByRole('button', { name: 'Visualizar STL' }));
    expect(gerar.y).toBeGreaterThanOrEqual(campo.y + campo.height);
    expect(Math.abs(gerar.width - campo.width)).toBeLessThan(2);
  });

  test('rodapé: links ao lado do nome do projeto e versão do site visível', async ({ page }) => {
    await page.goto('/sobre');
    const rodape = page.locator('footer');
    await expect(rodape.getByText(/^V \d+\.\d+\.\d+ - \d{4}-\d{2}-\d{2}$/)).toBeVisible();
    const nome = await rodape.getByRole('heading').boundingBox();
    const email = await rodape.getByRole('link', { name: 'Enviar E-mail' }).boundingBox();
    expect(email.x).toBeGreaterThan(nome.x + nome.width);
  });
});

test('Dados Radioativos: escolher o dado, montar, virar e desmontar no visualizador 3D', async ({ page }) => {
  // Com "reduzir movimento" a montagem pula a animação e vai direto ao fim.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/dados-radioativos');
  await page.getByRole('heading', { name: 'Montagem e Resultado' }).scrollIntoViewIfNeeded();
  await expect(page.locator('[data-passo] canvas')).toBeVisible({ timeout: 30_000 });

  await page.getByRole('radio', { name: /5 faces radioativas/ }).check({ force: true });
  await expect(page.getByRole('radio', { name: /5 faces radioativas/ })).toBeChecked();
  await page.getByRole('button', { name: 'Montar', exact: true }).click();
  await expect(page.getByText('Dado montado.')).toBeVisible({ timeout: 30_000 });
  await page.getByRole('button', { name: 'Virar' }).click();
  await page.getByRole('button', { name: 'Desmontar' }).click();
  await expect(page.getByText(/Peça como sai da impressora/)).toBeVisible({ timeout: 30_000 });

  for (const imagem of ['dados-radioativos-kit', 'como-montar-o-dado']) {
    const img = page.locator(`img[src*="${imagem}"]`);
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate(i => i.naturalWidth)).toBeGreaterThan(0);
  }
});

test('o site abre em azul, mesmo com o roxo gravado por uma versão antiga, e lembra a cor escolhida', async ({ page }) => {
  await page.goto('/sobre');
  const roxo = page.getByRole('switch', { name: /Tema roxo/ });
  await expect(roxo).not.toBeChecked();
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('qam:corPrincipal', '"#511576"'); });
  await page.reload();
  await expect(roxo).not.toBeChecked();
  await expect(page.locator('nav').first()).toHaveCSS('background-color', 'rgb(14, 82, 194)');
  await roxo.click();
  await page.reload();
  await expect(roxo).toBeChecked();
});

// A cor da peça aparece na borda do botão de girar do visualizador 3D.
for (const { nome, rota } of [
  { nome: 'Giroscópio', rota: '/giroscopios' },
  { nome: 'Bloco iônico', rota: '/ionicos' },
  { nome: 'Régua', rota: '/reguas' }
]) {
  test(`modo RGB: a peça muda de cor junto com o site (${nome})`, async ({ page }) => {
    await page.goto(rota);
    await page.locator('form button[type="submit"]').click();
    const girar = page.getByRole('button', { name: 'Girar a peça automaticamente' });
    await expect(girar).toBeVisible({ timeout: 60_000 });
    const corDaPeca = () => girar.evaluate(b => b.style.borderColor);

    const antes = await corDaPeca();
    await page.waitForTimeout(400);
    expect(await corDaPeca()).toBe(antes); // sem o modo RGB a cor fica parada

    // Uma cor própria escolhida antes não impede a peça de seguir o modo RGB.
    await page.getByRole('button', { name: /na pré-visualização$/ }).click();
    await page.getByRole('textbox', { name: 'G', exact: true }).fill('200');
    await expect.poll(corDaPeca).not.toBe(antes);
    await page.keyboard.press('Escape');

    await page.evaluate(() => window.scrollTo(0, 0)); // rolar a página fecha o menu de cores
    await page.waitForTimeout(200);
    await page.getByRole('button', { name: 'Escolher cor do site' }).click();
    await page.getByRole('button', { name: /Arco-Íris/ }).click();
    const vistas = new Set();
    for (let i = 0; i < 5; i++) { vistas.add(await corDaPeca()); await page.waitForTimeout(300); }
    expect(vistas.size).toBeGreaterThanOrEqual(4);
    // Mesma cor do site no mesmo instante (o submit usa a cor do tema).
    const [peca, site] = await page.evaluate(() => [
      document.querySelector('button[title="Iniciar rotação"]').style.borderColor,
      document.querySelector('form button[type="submit"]').style.backgroundColor
    ]);
    expect(peca).toBe(site);
  });
}

const escolherCorLivre = async (page, abrir) => {
  await page.goto('/sobre');
  await abrir(page.getByRole('button', { name: 'Escolher cor do site' }));
  await abrir(page.getByRole('button', { name: 'Cor Livre (RGB)' }));
  const painel = page.getByRole('dialog', { name: 'Cor Livre (RGB)' });
  await expect(painel).toBeVisible();
  const menu = page.locator('nav').first();

  // Números
  await painel.getByRole('textbox', { name: 'R', exact: true }).fill('10');
  await painel.getByRole('textbox', { name: 'G', exact: true }).fill('120');
  await painel.getByRole('textbox', { name: 'B', exact: true }).fill('60');
  await expect(menu).toHaveCSS('background-color', 'rgb(10, 120, 60)');

  // Quadro: canto de cima à direita = cor pura; barra de tons: ponta esquerda = vermelho
  const tocar = async (nome, fx, fy) => {
    const c = await painel.getByRole('slider', { name: nome }).boundingBox();
    await abrir(painel.getByRole('slider', { name: nome }), { position: { x: c.width * fx, y: c.height * fy } });
  };
  await tocar('Tom da cor', 0.002, 0.5);
  await tocar('Saturação e brilho', 0.998, 0.004);
  const [r, g, b] = (await painel.getByRole('textbox').evaluateAll(cs => cs.map(c => Number(c.value))));
  expect(r).toBeGreaterThan(245); expect(g).toBeLessThan(12); expect(b).toBeLessThan(12);

  // Hexadecimal
  await abrir(painel.getByRole('button', { name: /Trocar o formato/ }));
  await abrir(painel.getByRole('button', { name: /Trocar o formato/ }));
  await painel.getByRole('textbox', { name: 'Código hexadecimal' }).fill('#7a3c10');
  await expect(menu).toHaveCSS('background-color', 'rgb(122, 60, 16)');

  // O painel cabe inteiro na tela
  const caixa = await painel.boundingBox();
  const tela = await page.evaluate(() => document.documentElement.clientWidth);
  expect(caixa.x).toBeGreaterThanOrEqual(0);
  expect(caixa.x + caixa.width).toBeLessThanOrEqual(tela);
  return caixa.width / tela;
};

test('Cor Livre: painel completo no computador', async ({ page }) => {
  await escolherCorLivre(page, (alvo, opcoes) => alvo.click(opcoes));
});

test.describe('Cor Livre no celular', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
  test('mesmo painel do computador, em tamanho bom para o dedo', async ({ page }) => {
    const parteDaTela = await escolherCorLivre(page, (alvo, opcoes) => alvo.tap(opcoes));
    expect(parteDaTela).toBeGreaterThan(0.55);
  });
});

test('Produções Científicas: a referência ABNT é copiada com a data de acesso', async ({ page }) => {
  await page.goto('/producoes-cientificas');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copiar referência ABNT' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Referência ABNT copiada.' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^GAITO, .*Acesso em: \d+ \S+ \d{4}\.$/);
});

test('Manual do Professor: cada kit leva à página do material', async ({ page }) => {
  await page.goto('/manual-do-professor');
  await page.getByRole('link', { name: 'Abrir Blocos Iônicos' }).click();
  await expect(page).toHaveURL(/\/ionicos$/);
});

test('página inicial: abre no endereço principal, mostra as fotos e leva ao gerador; a logo volta para ela', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/:\d+\/$/);
  await expect(page.getByRole('heading', { name: 'Química que se lê com as mãos' })).toBeVisible();
  // A frase em Braille é texto de verdade: dá para selecionar e copiar
  const selecionado = await page.getByRole('img', { name: 'A mesma frase em Braille' }).evaluate(el => {
    getSelection().selectAllChildren(el);
    return getSelection().toString();
  });
  expect(selecionado).toMatch(/^[\u2800-\u28FF]{29,}$/);
  for (const img of await page.locator('#painel-inicio img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate(i => i.naturalWidth)).toBeGreaterThan(0);
  }
  await page.getByRole('link', { name: 'Abrir o gerador' }).click();
  await expect(page).toHaveURL(/\/gerador$/);
  await page.getByRole('link', { name: /página inicial/ }).click();
  await expect(page.locator('#painel-inicio')).toBeVisible();
});

test('botões de sinais e letras gregas escrevem na fórmula, na posição do cursor', async ({ page }) => {
  await page.goto('/gerador');
  const campo = page.locator('#ionInput');
  await campo.fill('AgCl');
  await page.getByRole('button', { name: 'Inserir seta para baixo (precipitado)' }).click();
  await expect(campo).toHaveValue('AgCl↓');
  await campo.fill('');
  await page.getByRole('button', { name: 'Inserir alfa' }).click();
  await page.getByRole('button', { name: 'Inserir pi', exact: true }).click();
  await page.getByRole('button', { name: 'Inserir grau' }).click();
  await page.getByRole('button', { name: 'Inserir seta para cima (gás)' }).click();
  await expect(campo).toHaveValue('απ°↑');
  const sinais = await page.getByRole('group', { name: /sinal/ }).boundingBox();
  const gregas = await page.getByRole('group', { name: /letra grega/ }).boundingBox();
  expect(gregas.y).toBeGreaterThanOrEqual(sinais.y + sinais.height);
});

test('cada página tem um título principal só, com o nome da página', async ({ page }) => {
  for (const [endereco, titulo] of [['/', /mãos/], ['/gerador', /Gerador Braille/], ['/giroscopios', /Giroscópio/], ['/equipe', /Equipe/], ['/parcerias', /Parcerias/], ['/bug', /Bug/]]) {
    await page.goto(endereco);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(titulo);
  }
});
