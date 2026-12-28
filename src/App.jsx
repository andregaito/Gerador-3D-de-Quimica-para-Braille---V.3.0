import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import { getTheme, ehAltoContraste, ehTemaEscuro } from './data/theme';
import { ROTAS, REDIRECIONAMENTOS } from './data/rotas';
import { dadosDaPagina } from './data/paginas';
import { useBrailleGerador } from './hooks/useBrailleGerador';
import { useBlocoIonico } from './hooks/useBlocoIonico';
import { useGiroscopio } from './hooks/useGiroscopio';
import { useRegua } from './hooks/useRegua';
import { useMolecula } from './hooks/useMolecula';
import { usePersistedState } from './hooks/usePersistedState';
import { ModoRGBContext } from './context/ModoRGBContext';
import { ProvedorFerramentas } from './context/FerramentasContext';
import { CHAVE_COR, COR_PADRAO } from './utils/corInicial';
import { definirLetrasGrandes } from './utils/janelaCelular';
import { corDoCicloRGB, INTERVALO_CICLO_MS } from './utils/cicloRGB';

import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import AvisoOffline from './components/layout/AvisoOffline';

// ============================================================================
// APP.JSX — Orquestrador principal do site
//
// Este arquivo NAO contem a logica nem o layout de cada aba: ele apenas
// gerencia o tema de cores (compartilhado por todas as abas), guarda o estado
// das ferramentas (para nao perder o que foi digitado ao trocar de pagina) e
// monta as rotas a partir de `src/data/rotas.js`.
//
// Para adicionar/remover/reordenar uma pagina, edite apenas `src/data/rotas.js`:
// a rota e o item do menu sao gerados automaticamente a partir dele.
// ============================================================================

const NaoEncontradoTab = lazy(() => import('./tabs/NaoEncontradoTab'));

/** Cria ou atualiza uma <meta>/<link> do <head>. */
function definirNoHead(seletor, criar, atributo, valor) {
  let el = document.head.querySelector(seletor);
  if (!el) { el = criar(); document.head.appendChild(el); }
  el.setAttribute(atributo, valor);
}
const meta = (atributo, nome) => () => { const m = document.createElement('meta'); m.setAttribute(atributo, nome); return m; };

const CarregandoPagina = () => (
  <p role="status" className="p-8 min-h-screen text-center text-slate-700 font-medium">Carregando página…</p>
);

// Atualiza o título da aba do navegador, a descrição e o endereço canônico de
// cada página (SEO) e move o foco para o conteúdo a cada troca de página, para
// que leitores de tela anunciem a nova página.
function AnunciarTrocaDePagina({ mainRef }) {
  const { pathname } = useLocation();
  const primeiraRenderizacao = useRef(true);

  useEffect(() => {
    const caminho = pathname.replace(/^\/+|\/+$/g, ''); // a página inicial ("/") tem path vazio
    const conhecida = ROTAS.some(r => r.path === caminho);
    const p = dadosDaPagina(conhecida ? pathname : '/404-nao-encontrada');
    document.title = conhecida ? p.titulo : 'Página não encontrada | Química ao Alcance das Mãos';
    definirNoHead('meta[name="description"]', meta('name', 'description'), 'content', p.descricao);
    definirNoHead('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; }, 'href', p.url);
    definirNoHead('meta[property="og:url"]', meta('property', 'og:url'), 'content', p.url);
    definirNoHead('meta[property="og:title"]', meta('property', 'og:title'), 'content', p.titulo);
    definirNoHead('meta[property="og:description"]', meta('property', 'og:description'), 'content', p.descricao);
    definirNoHead('meta[name="robots"]', meta('name', 'robots'), 'content', p.indexar ? 'index, follow' : 'noindex, follow');

    if (primeiraRenderizacao.current) { primeiraRenderizacao.current = false; return; }
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [pathname, mainRef]);

  return null;
}

export default function App() {
  // Abre em azul; a cor escolhida fica salva no navegador e volta na próxima visita
  const [corSolida, setCorSolida] = usePersistedState(CHAVE_COR, COR_PADRAO);
  const [autoRotate, setAutoRotate] = useState(false);
  const mainRef = useRef(null);

  // Modo RGB gamer: o ciclo de cores roda aqui, no topo do site, e não dentro
  // do seletor de cores de cada página. Assim ele continua ao trocar de aba e
  // só para quando o visitante escolhe uma cor sólida ou usa o switch azul-roxo.
  const [modoRGBSalvo, setModoRGB] = usePersistedState('qam:modoRGB', false);
  const reduzirMovimento = useMemo(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  );
  const modoRGB = modoRGBSalvo && !reduzirMovimento;
  const [corRGB, setCorRGB] = useState(() => corDoCicloRGB(Date.now()));

  useEffect(() => {
    if (!modoRGB) return undefined;
    const atualizar = () => setCorRGB(corDoCicloRGB(Date.now()));
    atualizar();
    const intervalo = setInterval(atualizar, INTERVALO_CICLO_MS);
    return () => clearInterval(intervalo);
  }, [modoRGB]);

  // Escolher qualquer cor (paleta, cor livre ou switch) desliga o modo RGB.
  const setCorPrincipal = useCallback((cor) => { setModoRGB(false); setCorSolida(cor); }, [setModoRGB, setCorSolida]);
  const ativarModoRGB = useCallback(() => setModoRGB(true), [setModoRGB]);
  const contextoRGB = useMemo(() => ({ modoRGB, ativarModoRGB }), [modoRGB, ativarModoRGB]);

  const corPrincipal = modoRGB ? corRGB : corSolida;
  const theme = getTheme(corPrincipal);

  // Alto contraste (bolinha com óculos na paleta): reforça bordas, textos e o
  // foco do teclado e aumenta as letras em todo o site (regras em index.css).
  const altoContraste = ehAltoContraste(corPrincipal);
  useEffect(() => {
    if (altoContraste) document.documentElement.dataset.contraste = 'alto';
    else delete document.documentElement.dataset.contraste;
    definirLetrasGrandes(altoContraste);
  }, [altoContraste]);

  // Modo RGB ligado: o CSS tira a transição de cor do menu e dos botões (index.css).
  useEffect(() => {
    if (modoRGB) document.documentElement.dataset.rgb = 'sim';
    else delete document.documentElement.dataset.rgb;
  }, [modoRGB]);

  // Tema preto: avisos, campos e textos cinza trocam para as versões de fundo
  // escuro (cores em tailwind.config.js).
  const temaEscuro = ehTemaEscuro(theme);
  useEffect(() => {
    if (temaEscuro) document.documentElement.dataset.tema = 'escuro';
    else delete document.documentElement.dataset.tema;
  }, [temaEscuro]);

  const gerador = useBrailleGerador();
  // As peças seguem a cor do site, inclusive no modo RGB (ver useCorDaPeca).
  const ionico = useBlocoIonico(corPrincipal, modoRGB);
  const giroscopio = useGiroscopio(corPrincipal, modoRGB);
  const regua = useRegua(corPrincipal, modoRGB);
  const molecula = useMolecula(corPrincipal, modoRGB);

  // Cada página recebe só o tema; o estado da sua ferramenta vem pelo contexto.
  const propsDasPaginas = { theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate };

  return (
    <ModoRGBContext.Provider value={contextoRGB}>
    <ProvedorFerramentas gerador={gerador} ionico={ionico} giroscopio={giroscopio} regua={regua} molecula={molecula}>
      <Router>
        <AnunciarTrocaDePagina mainRef={mainRef} />
        <div className="flex flex-col min-h-screen font-sans text-slate-800 transition-colors duration-500" style={{ backgroundColor: theme.fundoPrincipal }}>
          <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-slate-900 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg">
            Pular para o conteúdo
          </a>

          <AvisoOffline />
          <Header theme={theme} />

          <Navigation theme={theme} />

          <main id="conteudo" ref={mainRef} tabIndex={-1} className="flex-grow min-h-[60vh] p-4 sm:p-6 w-full max-w-5xl mx-auto focus:outline-none">
            <Suspense fallback={<CarregandoPagina />}>
              <Routes>
                {ROTAS.map(({ path, pagina: Pagina }) => (
                  <Route key={path} path={`/${path}`} element={<Pagina {...propsDasPaginas} />} />
                ))}

                {REDIRECIONAMENTOS.map(({ de, para }) => (
                  <Route key={de} path={`/${de}`} element={<Navigate to={para} replace />} />
                ))}

                {/* Endereço desconhecido: página 404 com atalhos */}
                <Route path="*" element={<NaoEncontradoTab {...propsDasPaginas} />} />
              </Routes>
            </Suspense>
          </main>

          <Footer theme={theme} />
          <Analytics />
        </div>
      </Router>
    </ProvedorFerramentas>
    </ModoRGBContext.Provider>
  );
}
