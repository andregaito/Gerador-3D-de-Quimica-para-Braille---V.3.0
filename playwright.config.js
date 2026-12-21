import { defineConfig, devices } from '@playwright/test';

// Testes de ponta a ponta: abrem o site de verdade (build de produção em
// `vite preview`) e conferem o caminho principal: digitar, gerar e baixar.
// No CI o navegador é instalado com `npx playwright install chromium`.
// Para rodar com um Chromium já instalado, defina PW_CHROMIUM=/caminho/do/chromium.
const executablePath = process.env.PW_CHROMIUM || undefined;

export default defineConfig({
  testDir: './e2e',
  timeout: 90_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'off',
    acceptDownloads: true,
    launchOptions: executablePath ? { executablePath } : {},
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run build && npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
