import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { strFromU8, unzipSync } from 'fflate';

const resumo = (page) => page.locator('[data-resumo-molecula]');
/** Põe o editor no meio da tela e devolve o centro dele. */
const centro = async (page) => {
  const editor = page.locator('[data-editor-molecula]');
  await expect(editor.locator('canvas')).toBeVisible({ timeout: 30_000 });
  await editor.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(500);
  const c = await editor.boundingBox();
  return { x: c.x + c.width / 2, y: c.y + c.height / 2 };
};
const abrir = async (page) => { await page.goto('/moleculas'); return centro(page); };
const arrastar = async (page, de, ate) => {
  await page.mouse.move(...de); await page.mouse.down();
  await page.mouse.move(...ate, { steps: 6 }); await page.mouse.up();
};

test('monta etanol com o mouse, arruma e baixa STL e 3MF com uma cor por elemento', async ({ page }) => {
  const { x, y } = await abrir(page);
  await page.mouse.click(x, y);
  await expect(resumo(page)).toContainText('1 átomo');
  await arrastar(page, [x, y], [x + 120, y]);
  await expect(resumo(page)).toContainText('C₂ · 2 átomos');
  // Girar no vazio não muda a molécula
  await arrastar(page, [x - 200, y + 120], [x - 140, y + 100]);
  await page.getByRole('button', { name: 'O, Oxigênio' }).click();
  await page.getByRole('button', { name: 'Ligar O aqui' }).click();
  await page.getByRole('button', { name: 'Arrumar tudo' }).click();
  await expect(resumo(page)).toContainText('C₂H₆O · 9 átomos · massa molar 46,07 g/mol');

  await page.getByRole('button', { name: /Visualizar STL/ }).click();
  const [stl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Baixar Monocor STL' }).click({ timeout: 60_000 })]);
  expect(stl.suggestedFilename()).toBe('Molecula_C2H6O.stl');
  const [colorido] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Baixar Colorido 3MF' }).click()]);
  const modelo = strFromU8(unzipSync(readFileSync(await colorido.path()))['3D/3dmodel.model']);
  expect(modelo.match(/<m:color /g)).toHaveLength(3);

  // Mudar a molécula bloqueia o arquivo antigo; recarregar a página não perde a molécula.
  await page.getByRole('button', { name: 'Desfazer' }).click();
  await expect(page.getByRole('button', { name: /gerar de novo/ })).toBeVisible();
  await page.reload();
  await expect(resumo(page)).toContainText('C₂O · 3 átomos');
});

test('ferramentas: tipo da ligação, medida e apagar', async ({ page }) => {
  let { x, y } = await abrir(page);
  await page.mouse.click(x - 60, y);
  await arrastar(page, [x - 60, y], [x + 80, y]);
  await page.locator('#molAtomo').selectOption({ index: 1 });
  await page.locator('#molOutro').selectOption('C2');
  await expect(page.locator('#molOrdem')).toHaveValue('1');
  ({ x, y } = await centro(page));
  await page.mouse.click(x - 10, y); // no meio da ligação
  await expect(page.locator('#molOrdem')).toHaveValue('2');

  await page.getByRole('button', { name: 'Ajustar' }).click();
  ({ x, y } = await centro(page));
  await page.mouse.click(x - 10, y);
  await expect(page.locator('#molMedida')).toHaveValue('1,530');
  await page.locator('#molMedida').fill('2');
  await page.getByRole('button', { name: 'Aplicar' }).click();
  await expect(page.locator('#molMedida')).toHaveValue('2,000');

  await page.getByRole('button', { name: 'Apagar', exact: true }).click();
  ({ x, y } = await centro(page));
  await page.mouse.click(x - 60, y);
  await expect(resumo(page)).toContainText('1 átomo');
});

test('só com botões e listas: monta água e troca o elemento pela tabela periódica', async ({ page }) => {
  await abrir(page);
  await page.getByRole('button', { name: 'Tabela periódica' }).click();
  await page.getByRole('group', { name: /Tabela periódica/ }).getByRole('button', { name: 'O, Oxigênio' }).press('Enter');
  await page.getByRole('button', { name: 'Colocar O solto' }).press('Enter');
  await page.getByRole('button', { name: 'Só adicionar hidrogênios' }).press('Enter');
  await expect(resumo(page)).toContainText('H₂O');
  await expect(page.getByText('Geometria em volta de O1:')).toContainText('angular');
  await page.getByRole('button', { name: 'Aumentar a carga' }).click();
  await page.getByRole('button', { name: 'Só adicionar hidrogênios' }).click();
  await expect(resumo(page)).toContainText('H₃O⁺');
});

test('medidas: o comprimento alonga a peça e a escala não engrossa as ligações', async ({ page }) => {
  await abrir(page);
  await page.locator('#molModelo').selectOption('trifluoreto-boro');
  const previstas = page.locator('[data-medidas-previstas]');
  await expect(previstas).toContainText('5,0 mm');
  const largura = async () => Number((await previstas.innerText()).match(/cerca de (\d+)/)[1]);
  const antes = await largura();
  await page.getByLabel('Comprimento das ligações', { exact: true }).fill('200');
  expect(await largura()).toBeGreaterThan(antes * 1.5);
  await page.getByLabel('Escala da peça (mm para cada Å)', { exact: true }).fill('6');
  await expect(previstas).toContainText('2,0 mm');
  await expect(page.getByText('podem quebrar na impressão')).toBeVisible();
  // Colocar e medir átomos continua em Å de verdade, mesmo com as ligações alongadas.
  await page.locator('#molAtomo').selectOption({ index: 1 });
  await page.getByRole('button', { name: 'Medidas padrão' }).click();
  expect(await largura()).toBe(antes);
});

test('busca: acha pelo nome sem acento e pela fórmula, e abre com o teclado ou com um toque', async ({ page }) => {
  await abrir(page);
  const busca = page.getByRole('combobox', { name: 'Buscar molécula' });
  await busca.fill('acido fosf');
  await expect(page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option', { name: /Ácido fosfórico H₃PO₄/ })).toHaveAttribute('aria-selected', 'true');
  await busca.press('Enter');
  await expect(resumo(page)).toContainText('H₃PO₄ · 8 átomos');
  await expect(busca).toHaveValue('');
  await busca.fill('cobalto');
  await page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option', { name: /Hexa-aquacobalto/ }).click();
  await expect(resumo(page)).toContainText('CoH₁₂O₆²⁺ · 19 átomos');
  // Uma molécula pode estar em dois grupos, e os alótropos grandes abrem pela lista.
  await busca.fill('mostarda');
  await expect(page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option', { name: /Armas Químicas/ })).toBeVisible();
  await page.locator('#molModelo').selectOption('grafite');
  await expect(resumo(page)).toContainText('Total: 108 átomos');
  await expect(page.locator('#molModelo optgroup[label="Armas Químicas"] option')).toHaveCount(11);
  // O contexto histórico só aparece nos compostos da seção, e abre no clique.
  await expect(page.locator('[data-contexto-historico]')).toBeHidden();
  await page.locator('#molModelo').selectOption('gas-mostarda');
  await expect(resumo(page)).toContainText('C₄H₈Cl₂S · 15 átomos');
  const contexto = page.locator('[data-contexto-historico]');
  await expect(contexto.getByRole('button', { name: /Contexto histórico/ })).toBeVisible();
  await expect(contexto.getByText('Onde e quando foi usado')).toBeHidden();
  await contexto.getByRole('button', { name: /Contexto histórico/ }).click();
  await expect(contexto.getByText('Onde e quando foi usado')).toBeVisible();
  await expect(contexto).toContainText('12 de julho de 1917');
  await page.locator('#molModelo').selectOption('fosforo-roxo');
  await expect(resumo(page)).toContainText('H₈P₄₂ · 50 átomos');
  await expect(page.locator('[data-contexto-historico]')).toBeHidden();
  await busca.fill('xyzw');
  await expect(page.getByText('Nenhuma molécula pronta com esse nome.')).toBeVisible();
  await busca.press('Escape');
  await expect(page.getByText('Nenhuma molécula pronta com esse nome.')).toBeHidden();
});

test('várias moléculas: massa de cada uma, nome do arquivo com "_" e Limpar', async ({ page }) => {
  await abrir(page);
  await page.getByRole('button', { name: 'N, Nitrogênio' }).click();
  await page.getByRole('button', { name: 'Colocar N solto' }).click();
  await page.getByRole('button', { name: 'Ligar N aqui' }).click();
  await page.locator('#molOutro').selectOption('N1');
  await page.locator('#molOrdem').selectOption('3');
  await page.getByRole('button', { name: 'H, Hidrogênio' }).click();
  for (let i = 0; i < 3; i++) {
    await page.locator('#molAtomo').selectOption('');
    await page.getByRole('button', { name: 'Colocar H solto' }).click();
    await page.getByRole('button', { name: 'Ligar H aqui' }).click();
  }
  await expect(resumo(page)).toHaveText('Total: 8 átomos • H₂: Massa Molar 2,02 g/mol • N₂: Massa Molar 28,01 g/mol • Massa Molar Total 34,06 g/mol');
  await page.getByRole('button', { name: /Visualizar STL/ }).click();
  const [stl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Baixar Monocor STL' }).click({ timeout: 60_000 })]);
  expect(stl.suggestedFilename()).toBe('Molecula_3H2_N2.stl');
  // No estudo, escolhe-se uma das moléculas.
  await page.getByRole('button', { name: 'Simetria', exact: true }).click();
  await page.getByRole('group', { name: 'Qual molécula estudar' }).getByRole('button', { name: 'N₂' }).click();
  await expect(page.locator('[data-grupo-pontual]')).toHaveText('D∞h');
  await page.getByRole('button', { name: 'Limpar', exact: true }).click();
  await expect(resumo(page)).toHaveText('Molécula vazia.');
});

test('estudo: orbitais, potencial, vibrações e simetria', async ({ page }) => {
  await abrir(page);
  await page.locator('#molModelo').selectOption('agua');
  const estudar = (nome) => page.getByRole('button', { name: nome, exact: true }).click();
  await estudar('Orbitais');
  const orbitais = page.getByRole('radiogroup', { name: /Orbitais/ });
  await expect(orbitais.getByRole('radio', { checked: true })).toHaveAccessibleName(/4\. −12,4\d eV \(HOMO\)/, { timeout: 30_000 });
  await orbitais.getByRole('radio', { checked: true }).press('ArrowUp'); // um acima: o LUMO
  await expect(page.locator('[data-visor-estudo] [role=application]')).toHaveAttribute('aria-label', /Orbital 5 de 6 de H₂O/);
  await estudar('Potencial eletrostático');
  await expect(page.getByText('Mais negativo (vermelho):').locator('..')).toContainText('perto de O1');
  await expect(page.locator('[data-cargas-parciais]')).toContainText('δ⁻ (negativa) em O1');
  await expect(page.locator('[data-cargas-parciais]')).toContainText('δ⁺ (positiva) em H1, H2');
  await expect(page.getByText('Momento dipolar:').locator('..')).toContainText('1,86 D');
  await estudar('Vibrações');
  await expect(page.getByRole('radiogroup', { name: /Vibrações/ }).getByRole('radio')).toHaveCount(3);
  await page.getByRole('button', { name: 'Pausar' }).click();
  await expect(page.getByRole('button', { name: 'Animar' })).toBeVisible();
  // Trocar de molécula refaz o estudo; sem dados no MOPAC, as vibrações vêm do campo de força.
  await page.locator('#molModelo').selectOption('tetrafluoreto-xenonio');
  await expect(page.getByText(/campo de força \(molas entre os átomos\)/)).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole('radiogroup', { name: /Vibrações/ }).getByRole('radio')).toHaveCount(9);
  await estudar('Simetria');
  await expect(page.locator('[data-grupo-pontual]')).toHaveText('D4h');
  await page.getByRole('checkbox', { name: /σh/ }).check();
});

test('estudo: funciona com átomos sozinhos e metais, e δ⁺ e δ⁻ somem com dois toques', async ({ page }) => {
  await abrir(page);
  const estudar = (nome) => page.getByRole('button', { name: nome, exact: true }).click();
  const visor = page.locator('[data-visor-estudo] [role=application]');
  await page.locator('#molModelo').selectOption('helio');
  await estudar('Orbitais');
  await expect(page.getByRole('radiogroup', { name: /Orbitais/ }).getByRole('radio', { checked: true })).toHaveAccessibleName(/1s .* 2 elétrons/, { timeout: 30_000 });
  await estudar('Potencial eletrostático');
  await expect(page.getByText('Quase igual em toda a volta:')).toBeVisible({ timeout: 30_000 });
  await page.locator('#molModelo').selectOption('hidroxido-sodio');
  await expect(page.locator('[data-cargas-parciais]')).toContainText('δ⁺ (positiva) em Na1', { timeout: 30_000 });
  const esconder = page.getByRole('button', { name: 'Esconder δ⁺ e δ⁻' }); const mostrar = page.getByRole('button', { name: 'Mostrar δ⁺ e δ⁻' });
  await visor.dblclick({ position: { x: 120, y: 200 } });
  await expect(mostrar).toBeVisible();
  // Um toque só e girar a molécula não mudam nada.
  await page.waitForTimeout(500);
  await visor.click({ position: { x: 120, y: 200 } });
  await visor.dragTo(visor, { sourcePosition: { x: 100, y: 200 }, targetPosition: { x: 220, y: 240 } });
  await expect(mostrar).toBeVisible();
  await page.waitForTimeout(500);
  await visor.dblclick({ position: { x: 120, y: 200 } });
  await expect(esconder).toBeVisible();
  await esconder.click();
  await expect(mostrar).toBeVisible();
  // Outra molécula começa com as bolinhas à vista.
  await page.locator('#molModelo').selectOption('acido-cianidrico');
  await expect(page.locator('[data-cargas-parciais]')).toContainText('δ⁻ (negativa) em N1', { timeout: 30_000 });
  await expect(esconder).toBeVisible();
  // Cl–O: abaixo de 0,4 na escala de Pauling, mas polar no cálculo.
  await page.getByRole('combobox', { name: 'Buscar molécula' }).fill('HClO2');
  await page.getByRole('combobox', { name: 'Buscar molécula' }).press('Enter');
  await expect(page.locator('[data-cargas-parciais]')).toContainText('δ⁺ (positiva) em Cl1, H1', { timeout: 30_000 });
});

test.describe('celular', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
  for (const cor of ['#0e52c2', '#010101']) {
    test(`monta com o dedo e a página não rola para o lado (tema ${cor})`, async ({ page }) => {
      await page.addInitScript(c => localStorage.setItem('qam:corEscolhida', JSON.stringify(c)), cor);
      const { x, y } = await abrir(page);
      await page.touchscreen.tap(x, y);
      await expect(resumo(page)).toContainText('1 átomo');
      await page.getByRole('button', { name: 'Arrumar tudo' }).tap();
      await expect(resumo(page)).toContainText('CH₄');
      await page.getByRole('button', { name: 'Tabela periódica' }).tap();
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - (document.documentElement.dataset.contraste ? 480 : 750));
      expect(sobra).toBeLessThanOrEqual(1);
    });
  }
});
