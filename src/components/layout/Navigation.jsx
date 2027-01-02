import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { montarMenu } from '../../data/rotas';

const MENU = montarMenu();

const classeItem = 'whitespace-nowrap px-3 sm:px-5 py-3 sm:py-4 text-[0.8125rem] sm:text-[0.875rem] font-semibold transition-all duration-300 border-b-4 h-full flex items-center gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white';

// Submenu acessível: abre por clique/toque, teclado (Enter/Espaço) e mouse;
// fecha com Esc, ao clicar fora ou ao tirar o foco do grupo.
function GrupoMenu({ item, activeTabId, theme }) {
  const [aberto, setAberto] = useState(false);
  const grupoRef = useRef(null);
  const botaoRef = useRef(null);
  const listaRef = useRef(null);
  const [aDireita, setADireita] = useState(false);
  const idSubmenu = `submenu-${item.id}`;
  const isActive = item.subItems.some(sub => sub.id === activeTabId);

  useEffect(() => {
    if (!aberto) return undefined;
    const fecharAoClicarFora = (e) => { if (grupoRef.current && !grupoRef.current.contains(e.target)) setAberto(false); };
    document.addEventListener('pointerdown', fecharAoClicarFora);
    return () => document.removeEventListener('pointerdown', fecharAoClicarFora);
  }, [aberto]);

  // Perto da borda direita (celular), a lista abre alinhada à direita do botão para não sair da tela.
  useLayoutEffect(() => {
    if (!aberto) return;
    const esquerda = grupoRef.current.getBoundingClientRect().left;
    setADireita(esquerda + listaRef.current.offsetWidth > document.documentElement.clientWidth);
  }, [aberto]);

  const aoTeclar = (e) => {
    if (e.key === 'Escape' && aberto) { setAberto(false); botaoRef.current?.focus(); }
  };

  const aoPerderFoco = (e) => {
    if (grupoRef.current && !grupoRef.current.contains(e.relatedTarget)) setAberto(false);
  };

  return (
    <li ref={grupoRef} className="relative" onPointerEnter={(e) => { if (e.pointerType === 'mouse') setAberto(true); }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setAberto(false); }} onKeyDown={aoTeclar} onBlur={aoPerderFoco}>
      <button
        ref={botaoRef}
        type="button"
        aria-expanded={aberto}
        aria-controls={idSubmenu}
        onClick={() => setAberto(v => !v)}
        className={classeItem}
        style={{ backgroundColor: isActive ? theme.abaAtiva : 'transparent', color: isActive ? theme.textoAba : theme.textoAbaNormal, borderColor: isActive ? theme.textoAba : 'transparent' }}
      >
        {item.label} <span aria-hidden="true">▾</span>
      </button>

      <ul
        ref={listaRef}
        id={idSubmenu}
        className={`absolute ${aDireita ? 'right-0' : 'left-0'} top-full w-64 max-w-[85vw] shadow-xl z-50 flex-col rounded-b-lg overflow-hidden border ${aberto ? 'flex' : 'hidden'}`}
        style={{ backgroundColor: theme.abaAtiva, borderColor: theme.corTexto }}
      >
        {item.subItems.map((subTab) => {
          const atual = activeTabId === subTab.id;
          return (
            <li key={subTab.id}>
              <Link
                to={`/${subTab.id}`}
                aria-current={atual ? 'page' : undefined}
                onClick={() => setAberto(false)}
                className="text-left px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/20 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
                style={{ color: theme.textoAba, backgroundColor: atual ? 'rgba(255,255,255,0.15)' : 'transparent', textDecoration: atual ? 'underline' : 'none' }}
              >
                {subTab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

export default function Navigation({ theme }) {
  // Compara a URL atual (sem a barra inicial) com os ids do menu
  const location = useLocation();
  const activeTabId = location.pathname.substring(1);

  return (
    <nav aria-label="Navegação principal" className="shadow-md sticky top-0 z-40 transition-colors duration-500" style={{ backgroundColor: theme.abaNormal }}>
      <ul className="max-w-5xl mx-auto flex flex-wrap justify-start w-full px-2 sm:px-0 relative">
        {MENU.map((item) => {
          if (item.subItems) {
            return <GrupoMenu key={item.id} item={item} activeTabId={activeTabId} theme={theme} />;
          }

          const isActive = activeTabId === item.id;
          return (
            <li key={item.id}>
              <Link
                to={`/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={classeItem}
                style={{ backgroundColor: isActive ? theme.abaAtiva : 'transparent', color: isActive ? theme.textoAba : theme.textoAbaNormal, borderColor: isActive ? theme.textoAba : 'transparent' }}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
