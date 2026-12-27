import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { paginasEstaticas, modoOffline } from './build/plugins.js'
import { lerVersao } from './build/versao.js'

// Reaproveita os headers de segurança do vercel.json no `npm run preview`,
// para testar localmente o mesmo comportamento da produção (inclusive a CSP).
const vercel = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'))
const headersGlobais = Object.fromEntries(
  vercel.headers.find((h) => h.source === '/(.*)').headers.map(({ key, value }) => [key, value])
)

// https://vite.dev/config/
export default defineConfig({
  // paginasEstaticas: um HTML por página (SEO), sitemap.xml e robots.txt.
  // modoOffline: service worker que deixa o site funcionar sem internet.
  plugins: [react(), paginasEstaticas(), modoOffline()],
  // Versão e data do CHANGELOG.md, mostradas no rodapé.
  define: { __VERSAO_SITE__: JSON.stringify(lerVersao()) },
  build: {
    // O maior pedaço (~820 KB) é o Three.js do visualizador 3D, que só é baixado
    // nas páginas Gerador Braille e Blocos Iônicos.
    chunkSizeWarningLimit: 900,
  },
  // O Web Worker da geração 3D carrega os geradores sob demanda (import
  // dinâmico), o que só funciona com workers no formato de módulo ES.
  worker: {
    format: 'es',
  },
  preview: {
    headers: headersGlobais,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
})
