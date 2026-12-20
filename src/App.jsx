import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import { getTheme } from './data/theme';
import { ROTAS, REDIRECIONAMENTOS, tituloDaRota } from './data/rotas';
import { useBrailleGerador } from './hooks/useBrailleGerador';
import { useBlocoIonico } from './hooks/useBlocoIonico';
import { useGiroscopio } from './hooks/useGiroscopio';
import { useRegua } from './hooks/useRegua';
import { usePersistedState } from './hooks/usePersistedState';
import { ModoRGBContext } from './context/ModoRGBContext';
import { corDoCicloRGB, INTERVALO_CICLO_MS } from './utils/cicloRGB';

import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';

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

const TITULO_SITE = 'Química ao Alcance das Mãos';

const CarregandoPagina = () => (
  <p role="status" className="p-8 text-center text-slate-700 font-medium">Carregando página…</p>
);

// Atualiza o título da aba do navegador e move o foco para o conteúdo a cada
// troca de página, para que leitores de tela anunciem a nova página.
function AnunciarTrocaDePagina({ mainRef }) {
  const { pathname } = useLocation();
  const primeiraRenderizacao = useRef(true);

  useEffect(() => {
    const titulo = tituloDaRota(pathname);
    document.title = titulo ? `${titulo} | ${TITULO_SITE}` : TITULO_SITE;

    if (primeiraRenderizacao.current) { primeiraRenderizacao.current = false; return; }
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [pathname, mainRef]);

  return null;
}

export default function App() {
  // A cor escolhida fica salva no navegador e volta na próxima visita
  const [corSolida, setCorSolida] = usePersistedState('qam:corPrincipal', '#511576');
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

  const gerador = useBrailleGerador();
  // A cor dos blocos segue a cor sólida, para o modelo 3D não ser recriado a cada passo do ciclo RGB.
  const ionico = useBlocoIonico(corSolida);
  const giroscopio = useGiroscopio(corSolida);
  const regua = useRegua(corSolida);

  const propsDasPaginas = { theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate, gerador, ionico, giroscopio, regua };

  return (
    <ModoRGBContext.Provider value={contextoRGB}>
      <Router>
        <AnunciarTrocaDePagina mainRef={mainRef} />
        <div className="flex flex-col min-h-screen font-sans text-slate-800 transition-colors duration-500" style={{ backgroundColor: theme.fundoPrincipal }}>
          <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-slate-900 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg">
            Pular para o conteúdo
          </a>

          <Header theme={theme} />

          <Navigation theme={theme} />

          <main id="conteudo" ref={mainRef} tabIndex={-1} className="flex-grow p-4 sm:p-6 w-full max-w-5xl mx-auto focus:outline-none">
            <Suspense fallback={<CarregandoPagina />}>
              <Routes>
                <Route path="/" element={<Navigate to="/gerador" replace />} />

                {ROTAS.map(({ path, pagina: Pagina }) => (
                  <Route key={path} path={`/${path}`} element={<Pagina {...propsDasPaginas} />} />
                ))}

                {REDIRECIONAMENTOS.map(({ de, para }) => (
                  <Route key={de} path={`/${de}`} element={<Navigate to={para} replace />} />
                ))}

                {/* Endereço desconhecido: volta para o gerador */}
                <Route path="*" element={<Navigate to="/gerador" replace />} />
              </Routes>
            </Suspense>
          </main>

          <Footer theme={theme} />
          <Analytics />
        </div>
      </Router>
    </ModoRGBContext.Provider>
  );
}
