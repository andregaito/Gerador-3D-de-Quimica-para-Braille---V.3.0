import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { buscarModelos, modelosPorSecao } from '../../moleculas/busca';
import { MODELOS } from '../../moleculas/listaModelos';

const PASSO = 10; // quantas opções o Page Down pula quando a lista não tem seções

/**
 * Barra única das moléculas prontas. Digitando, busca por nome, outro nome, fórmula ou seção; sem
 * digitar, mostra a lista inteira, por seção. Fechada, traz o nome da molécula que está na tela
 * (`atual` é o id dela, ou null). `children` são os botões da mesma linha, à direita.
 * É o "combobox" do WAI-ARIA: o foco não sai do campo, as setas marcam na lista e o Enter abre.
 */
const BuscaMolecula = ({ atual, onEscolher, theme, children }) => {
  const [texto, setTexto] = useState(null); // null: ninguém está digitando
  const [aberta, setAberta] = useState(false);
  const [marcada, setMarcada] = useState(-1); // posição na lista corrida; -1 é nenhuma
  const tudo = useRef(null); // o rótulo e a linha da barra
  const raiz = useRef(null); // o campo e a lista
  const campo = useRef(null);
  const lista = useRef(null);
  const rolar = useRef(null); // 'abrir' ou 'marcada': o que mostrar depois de redesenhar a lista
  const porToque = useRef(false);
  const id = useId();

  const nome = MODELOS.find(m => m.id === atual)?.nome ?? '';
  const buscando = Boolean(texto?.trim());
  const secoes = !aberta ? [] : buscando ? [{ inicio: 0, modelos: buscarModelos(texto) }] : modelosPorSecao();
  const opcoes = secoes.flatMap(s => s.modelos);

  const fechar = () => { setAberta(false); setTexto(null); };
  const irPara = (i) => { setMarcada(i); rolar.current = 'marcada'; };
  /** Mostra a lista inteira a partir da molécula da tela. Se ela não for da lista, marca a primeira, a última ou nenhuma. */
  const abrir = (senao) => {
    const todas = modelosPorSecao().flatMap(s => s.modelos);
    const i = todas.findIndex(m => m.id === atual);
    setMarcada(i >= 0 ? i : { primeira: 0, ultima: todas.length - 1 }[senao] ?? -1);
    setAberta(true);
    rolar.current = 'abrir';
  };
  const digitar = (novo) => {
    if (novo.trim()) { setAberta(true); irPara(0); } else abrir();
    setTexto(novo);
  };
  const escolher = (m) => {
    fechar();
    onEscolher(m.id);
    if (porToque.current) campo.current.blur(); // recolhe o teclado do celular
  };
  const tecla = (e) => {
    const n = opcoes.length;
    const ir = {
      ArrowDown: () => (marcada + 1) % n,
      ArrowUp: () => (marcada > 0 ? marcada : n) - 1,
      PageDown: () => (buscando ? Math.min(marcada + PASSO, n - 1) : secoes.find(s => s.inicio > marcada)?.inicio ?? n - 1),
      PageUp: () => (buscando ? Math.max(marcada - PASSO, 0) : secoes.filter(s => s.inicio < marcada).pop()?.inicio ?? 0)
    }[e.key];
    if (e.key === 'Escape' && (aberta || texto !== null)) fechar();
    else if (e.key === 'Enter' && opcoes[marcada]) escolher(opcoes[marcada]);
    else if (ir && n) irPara(ir());
    else if (!aberta && e.key === 'ArrowDown') abrir('primeira');
    else if (!aberta && e.key === 'ArrowUp') abrir('ultima');
    else return;
    e.preventDefault();
  };
  const tocarCampo = () => {
    if (texto === null) campo.current.select();
    if (!aberta) abrir();
    if (!porToque.current) return;
    // O teclado do celular cobre a metade de baixo da tela: a barra vai para o alto, logo abaixo do menu preso.
    const menu = document.querySelector('nav');
    const altura = getComputedStyle(menu).position === 'sticky' ? menu.offsetHeight : 0;
    window.scrollBy(0, tudo.current.getBoundingClientRect().top - altura - 8);
  };
  const tocarSeta = () => {
    if (aberta) { fechar(); return; }
    // No celular a lista abre sem o foco no campo: o teclado do aparelho cobriria a lista.
    if (porToque.current) campo.current.blur(); else campo.current.focus();
    abrir();
  };

  // O nome da molécula fica todo selecionado no campo: digitar já começa outra busca.
  useLayoutEffect(() => {
    if (texto === null && document.activeElement === campo.current) campo.current.select();
  }, [texto, nome]);

  useLayoutEffect(() => {
    const pedido = rolar.current;
    rolar.current = null;
    if (!pedido) return;
    const opcao = lista.current.querySelector('[aria-selected="true"]');
    if (pedido === 'marcada') { opcao?.scrollIntoView({ block: 'nearest' }); return; }
    lista.current.scrollTop = opcao ? opcao.offsetTop - lista.current.clientHeight / 3 : 0;
    lista.current.parentElement.scrollIntoView({ block: 'nearest' }); // se faltar espaço embaixo, a página sobe
  });

  // Tocar fora só fecha a lista. No editor 3D, o mesmo toque não pode também colocar um átomo.
  useEffect(() => {
    if (!aberta) return undefined;
    const fora = (e) => {
      if (raiz.current.contains(e.target)) return;
      if (e.type === 'pointerdown') {
        if (!e.target.closest('[data-editor-molecula]')) return;
        e.stopPropagation();
      }
      fechar();
    };
    document.addEventListener('pointerdown', fora, true);
    document.addEventListener('click', fora, true);
    return () => { document.removeEventListener('pointerdown', fora, true); document.removeEventListener('click', fora, true); };
  }, [aberta]);

  const achadas = ['Nenhuma molécula encontrada.', '1 molécula encontrada.'][opcoes.length] ?? `${opcoes.length} moléculas encontradas.`;
  return (
    <div ref={tudo}>
      <label htmlFor="molBusca" className="block text-sm max-md:text-base font-semibold text-slate-700 mb-1">Buscar molécula ou escolher na lista ({MODELOS.length})</label>
      <div className="flex flex-wrap gap-2">
        <div
          ref={raiz} className="relative grow basis-52 sm:max-lg:basis-40"
          onPointerDownCapture={(e) => { porToque.current = e.pointerType !== 'mouse'; }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) fechar(); }}
        >
          <Search className="w-4 h-4 max-md:w-5 max-md:h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" aria-hidden="true" />
          <input
            ref={campo} id="molBusca" type="text" role="combobox" autoComplete="off" autoCapitalize="none" spellCheck="false" enterKeyHint="go"
            aria-expanded={opcoes.length > 0} aria-controls={`${id}-lista`} aria-autocomplete="list" aria-activedescendant={opcoes[marcada] ? `${id}-${marcada}` : undefined}
            aria-describedby={`${id}-teclas`} placeholder="Nome ou fórmula"
            value={texto ?? nome} onChange={(e) => digitar(e.target.value)} onKeyDown={tecla} onClick={tocarCampo}
            className="w-full h-full pl-9 pr-11 max-md:pl-10 max-md:pr-14 py-2 max-md:py-3 text-base text-ellipsis rounded-md border border-slate-400 bg-white text-slate-800 placeholder:text-slate-600"
          />
          <p id={`${id}-teclas`} hidden>Digite um nome, uma fórmula ou uma seção, ou use a seta para baixo para percorrer a lista. Page Down pula para a próxima seção, e Enter abre a molécula.</p>
          <button
            type="button" tabIndex={-1} aria-label="Lista de moléculas prontas" aria-expanded={aberta} aria-controls={`${id}-lista`}
            onMouseDown={(e) => e.preventDefault()} onClick={tocarSeta}
            className="absolute right-px inset-y-px w-10 max-md:w-14 flex items-center justify-center rounded-r-md text-slate-700 hover:bg-slate-100"
          >
            <ChevronDown className={`w-5 h-5 max-md:w-7 max-md:h-7 ${aberta ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <p role="status" className="sr-only">{!aberta ? '' : buscando ? achadas : `${MODELOS.length} moléculas, em ${secoes.length} seções.`}</p>
          <div
            className={`absolute z-30 left-0 top-full mt-1 w-full sm:max-md:w-[calc(100vw-6.25rem)] md:min-w-[26rem] rounded-md border border-slate-400 bg-white shadow-lg ${aberta ? '' : 'hidden'}`}
            onMouseDown={(e) => e.preventDefault()}
          >
            <div
              ref={lista} id={`${id}-lista`} role="listbox" tabIndex={-1} aria-label={buscando ? 'Moléculas encontradas' : 'Moléculas prontas'} hidden={!opcoes.length}
              className="relative max-h-[min(28rem,50vh)] max-md:max-h-[45vh] overflow-y-auto overscroll-contain rounded-md"
            >
              {secoes.map((s, k) => {
                const itens = s.modelos.map((m, j) => {
                  const i = s.inicio + j;
                  return (
                    <div key={m.id} id={`${id}-${i}`} role="option" aria-selected={i === marcada}
                      onClick={() => escolher(m)}
                      // Só o mouse que se mexeu marca: com a lista rolando pelas setas, ele parado não atrapalha.
                      onMouseMove={(e) => { if (i !== marcada && (e.movementX || e.movementY)) setMarcada(i); }}
                      className="px-3 py-2 max-md:py-3 scroll-mt-10 cursor-pointer text-slate-800" style={i === marcada ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : undefined}>
                      <span className="font-semibold">{m.nome}</span> <span className="text-sm">{!m.nome.includes(m.formula) && m.formula}{buscando && ` · ${m.grupos.join(', ')}`}</span>
                    </div>
                  );
                });
                return !s.nome ? itens : (
                  <div key={s.nome} role="group" aria-labelledby={`${id}-secao${k}`}>
                    <div id={`${id}-secao${k}`} role="presentation" className="sticky top-0 px-3 py-1.5 text-sm font-bold bg-slate-200 text-slate-800">{s.nome} ({s.modelos.length})</div>
                    {itens}
                  </div>
                );
              })}
            </div>
            {aberta && !opcoes.length && <p className="px-3 py-2 text-sm max-md:text-base text-slate-700">Nenhuma molécula pronta com esse nome. Você pode montá-la no editor abaixo.</p>}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};

export default BuscaMolecula;
