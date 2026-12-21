/* Service worker do Química ao Alcance das Mãos (gerado no build por build/plugins.js).
 * Guarda o site no aparelho para ele abrir e gerar peças sem internet, depois
 * da primeira visita (redes instáveis de escola, 4G/5G fraco).
 * - Páginas: busca na rede primeiro; sem rede, usa a cópia guardada.
 * - Arquivos do site (JS, CSS, imagens): usa a cópia guardada; se não tiver, busca e guarda.
 * - Downloads grandes (3MF), Realidade Aumentada e outros sites: sempre direto da rede.
 */
const VERSAO = '__VERSAO__';
const CACHE = `qam-${VERSAO}`;
const ARQUIVOS = __ARQUIVOS__;

self.addEventListener('install', (evento) => {
  evento.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ARQUIVOS)));
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter(n => n.startsWith('qam-') && n !== CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

// Respostas que vieram de um redirecionamento não podem responder a uma
// navegação: refaz a resposta só com o conteúdo.
const limpa = async (r) => (r && r.redirected
  ? new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers })
  : r);

// Os arquivos são guardados sem o cabeçalho Origin, mas os módulos JS pedem
// com Origin; se o servidor responder "Vary: Origin" a busca falharia.
const BUSCA = { ignoreVary: true };

// Em rede muito lenta (4G fraco da escola), não deixa a página presa
// esperando: depois de alguns segundos usa a cópia guardada.
const comPrazo = (promessa, ms) => Promise.race([
  promessa,
  new Promise((_, rejeita) => setTimeout(() => rejeita(new Error('prazo')), ms)),
]);

const FORA = /^\/(downloads|vendor|marcadores|Modelos-3D-Cartas|_vercel)\//;

self.addEventListener('fetch', (evento) => {
  const req = evento.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || FORA.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    evento.respondWith((async () => {
      try {
        const resposta = await comPrazo(fetch(req), 6000);
        if (resposta.ok && !resposta.redirected) {
          const cache = await caches.open(CACHE);
          cache.put(req, resposta.clone());
        }
        return resposta;
      } catch {
        const cache = await caches.open(CACHE);
        const guardada = (await cache.match(req, { ignoreSearch: true, ignoreVary: true }))
          || (await cache.match(url.pathname.replace(/\/$/, '') || '/', BUSCA))
          || (await cache.match('/', BUSCA));
        return guardada ? limpa(guardada) : Response.error();
      }
    })());
    return;
  }

  evento.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const guardado = await cache.match(req, BUSCA);
    if (guardado) return limpa(guardado);
    const resposta = await fetch(req);
    if (resposta.ok && url.pathname.startsWith('/assets/')) cache.put(req, resposta.clone());
    return resposta;
  })());
});
