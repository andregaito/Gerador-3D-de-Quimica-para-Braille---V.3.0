// ============================================================================
// Carrega as bibliotecas de Realidade Aumentada (A-Frame 1.5.0 + MindAR 1.2.5)
// SOMENTE quando o visitante abre a câmera, e a partir do próprio site
// (pasta public/vendor), em vez de CDNs externas em todas as páginas.
// Ganho: ~3 MB a menos em toda página que não usa AR, e nenhum script de
// terceiros rodando no site (menor risco de ataque à cadeia de fornecimento).
// ============================================================================

const SCRIPTS_AR = [
  '/vendor/aframe-1.5.0.min.js',
  '/vendor/mindar-image-aframe-1.2.5.prod.js'
];

let carregamento = null;

const carregarScript = (src) => new Promise((resolve, reject) => {
  const existente = document.querySelector(`script[data-ar-src="${src}"]`);
  if (existente) {
    if (existente.dataset.carregado === 'true') { resolve(); return; }
    existente.addEventListener('load', () => resolve(), { once: true });
    existente.addEventListener('error', () => reject(new Error(`Falha ao carregar ${src}`)), { once: true });
    return;
  }
  const script = document.createElement('script');
  script.src = src;
  script.async = false; // mantém a ordem: o MindAR depende do A-Frame
  script.dataset.arSrc = src;
  script.addEventListener('load', () => { script.dataset.carregado = 'true'; resolve(); }, { once: true });
  script.addEventListener('error', () => reject(new Error(`Falha ao carregar ${src}`)), { once: true });
  document.head.appendChild(script);
});

export const carregarBibliotecasAR = () => {
  if (window.AFRAME && window.AFRAME.components && window.AFRAME.components['mindar-image']) {
    return Promise.resolve();
  }
  if (!carregamento) {
    carregamento = SCRIPTS_AR.reduce((anterior, src) => anterior.then(() => carregarScript(src)), Promise.resolve())
      .catch((erro) => { carregamento = null; throw erro; });
  }
  return carregamento;
};
