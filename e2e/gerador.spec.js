import { test, expect } from '@playwright/test';
import { strFromU8, unzipSync } from 'fflate';
import { readFile } from 'node:fs/promises';

// Lê as medidas de um STL binário (caixa envolvente em mm).
function caixaDoStl(buf) {
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const n = v.getUint32(80, true);
  const min = [Infinity, Infinity, Infinity]; const max = [-Infinity, -Infinity, -Infinity];
  for (let t = 0; t < n; t++) {
    for (let k = 0; k < 3; k++) {
      for (let e = 0; e < 3; e++) {
        const x = v.getFloat32(84 + t * 50 + 12 + k * 12 + e * 4, true);
        if (x < min[e]) min[e] = x; if (x > max[e]) max[e] = x;
      }
    }
  }
  return { n, x: max[0] - min[0], y: max[1] - min[1], z: max[2] - min[2], zMin: min[2] };
}

test('Gerador Braille: digitar, ver o Braille, gerar e baixar o STL certo', async ({ page }) => {
  await page.goto('/gerador');
  const campo = page.getByLabel('Digite a fórmula do Íon, Composto Químico ou Texto');
  await campo.fill('NH4+');
  await expect(page.getByText('Como o gerador entendeu:')).toBeVisible();
  await expect(page.getByText('NH₄⁺').first()).toBeVisible();
  await expect(page.getByText('⠨⠝⠨⠓⠲⠐⠖')).toBeVisible();

  await page.getByRole('button', { name: 'Visualizar STL' }).click();
  const baixar = page.getByRole('button', { name: 'Baixar Monocor STL' });
  await expect(baixar).toBeVisible({ timeout: 60_000 });

  const [download] = await Promise.all([page.waitForEvent('download'), baixar.click()]);
  expect(download.suggestedFilename()).toBe('MatrizBraille_NH4+.stl');
  const caixa = caixaDoStl(await readFile(await download.path()));
  expect(caixa.n).toBeGreaterThan(100);
  // Em pé na mesa: espessura (placa de 5 mm + ponto de 0,65 mm) no eixo Y.
  expect(caixa.y).toBeCloseTo(5.65, 1);
  expect(caixa.z).toBeGreaterThan(9);
  expect(caixa.zMin).toBeCloseTo(0, 2);
  // 7 celas na medida da norma: 6 x 6,6 + 2,7 + 2 x 2 (margem) = 46,3 mm.
  expect(caixa.x).toBeCloseTo(46.3, 1);

  // Versão colorida: 3MF com corpo, texto da frente e Braille separados.
  await expect(page.getByRole('switch', { name: /Ver a peça colorida/ })).toHaveAttribute('aria-checked', 'true');
  const [colorido] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Baixar Colorido 3MF' }).click()]);
  expect(colorido.suggestedFilename()).toBe('MatrizBraille_NH4+_colorido.3mf');
  const xml = strFromU8(unzipSync(new Uint8Array(await readFile(await colorido.path())))['3D/3dmodel.model']);
  expect([...xml.matchAll(/<object id="\d+" type="model" name="([^"]+)" pid/g)].map(m => m[1])).toEqual(['Corpo', 'Texto da frente', 'Braille']);
});

test('equação inicial: leitura completa, Unicode sem quebra e verso minimizado', async ({ page }) => {
  await page.goto('/gerador');
  const equacao = 'NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)';
  await expect(page.locator('#ionInput')).toHaveValue(equacao);
  await expect(page.getByText(equacao, { exact: true }).last()).toBeVisible();
  await expect(page.getByText('Quebra automática: linha 2 da peça')).toBeVisible();
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copiar Texto Braille' }).click();
  await expect(page.getByText('Copiado!')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).not.toContain('\n');

  await expect(page.getByLabel('Fonte do Texto')).toHaveCount(0);
  await page.getByRole('button', { name: 'Parâmetros do texto no verso' }).click();
  await expect(page.getByLabel('Fonte do Texto')).toHaveValue('arial');

  await page.locator('#ionInput').fill('SO₄');
  await page.getByRole('button', { name: 'Inserir 2 sobrescrito' }).click();
  await page.getByRole('button', { name: /Inserir carga negativa/ }).click();
  await expect(page.locator('#ionInput')).toHaveValue('SO₄²⁻');
});

test('isótopos e ligações: leitura, sugestão com um clique e botões de símbolos', async ({ page }) => {
  await page.goto('/gerador');
  const campo = page.locator('#ionInput');
  await campo.fill('C-14');
  await expect(page.getByText('⠨⠉⠤⠼⠁⠙')).toBeVisible();
  await expect(page.getByText(/C-14 sai como está escrito/)).toBeVisible();
  await page.getByRole('button', { name: /Trocar por ¹⁴C/ }).click();
  await expect(campo).toHaveValue('¹⁴C');
  await expect(page.getByText('⠡⠼⠁⠙⠨⠉')).toBeVisible();

  await campo.fill('HC');
  await page.getByRole('button', { name: 'Inserir ligação tripla' }).click();
  await campo.press('End');
  await campo.pressSequentially('CH');
  await expect(page.getByText('⠨⠓⠨⠉⠸⠇⠨⠉⠨⠓')).toBeVisible();

  const quatro = page.getByRole('button', { name: 'Inserir 4 sobrescrito' });
  await expect(quatro).toHaveText('⁴');
  // A fonte de largura fixa de alguns Android desenha o ⁴ em branco.
  for (const alvo of [quatro, campo]) expect(await alvo.evaluate(e => getComputedStyle(e).fontFamily)).not.toMatch(/mono/i);
});

test('mudar o texto depois de gerar bloqueia o download do modelo antigo (issue #3)', async ({ page }) => {
  await page.goto('/gerador');
  const campo = page.getByLabel('Digite a fórmula do Íon, Composto Químico ou Texto');
  await campo.fill('H2O');
  await page.getByRole('button', { name: 'Visualizar STL' }).click();
  await expect(page.getByRole('button', { name: 'Baixar Monocor STL' })).toBeVisible({ timeout: 60_000 });
  await campo.fill('CO2');
  await expect(page.getByRole('button', { name: /gerar de novo/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /Baixar/ })).toHaveCount(0);
});

test('texto longo numa linha só avisa que passa de 25 cm', async ({ page }) => {
  await page.goto('/gerador');
  await page.getByLabel('Quebrar linhas automaticamente').uncheck();
  await page.getByLabel('Digite a fórmula do Íon, Composto Químico ou Texto')
    .fill('A química estuda a matéria, suas propriedades, composição e transformações que ocorrem nela.');
  await expect(page.getByText(/pode não caber na impressora/)).toBeVisible();
  await page.getByLabel('Quebrar linhas automaticamente').check();
  await expect(page.getByText(/pode não caber na impressora/)).toHaveCount(0);
});

test('celas Braille 2D: abertas por padrão, minimizam e lembram a escolha', async ({ page }) => {
  await page.goto('/gerador');
  await expect(page.locator('#celas-braille-2d')).toBeVisible();
  await page.getByRole('button', { name: 'Minimizar as celas Braille 2D' }).click();
  await expect(page.locator('#celas-braille-2d')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Copiar Texto Braille' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Mostrar as celas Braille 2D' })).toBeVisible();
});

test('Blocos Iônicos: opções do Braille abertas, cartão do mesmo tamanho e peças com a mesma largura', async ({ page }) => {
  await page.goto('/ionicos');
  await expect(page.getByRole('radio', { name: 'Centralizado na peça' })).toBeChecked();
  const cartao = page.locator('#cartao-braille-ion');
  const altura = async () => (await cartao.boundingBox()).height;
  await page.getByRole('button', { name: 'Opções do Braille' }).click();
  await expect(page.getByRole('radio', { name: 'Centralizado na peça' })).toHaveCount(0);
  const fechado = await altura();
  await page.getByRole('button', { name: 'Opções do Braille' }).click();
  await expect(page.getByRole('radio', { name: 'Centralizado na peça' })).toBeChecked();
  expect(await altura()).toBeCloseTo(fechado, 0);
  // Tudo cabe sem rolagem, nas duas opções.
  const sobra = () => cartao.evaluate(e => e.scrollHeight - e.clientHeight);
  expect(await sobra()).toBeLessThanOrEqual(0);
  await page.getByRole('radio', { name: 'Abaixo do texto' }).check();
  expect(await altura()).toBeCloseTo(fechado, 0);
  expect(await sobra()).toBeLessThanOrEqual(0);

  await expect(page.getByText('60,0 mm (X) × 25,0 mm (Y)')).toBeVisible();
  await page.getByRole('button', { name: /Ânion -1/ }).click();
  await expect(page.getByText('60,0 mm (X) × 25,0 mm (Y)')).toBeVisible();
});

for (const { rota, gerar, arquivo, partes } of [
  { rota: '/giroscopios', gerar: /Visualizar STL/, arquivo: 'Giroscopio_H1', partes: ['Corpo', 'Texto do núcleo', 'Elétrons'] },
  { rota: '/ionicos', gerar: /Visualizar STL/, arquivo: 'BlocoIonico_H(+)_cation1', partes: ['Corpo', 'Texto da frente', 'Braille'] },
  { rota: '/reguas', gerar: 'Visualizar STL da régua', arquivo: 'Regua_9-0x6-0cm', partes: ['Corpo', 'Escala e borda'] },
]) {
  test(`${rota}: baixa Monocor STL e Colorido 3MF`, async ({ page }) => {
    await page.goto(rota);
    await page.getByRole('button', { name: gerar }).click();
    const monocor = page.getByRole('button', { name: 'Baixar Monocor STL' });
    await expect(monocor).toBeVisible({ timeout: 60_000 });
    const [stl] = await Promise.all([page.waitForEvent('download'), monocor.click()]);
    expect(stl.suggestedFilename()).toBe(`${arquivo}.stl`);

    const chave = page.getByRole('switch', { name: /Ver a peça colorida/ });
    await expect(chave).toHaveAttribute('aria-checked', 'true'); // começa colorida
    await chave.click();
    await expect(chave).toHaveAttribute('aria-checked', 'false');
    const [colorido] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Baixar Colorido 3MF' }).click()]);
    expect(colorido.suggestedFilename()).toBe(`${arquivo}_colorido.3mf`);
    const xml = strFromU8(unzipSync(new Uint8Array(await readFile(await colorido.path())))['3D/3dmodel.model']);
    expect([...xml.matchAll(/<object id="\d+" type="model" name="([^"]+)" pid/g)].map(m => m[1])).toEqual(partes);
  });
}

test('Giroscópios: o botão ao lado da rotação gira os anéis e volta sozinho ao fim', async ({ page }) => {
  await page.goto('/giroscopios');
  await page.getByRole('button', { name: /Visualizar STL/ }).click();
  const girar = page.getByRole('button', { name: 'Girar os anéis do giroscópio' });
  await expect(girar).toBeVisible({ timeout: 60_000 });
  await expect(page.locator('canvas')).toBeVisible();
  await girar.click();
  const parar = page.getByRole('button', { name: 'Parar o giro dos anéis do giroscópio' });
  await expect(parar).toBeVisible();
  await expect(girar).toBeVisible({ timeout: 60_000 }); // termina sozinho
  await girar.click();
  await parar.click();
  await expect(girar).toBeVisible();

  // Só o giroscópio tem esse botão.
  await page.goto('/reguas');
  await page.getByRole('button', { name: 'Visualizar STL da régua' }).click();
  await expect(page.getByRole('button', { name: 'Girar a peça automaticamente' })).toBeVisible({ timeout: 60_000 });
  await expect(girar).toHaveCount(0);
});

test('Blocos Iônicos: avisa quando a carga digitada é diferente da selecionada, sem impedir a geração', async ({ page }) => {
  await page.goto('/ionicos');
  const aviso = page.locator('#aviso-carga-ion');
  await expect(aviso).toBeEmpty();

  await page.getByRole('button', { name: /^Cátion \+2/ }).click();
  await expect(aviso).toContainText('H⁺ tem carga +1, mas está selecionado Cátion +2');
  await expect(page.getByRole('button', { name: 'Visualizar STL (Íon +2)' })).toBeEnabled();

  await page.getByLabel('2. Fórmula Química do Íon').fill('Ca2+');
  await expect(aviso).toBeEmpty();
  await page.getByLabel('2. Fórmula Química do Íon').fill('Cl-');
  await aviso.getByRole('button', { name: 'Usar Ânion -1' }).click();
  await expect(aviso).toBeEmpty();
  await expect(page.getByRole('button', { name: /^Ânion -1/ })).toHaveAttribute('aria-pressed', 'true');
});
