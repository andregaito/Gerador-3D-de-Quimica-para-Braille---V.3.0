import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // dist = build gerado; public/vendor = bibliotecas de terceiros já minificadas (A-Frame, MindAR)
  globalIgnores(['dist', 'public/vendor']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: { ...globals.browser, __VERSAO_SITE__: 'readonly' },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Permite variáveis em MAIÚSCULAS ou com "_" inicial que ficam sem uso de propósito
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['**/*.test.{js,jsx}', 'vite.config.js', 'eslint.config.js', 'playwright.config.js', 'build/plugins.js', 'e2e/**/*.js'],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    // Modelo do service worker: __ARQUIVOS__ é trocado pela lista de arquivos no build.
    files: ['build/sw-modelo.js'],
    languageOptions: { globals: { ...globals.serviceworker, __ARQUIVOS__: 'readonly' } },
  },
  {
    files: ['src/workers/**/*.js'],
    languageOptions: { globals: { ...globals.worker } },
  },
])
