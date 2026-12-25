// Métricas de uso (Umami Cloud): sem cookies e sem o texto digitado pelos visitantes.

// Website ID do Umami (público; cloud.umami.is > Websites > Settings).
export const UMAMI_WEBSITE_ID = '0bb81b87-41cf-422c-aa25-847d974a952b';
// Vazio = nada é carregado nem enviado.

// Só estes endereços contam (localhost e prévias da Vercel ficam de fora).
const DOMINIOS = [
  'quimicaaoalcancedasmaos.vercel.app',
  'quimicaaoalcancedasmaos.com.br',
  'www.quimicaaoalcancedasmaos.com.br',
];

export function atributosDoRastreador(websiteId) {
  if (!websiteId) return null;
  return {
    'data-website-id': websiteId,
    'data-domains': DOMINIOS.join(','),
    'data-exclude-search': 'true',
  };
}

/** `?metricas=off` deixa este navegador fora da contagem; `?metricas=on` volta a contar. */
export function preferenciaDeContagem(busca) {
  const valor = new URLSearchParams(busca).get('metricas');
  return valor === 'off' || valor === 'on' ? valor : null;
}

export function iniciarMetricas(websiteId = UMAMI_WEBSITE_ID) {
  try {
    const preferencia = preferenciaDeContagem(window.location.search);
    if (preferencia === 'off') localStorage.setItem('umami.disabled', '1');
    if (preferencia === 'on') localStorage.removeItem('umami.disabled');
  } catch { /* armazenamento bloqueado */ }

  const atributos = atributosDoRastreador(websiteId);
  if (!atributos) return;
  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://cloud.umami.is/script.js';
  Object.entries(atributos).forEach(([nome, valor]) => script.setAttribute(nome, valor));
  document.head.appendChild(script);
}

/** Registra um evento. Nunca pode atrapalhar o uso do site. */
export function registrar(evento, dados) {
  try {
    window.umami?.track(evento, dados);
  } catch { /* métricas bloqueadas ou indisponíveis */ }
}

// Só símbolos químicos, números e parênteses: texto livre (um nome, por exemplo) não passa.
const PARECE_FORMULA = /^(?:[A-Z][a-z]?|\d|[()[\]])+$/;

export function dadosDoDownload(ferramenta, nomeArquivo, dadosDaPeca) {
  const dados = { ferramenta, formato: nomeArquivo.split('.').pop().toLowerCase() };
  const ion = ferramenta === 'ionico' ? dadosDaPeca?.ionConfig : null;
  if (ion) {
    dados.tipo = ion.tipo;
    dados.valencia = ion.valencia;
    if (ion.formula?.length <= 15 && PARECE_FORMULA.test(ion.formula)) dados.formula = ion.formula;
  }
  return dados;
}
