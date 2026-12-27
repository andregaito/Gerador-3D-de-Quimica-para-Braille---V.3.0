import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { ELEMENTOS } from '../../data/elementosQuimicos';

const semAcento = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Lista suspensa com os 118 elementos, no estilo do seletor de fontes de um
 * editor de texto: clica, a lista desce, rola e escolhe. Dá para filtrar
 * digitando o nome, o símbolo ou o número atômico, e usar só o teclado
 * (setas, Home/End, Enter e Esc). Segue o padrão "combobox" do WAI-ARIA.
 */
const SeletorElemento = ({ valor, onSelecionar, modificado, cor, corSobre = '#ffffff' }) => {
  const id = useId();
  const idLista = `${id}-lista`;
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState('');
  const [ativo, setAtivo] = useState(0);
  const caixaRef = useRef(null);
  const buscaRef = useRef(null);
  const listaRef = useRef(null);

  const atual = ELEMENTOS.find(e => e.numero === valor);

  const filtrados = useMemo(() => {
    const q = semAcento(busca.trim());
    if (!q) return ELEMENTOS;
    return ELEMENTOS.filter(e => String(e.numero) === q
      || semAcento(e.simbolo) === q
      || semAcento(e.nome).includes(q)
      || (q.length > 1 && semAcento(e.simbolo).startsWith(q)));
  }, [busca]);

  // Fecha ao clicar fora.
  useEffect(() => {
    if (!aberto) return undefined;
    const fora = (ev) => { if (caixaRef.current && !caixaRef.current.contains(ev.target)) setAberto(false); };
    document.addEventListener('mousedown', fora);
    return () => document.removeEventListener('mousedown', fora);
  }, [aberto]);

  // Mantém o item ativo visível ao navegar com as setas.
  useEffect(() => {
    if (!aberto || !listaRef.current) return;
    const item = listaRef.current.querySelector(`[data-indice="${ativo}"]`);
    item?.scrollIntoView({ block: 'nearest' });
  }, [ativo, aberto]);

  const abrir = () => {
    setBusca('');
    const i = ELEMENTOS.findIndex(e => e.numero === valor);
    setAtivo(Math.max(i, 0));
    setAberto(true);
    setTimeout(() => buscaRef.current?.focus(), 0);
  };

  const escolher = (e) => {
    onSelecionar(e.numero);
    setAberto(false);
    caixaRef.current?.querySelector('button')?.focus();
  };

  const aoTeclar = (ev) => {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); setAtivo(i => Math.min(i + 1, filtrados.length - 1)); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); setAtivo(i => Math.max(i - 1, 0)); }
    else if (ev.key === 'Home') { ev.preventDefault(); setAtivo(0); }
    else if (ev.key === 'End') { ev.preventDefault(); setAtivo(filtrados.length - 1); }
    else if (ev.key === 'PageDown') { ev.preventDefault(); setAtivo(i => Math.min(i + 8, filtrados.length - 1)); }
    else if (ev.key === 'PageUp') { ev.preventDefault(); setAtivo(i => Math.max(i - 8, 0)); }
    else if (ev.key === 'Enter') { ev.preventDefault(); if (filtrados[ativo]) escolher(filtrados[ativo]); }
    else if (ev.key === 'Escape') { ev.preventDefault(); setAberto(false); caixaRef.current?.querySelector('button')?.focus(); }
  };

  return (
    <div ref={caixaRef} className="relative">
      <button
        type="button"
        onClick={() => (aberto ? setAberto(false) : abrir())}
        aria-haspopup="listbox"
        aria-expanded={aberto}
        aria-label={`Elemento pré-definido: ${atual ? `${atual.nome}, número atômico ${atual.numero}` : 'nenhum, giroscópio personalizado'}${modificado ? ', com alterações' : ''}. Abrir a lista de elementos`}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-white border-2 rounded-lg text-left shadow-sm hover:bg-slate-50 transition-colors"
        style={{ borderColor: cor }}
      >
        {atual ? (
          <span className="flex items-center gap-3 min-w-0">
            <span className="w-11 h-11 flex-shrink-0 rounded-md flex flex-col items-center justify-center font-bold leading-none" style={{ backgroundColor: cor, color: corSobre }}>
              <span className="text-[0.625rem]">{atual.numero}</span>
              <span className="text-lg">{atual.simbolo}</span>
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-slate-800 truncate">{atual.nome}{modificado && <span className="ml-2 text-xs font-semibold text-amber-700">(modificado)</span>}</span>
              <span className="block text-xs text-slate-600 font-mono">{atual.massa} · {atual.camadas.join('-')}</span>
            </span>
          </span>
        ) : (
          <span className="font-semibold text-slate-700">Personalizado (elemento fictício)</span>
        )}
        <ChevronDown className={`w-5 h-5 text-slate-600 flex-shrink-0 transition-transform ${aberto ? 'rotate-180' : ''}`} />
      </button>

      {aberto && (
        <div className="absolute z-30 mt-1 w-full bg-white border border-slate-300 rounded-lg shadow-xl overflow-hidden animate-fadeIn">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-200 bg-slate-50">
            <Search className="w-4 h-4 text-slate-600" aria-hidden="true" />
            <input
              ref={buscaRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={idLista}
              aria-autocomplete="list"
              aria-activedescendant={filtrados[ativo] ? `${id}-op-${filtrados[ativo].numero}` : undefined}
              aria-label="Buscar elemento por nome, símbolo ou número atômico"
              placeholder="Buscar: ferro, Fe ou 26"
              value={busca}
              onChange={(ev) => { setBusca(ev.target.value); setAtivo(0); }}
              onKeyDown={aoTeclar}
              className="w-full bg-transparent outline-none text-sm text-slate-800"
            />
          </div>
          <ul ref={listaRef} id={idLista} role="listbox" aria-label="Elementos da tabela periódica" className="max-h-72 overflow-y-auto py-1">
            {filtrados.length === 0 && <li className="px-4 py-3 text-sm text-slate-600">Nenhum elemento encontrado.</li>}
            {filtrados.map((e, i) => (
              <li
                key={e.numero}
                id={`${id}-op-${e.numero}`}
                data-indice={i}
                role="option"
                aria-selected={e.numero === valor}
                onMouseDown={(ev) => ev.preventDefault()}
                onClick={() => escolher(e)}
                onMouseEnter={() => setAtivo(i)}
                className={`flex items-center gap-3 px-3 py-1.5 cursor-pointer text-sm ${i === ativo ? 'bg-slate-100' : ''} ${e.numero === valor ? 'font-bold' : ''}`}
              >
                <span className="w-8 text-right font-mono text-slate-600">{e.numero}</span>
                <span className="w-8 font-bold" style={{ color: cor }}>{e.simbolo}</span>
                <span className="flex-1 text-slate-800 truncate">{e.nome}</span>
                <span className="hidden sm:inline font-mono text-xs text-slate-600">{e.camadas.join('-')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SeletorElemento;
