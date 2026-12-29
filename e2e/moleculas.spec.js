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
const barra = (page) => page.getByRole('combobox', { name: 'Buscar molécula' });
/** Abre uma molécula pronta só com o teclado. */
const abrirPronta = async (page, nome) => { await barra(page).fill(nome); await barra(page).press('Enter'); };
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
  await abrirPronta(page, 'BF3');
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
  const busca = barra(page);
  await busca.fill('acido fosf');
  await expect(page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option', { name: /Ácido fosfórico H₃PO₄/ })).toHaveAttribute('aria-selected', 'true');
  await busca.press('Enter');
  await expect(resumo(page)).toContainText('H₃PO₄ · 8 átomos');
  await expect(busca).toHaveValue('Ácido fosfórico');
  await busca.fill('cobalto');
  await page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option', { name: /Hexa-aquacobalto/ }).click();
  await expect(resumo(page)).toContainText('CoH₁₂O₆²⁺ · 19 átomos');
  // Uma molécula pode estar em dois grupos, e o nome do grupo também serve para a busca.
  await busca.fill('mostarda');
  await expect(page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option', { name: /Armas Químicas/ })).toBeVisible();
  await abrirPronta(page, 'grafite');
  await expect(resumo(page)).toContainText('Total: 108 átomos');
  await busca.fill('armas quimicas');
  await expect(page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option')).toHaveCount(11);
  await busca.press('Escape');
  await abrirPronta(page, 'gás mostarda');
  await expect(resumo(page)).toContainText('C₄H₈Cl₂S · 15 átomos');
  await abrirPronta(page, 'fósforo roxo');
  await expect(resumo(page)).toContainText('H₈P₄₂ · 50 átomos');
  await busca.fill('xyzw');
  await expect(page.getByText('Nenhuma molécula pronta com esse nome.')).toBeVisible();
  await busca.press('Escape');
  await expect(page.getByText('Nenhuma molécula pronta com esse nome.')).toBeHidden();
});

const lista = (page) => page.getByRole('listbox', { name: 'Moléculas prontas' });
const marcada = (page) => page.locator('[role=option][aria-selected=true]');
const BOTOES = ['Limpar', 'Desfazer', 'Refazer', 'Símbolos'];
/** A barra e os botões, da esquerda para a direita, na mesma linha. */
const conferirLinhaDaBarra = async (page) => {
  let anterior = await barra(page).boundingBox();
  for (const nome of BOTOES) {
    const caixa = await page.getByRole('button', { name: nome, exact: true }).boundingBox();
    expect(caixa.x, nome).toBeGreaterThanOrEqual(anterior.x + anterior.width);
    expect(Math.abs(caixa.y + caixa.height / 2 - anterior.y - anterior.height / 2), nome).toBeLessThanOrEqual(2);
    anterior = caixa;
  }
};

test('barra única: o clique abre a lista inteira, por seção em ordem alfabética, com os botões logo à direita', async ({ page }) => {
  await abrir(page);
  await expect(page.getByLabel(/molécula ou escolher na lista/)).toHaveCount(1);
  await expect(page.getByText('Ou escolha na lista')).toHaveCount(0);
  await conferirLinhaDaBarra(page);

  await expect(lista(page)).toBeHidden();
  await barra(page).click();
  await expect(barra(page)).toHaveAttribute('aria-expanded', 'true');
  const secoes = await lista(page).getByRole('group').evaluateAll(gs => gs.map(g => document.getElementById(g.getAttribute('aria-labelledby')).textContent));
  expect(secoes).toHaveLength(16);
  expect(secoes).toEqual([...secoes].sort((a, b) => a.localeCompare(b, 'pt-BR')));
  await lista(page).getByRole('group', { name: /^Agrotóxicos/ }).getByRole('option', { name: /^Glifosato/ }).click();
  await expect(lista(page)).toBeHidden();
  await expect(resumo(page)).toContainText('C₃H₈NO₅P · 18 átomos');
  // Fechada, a barra diz que molécula está na tela, e a lista reabre nela.
  await expect(barra(page)).toHaveValue('Glifosato');
  await barra(page).click();
  await expect(marcada(page)).toHaveText(/^Glifosato/);
  await expect(marcada(page)).toBeInViewport();
  // Tocar no editor com a lista aberta só a fecha; o segundo toque, no mesmo lugar, é que coloca um átomo.
  const [x, y] = await page.locator('[data-editor-molecula]').evaluate(e => { const r = e.getBoundingClientRect(); return [r.right - 60, Math.min(r.bottom, window.innerHeight) - 20]; });
  await page.mouse.click(x, y);
  await expect(lista(page)).toBeHidden();
  await expect(resumo(page)).toContainText('C₃H₈NO₅P · 18 átomos');
  await page.mouse.click(x, y);
  await expect(resumo(page)).toContainText('19 átomos');
  // Molécula que não é da lista: a barra fica vazia, e desfazer traz o nome de volta.
  await expect(barra(page)).toHaveValue('');
  await page.getByRole('button', { name: 'Desfazer', exact: true }).click();
  await expect(barra(page)).toHaveValue('Glifosato');
});

test('barra única só com o teclado: setas, Page Down, Enter, Esc e Tab', async ({ page }) => {
  await abrir(page);
  const busca = barra(page);
  await busca.focus();
  await expect(lista(page)).toBeHidden(); // passar pela barra com Tab não abre nada
  await busca.press('ArrowDown');
  await expect(marcada(page)).toHaveText('Ácido bórico (H₃BO₃)'); // a fórmula que já está no nome não se repete
  await busca.press('ArrowDown');
  await expect(marcada(page)).toHaveText('Ácido carbônico CH₂O₃');
  // O leitor de tela segue a opção marcada; o foco não sai do campo.
  await expect(busca).toBeFocused();
  await expect(busca).toHaveAttribute('aria-activedescendant', await marcada(page).getAttribute('id'));
  await busca.press('PageDown');
  await expect(marcada(page)).toHaveText(/^Acefato/); // a primeira dos Agrotóxicos
  await expect(marcada(page)).toBeInViewport();
  await busca.press('PageDown');
  await busca.press('PageUp');
  await busca.press('PageUp');
  await expect(marcada(page)).toHaveText(/^Ácido bórico/);
  await busca.press('ArrowUp');
  await expect(marcada(page)).toHaveText(/^Sulfato de cobre/); // da primeira volta para a última
  await expect(marcada(page)).toBeInViewport();
  await busca.press('ArrowDown');
  await busca.press('Enter');
  await expect(busca).toHaveValue('Ácido bórico (H₃BO₃)');
  await expect(resumo(page)).toContainText('H₃BO₃ · 7 átomos');
  // Depois de escolher, digitar começa outra busca, sem precisar apagar o nome.
  await page.keyboard.type('glic');
  await expect(busca).toHaveValue('glic');
  await expect(page.getByRole('listbox', { name: 'Moléculas encontradas' }).getByRole('option').first()).toHaveAttribute('aria-selected', 'true');
  await busca.press('Escape');
  await expect(busca).toHaveValue('Ácido bórico (H₃BO₃)');
  await busca.press('ArrowDown');
  await expect(marcada(page)).toHaveText(/^Ácido bórico/);
  await busca.press('Tab');
  await expect(lista(page)).toBeHidden();
  await expect(page.getByRole('button', { name: 'Limpar', exact: true })).toBeFocused();
});

test('contextos: um botão por categoria, um texto aberto por vez, com tópicos e fontes', async ({ page }) => {
  await abrir(page);
  const contextos = page.locator('[data-contextos]');
  const botao = (nome) => contextos.getByRole('button', { name: nome });
  const topico = (nome) => contextos.getByRole('heading', { name: nome });
  await expect(contextos).toBeHidden(); // sem molécula na tela
  await abrirPronta(page, '2,4-D');
  await expect(contextos.getByRole('button')).toHaveText([/Contexto Agrícola/, /Contexto Bélico/]);
  await expect(contextos.getByRole('heading')).toHaveCount(0);

  await botao('Contexto Agrícola').click();
  await expect(topico(/^Contexto Agrícola: 2,4-D/)).toBeVisible();
  for (const nome of ['Onde e quando foi usado', 'Função na agricultura', 'Impactos no ambiente e na saúde', 'Alternativas: vale a pena usar?', 'Outros usos', 'O que diz a lei']) await expect(topico(nome)).toBeVisible();
  await expect(contextos).toContainText('agrotóxico só pode ser produzido, vendido e usado com registro'); // o parágrafo final
  await expect(contextos.getByRole('link').first()).toHaveAttribute('href', /^https:/);

  // Abrir o outro fecha este; clicar de novo fecha.
  await botao('Contexto Bélico').click();
  await expect(topico(/^Contexto Bélico: 2,4-D/)).toBeVisible();
  await expect(topico('Função na agricultura')).toBeHidden();
  await expect(botao('Contexto Agrícola')).toHaveAttribute('aria-expanded', 'false');
  // A categoria segue aberta na próxima molécula que a tem.
  await abrirPronta(page, 'cloropicrina');
  await expect(topico(/^Contexto Bélico: Cloropicrina/)).toBeVisible();
  await abrirPronta(page, 'glicose');
  await expect(contextos.getByRole('heading')).toHaveCount(0);
  await botao('Contexto Medicinal').click();
  await botao('Contexto Medicinal').click();
  await expect(contextos.getByRole('heading')).toHaveCount(0);
});

test('contextos: se o texto não baixar, a página avisa e deixa tentar de novo', async ({ browser }) => {
  const contexto = await browser.newContext({ serviceWorkers: 'block' }); // sem a cópia guardada para usar sem internet
  const page = await contexto.newPage();
  await abrir(page);
  await abrirPronta(page, 'glifosato');
  await page.route('**/assets/agricola-*', rota => rota.abort());
  await page.getByRole('button', { name: 'Contexto Agrícola' }).click();
  await expect(page.getByRole('alert')).toContainText('Não deu para baixar este texto');
  await page.unroute('**/assets/agricola-*');
  // Muitos navegadores guardam a falha e não pedem mais aquele endereço: imita um deles.
  await page.route(/\/assets\/agricola-[^?]*$/, rota => rota.abort());
  await page.getByRole('button', { name: 'Tentar de novo' }).click();
  await expect(page.getByRole('heading', { name: 'Função na agricultura' })).toBeVisible();
  await contexto.close();
});

test('contexto: não some ao arrumar, desfazer, refazer nem recarregar, e é sempre o da molécula na tela', async ({ page }) => {
  await abrir(page);
  const contexto = page.locator('[data-contextos]');
  const botao = (nome) => page.getByRole('button', { name: nome, exact: true });
  await abrirPronta(page, 'gás mostarda');
  await contexto.getByRole('button', { name: 'Contexto Bélico' }).click();
  await expect(contexto).toContainText('12 de julho de 1917');
  // Arrumar muda só a posição dos átomos: o texto continua aberto, como estava.
  await botao('Arrumar tudo').click();
  await expect(contexto).toContainText('12 de julho de 1917');
  // Com um átomo a mais já não é a mostarda da lista; desfeito, volta a ser.
  await botao('Colocar C solto').click();
  await expect(resumo(page)).toContainText('16 átomos');
  await expect(contexto).toBeHidden();
  await botao('Desfazer').click();
  await expect(contexto).toContainText('mostarda');
  // Voltar para a molécula anterior volta também para o contexto dela.
  await abrirPronta(page, 'cloropicrina');
  await expect(contexto).toContainText('Cloropicrina');
  await botao('Desfazer').click();
  await expect(contexto).toContainText('mostarda');
  await botao('Refazer').click();
  await expect(contexto).toContainText('Cloropicrina');
  // Recarregada, a página reconhece a molécula de novo; o texto volta fechado.
  await page.reload();
  await contexto.getByRole('button', { name: 'Contexto Bélico' }).click();
  await expect(contexto).toContainText('Cloropicrina');
  await botao('Limpar').click();
  await expect(contexto).toBeHidden();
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
  await abrirPronta(page, 'H2O');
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
  await abrirPronta(page, 'XeF4');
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
  await abrirPronta(page, 'hélio');
  await estudar('Orbitais');
  await expect(page.getByRole('radiogroup', { name: /Orbitais/ }).getByRole('radio', { checked: true })).toHaveAccessibleName(/1s .* 2 elétrons/, { timeout: 30_000 });
  await estudar('Potencial eletrostático');
  await expect(page.getByText('Quase igual em toda a volta:')).toBeVisible({ timeout: 30_000 });
  await abrirPronta(page, 'NaOH');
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
  await abrirPronta(page, 'HCN');
  await expect(page.locator('[data-cargas-parciais]')).toContainText('δ⁻ (negativa) em N1', { timeout: 30_000 });
  await expect(esconder).toBeVisible();
  // Cl–O: abaixo de 0,4 na escala de Pauling, mas polar no cálculo.
  await abrirPronta(page, 'HClO2');
  await expect(page.locator('[data-cargas-parciais]')).toContainText('δ⁺ (positiva) em Cl1, H1', { timeout: 30_000 });
});

test.describe('celular', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
  test('barra única: a seta abre a lista sem o teclado do aparelho, com os botões à direita', async ({ page }) => {
    await abrir(page);
    await conferirLinhaDaBarra(page);
    const seta = page.getByRole('button', { name: 'Lista de moléculas prontas' });
    await seta.tap();
    await expect(lista(page)).toBeInViewport({ ratio: 0.95 });
    await expect(barra(page)).not.toBeFocused(); // com o foco no campo, o teclado cobriria a lista
    await lista(page).getByRole('option', { name: /^Ácido carbônico/ }).tap();
    await expect(resumo(page)).toContainText('CH₂O₃ · 6 átomos');
    await expect(lista(page)).toBeHidden();
    // Tocar no nome abre o teclado, já pronto para digitar outro. O teclado cobre a metade de baixo
    // da tela: a barra sobe para baixo do menu, e a lista fica à vista.
    await barra(page).evaluate(e => window.scrollBy(0, e.getBoundingClientRect().top - window.innerHeight * 0.7));
    await barra(page).tap();
    await expect(barra(page)).toBeFocused();
    const { topo, menu, altura } = await barra(page).evaluate(e => ({ topo: e.getBoundingClientRect().top, menu: document.querySelector('nav').getBoundingClientRect().bottom, altura: window.innerHeight }));
    expect(topo).toBeGreaterThan(menu);
    expect(topo).toBeLessThan(altura * 0.2);
    await page.keyboard.type('ozonio');
    await page.getByRole('option', { name: /^Ozônio/ }).tap();
    await expect(resumo(page)).toContainText('O₃ · 3 átomos');
    await expect(barra(page)).not.toBeFocused(); // o teclado se recolhe, e o editor aparece
  });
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
