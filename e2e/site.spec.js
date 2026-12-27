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

test('paleta: bolinha de alto contraste liga o modo para baixa visão', async ({ page }) => {
  await page.goto('/sobre');
  await page.getByRole('button', { name: 'Escolher cor do site' }).click();
  await page.getByRole('button', { name: /Alto contraste/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-contraste', 'alto');
  await page.getByRole('button', { name: 'Escolher cor do site' }).click();
  await page.getByRole('button', { name: /Deuteranopia/ }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-contraste', 'alto');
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
  await context.setOffline(false);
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
