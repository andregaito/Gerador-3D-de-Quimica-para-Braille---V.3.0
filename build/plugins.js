// Plugins de build do site (usados em vite.config.js).
//
// 1. paginasEstaticas: depois do build, cria um HTML por página (gerador.html,
//    ionicos.html, ...) com título, descrição, endereço canônico e prévia de
//    redes sociais próprios, além do sitemap.xml e do robots.txt. Na Vercel,
//    com a regra do vercel.json, o endereço /ionicos entrega ionicos.html; o React assume
//    a página normalmente depois de carregar.
// 2. modoOffline: gera o service worker (sw.js) com a lista de arquivos do
//    site, para ele abrir e gerar peças mesmo sem internet depois da 1ª visita.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { PAGINAS, dadosDaPagina, paginasIndexaveis, NOME_SITE, SITE_URL } from '../src/data/paginas.js';

const escaparHtml = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Troca o conteúdo de uma <meta>/<link> do HTML (precisa existir no index.html). */
function trocar(html, regex, novo) {
  if (!regex.test(html)) throw new Error(`paginasEstaticas: não encontrei ${regex} no index.html`);
  return html.replace(regex, novo);
}

export function htmlDaPagina(htmlBase, caminho) {
  const p = dadosDaPagina(caminho);
  const t = escaparHtml(p.titulo); const d = escaparHtml(p.descricao); const u = escaparHtml(p.url);
  let h = htmlBase;
  h = trocar(h, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  h = trocar(h, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`);
  h = trocar(h, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${u}" />`);
  h = trocar(h, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${p.indexar ? 'index, follow' : 'noindex, follow'}" />`);
  h = trocar(h, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${u}" />`);
  h = trocar(h, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`);
  h = trocar(h, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`);
  h = trocar(h, /<meta name="twitter:url" content="[^"]*" \/>/, `<meta name="twitter:url" content="${u}" />`);
  h = trocar(h, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`);
  h = trocar(h, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`);
  return h;
}

/** HTML dos endereços que não existem: fora do Google e sem endereço canônico. */
export function htmlNaoEncontrada(htmlBase) {
  let h = trocar(htmlBase, /<title>[^<]*<\/title>/, `<title>Página não encontrada | ${NOME_SITE}</title>`);
  h = trocar(h, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />');
  return trocar(h, /\s*<link rel="canonical" href="[^"]*" \/>/, '');
}

export function paginasEstaticas() {
  let pastaSaida = 'dist';
  return {
    name: 'qam-paginas-estaticas',
    apply: 'build',
    configResolved(config) { pastaSaida = config.build.outDir; },
    closeBundle() {
      const base = readFileSync(join(pastaSaida, 'index.html'), 'utf8');
      writeFileSync(join(pastaSaida, 'index.html'), htmlDaPagina(base, ''));
      Object.keys(PAGINAS).filter(c => !c.includes('/')).forEach(caminho => {
        writeFileSync(join(pastaSaida, `${caminho}.html`), htmlDaPagina(base, caminho));
      });
      // Endereço que não existe: a Vercel entrega o 404.html com o código 404 de
      // verdade, para o Google não guardar páginas inexistentes. O React abre
      // normalmente e mostra a tela "Erro 404".
      writeFileSync(join(pastaSaida, '404.html'), htmlNaoEncontrada(base));
      const hoje = new Date().toISOString().slice(0, 10);
      const urls = paginasIndexaveis().map(c => {
        const prioridade = c === '' ? 1 : PAGINAS[c].prioridade ?? 0.7;
        return `  <url>\n    <loc>${SITE_URL}/${c}</loc>\n    <lastmod>${hoje}</lastmod>\n    <priority>${prioridade.toFixed(1)}</priority>\n  </url>`;
      });
      writeFileSync(join(pastaSaida, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
      writeFileSync(join(pastaSaida, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    }
  };
}

// Pastas que NÃO entram no modo offline: arquivos grandes baixados sob
// demanda (3MF de 15 MB, Realidade Aumentada em teste, modelos das cartas).
const FORA_DO_OFFLINE = /^(downloads|vendor|marcadores|Modelos-3D-Cartas)\//;
const EXTENSOES_OFFLINE = /\.(js|css|html|webp|png|svg|jpg|jpeg|gif|woff2?|webmanifest|bin|wasm)$/;
const LIMITE_ARQUIVO = 2 * 1024 * 1024;

function listarArquivos(pasta) {
  return readdirSync(pasta).flatMap(nome => {
    const p = join(pasta, nome);
    return statSync(p).isDirectory() ? listarArquivos(p) : [p];
  });
}

export function modoOffline() {
  let pastaSaida = 'dist';
  return {
    name: 'qam-modo-offline',
    apply: 'build',
    enforce: 'post',
    configResolved(config) { pastaSaida = config.build.outDir; },
    closeBundle() {
      const arquivos = listarArquivos(pastaSaida)
        .map(p => ({ caminho: relative(pastaSaida, p).split('\\').join('/'), tamanho: statSync(p).size }))
        .filter(a => EXTENSOES_OFFLINE.test(a.caminho) && !FORA_DO_OFFLINE.test(a.caminho) && a.tamanho <= LIMITE_ARQUIVO)
        .filter(a => !/^(sw\.js|icone-512\.png|icone-maskable-512\.png|logo-preview\.png|previa-links\.jpg|404\.html)$/.test(a.caminho))
        // Páginas pelo endereço limpo (o vercel.json entrega /gerador a partir de gerador.html).
        .map(a => (a.caminho === 'index.html' ? '/' : `/${a.caminho.replace(/\.html$/, '')}`))
        .sort();
      const versao = Date.now().toString(36);
      const modelo = readFileSync(new URL('./sw-modelo.js', import.meta.url), 'utf8');
      const sw = modelo
        .replace('__VERSAO__', versao)
        .replace('__ARQUIVOS__', JSON.stringify(arquivos, null, 2));
      writeFileSync(join(pastaSaida, 'sw.js'), sw);
    }
  };
}
