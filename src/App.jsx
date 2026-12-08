import { Suspense, useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import { getTheme } from './data/theme';
import { ROTAS, REDIRECIONAMENTOS, tituloDaRota } from './data/rotas';
import { useBrailleGerador } from './hooks/useBrailleGerador';
import { useBlocoIonico } from './hooks/useBlocoIonico';
import { usePersistedState } from './hooks/usePersistedState';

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
  const [corPrincipal, setCorPrincipal] = usePersistedState('qam:corPrincipal', '#511576');
  const theme = getTheme(corPrincipal);
  const [autoRotate, setAutoRotate] = useState(false);
  const mainRef = useRef(null);

  const gerador = useBrailleGerador();
  const ionico = useBlocoIonico(corPrincipal);

  const propsDasPaginas = { theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate, gerador, ionico };

  return (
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
  );
}
