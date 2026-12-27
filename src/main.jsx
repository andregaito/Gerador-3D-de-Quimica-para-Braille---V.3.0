import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { iniciarMetricas } from './utils/metricas'
import { iniciarJanelaCelular } from './utils/janelaCelular'
import { migrarCorAntiga } from './utils/corInicial'

iniciarMetricas();

// Antes do primeiro desenho, para a página não mudar de tamanho nem de cor ao abrir.
iniciarJanelaCelular();
try { migrarCorAntiga(window.localStorage); } catch { /* armazenamento bloqueado */ }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Modo offline: depois da primeira visita, o site abre e gera peças mesmo sem
// internet (o service worker é gerado no build; ver build/plugins.js).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => { /* sem modo offline neste navegador */ });
  });
}
