import { test, expect } from '@playwright/test';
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
  const baixar = page.getByRole('button', { name: /Baixar/ });
  await expect(baixar).toBeVisible({ timeout: 60_000 });

  const [download] = await Promise.all([page.waitForEvent('download'), baixar.click()]);
  expect(download.suggestedFilename()).toBe('MatrizBraille_NH4+.stl');
  const caixa = caixaDoStl(await readFile(await download.path()));
  expect(caixa.n).toBeGreaterThan(100);
  // Deitada na mesa: espessura = placa de 5 mm + ponto de 0,65 mm.
  expect(caixa.z).toBeCloseTo(5.65, 1);
  expect(caixa.zMin).toBeCloseTo(0, 2);
  // 7 celas na medida da norma: 6 x 6,6 + 2,7 + 2 x 2 (margem) = 46,3 mm.
  expect(caixa.x).toBeCloseTo(46.3, 1);
});

test('mudar o texto depois de gerar bloqueia o download do modelo antigo (issue #3)', async ({ page }) => {
  await page.goto('/gerador');
  const campo = page.getByLabel('Digite a fórmula do Íon, Composto Químico ou Texto');
  await campo.fill('H2O');
  await page.getByRole('button', { name: 'Visualizar STL' }).click();
  await expect(page.getByRole('button', { name: /Baixar/ })).toBeVisible({ timeout: 60_000 });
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
