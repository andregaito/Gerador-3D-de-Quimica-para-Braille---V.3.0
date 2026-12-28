import { useId, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { buscarModelos } from '../../moleculas/busca';

/** Campo de busca das moléculas prontas, por nome, outro nome ou fórmula. As setas escolhem e o Enter abre. */
const BuscaMolecula = ({ onEscolher, theme }) => {
  const [texto, setTexto] = useState('');
  const [aberta, setAberta] = useState(false);
  const [atual, setAtual] = useState(0);
  const lista = useRef(null);
  const id = useId();
  const achados = buscarModelos(texto);
  const mostrar = aberta && texto.trim() !== '';

  const escolher = (m) => { setTexto(''); setAberta(false); onEscolher(m.id); };
  const irPara = (i) => {
    setAberta(true); setAtual(i);
    lista.current?.children[i]?.scrollIntoView({ block: 'nearest' });
  };
  const tecla = (e) => {
    if (e.key === 'Escape') { if (mostrar) { e.preventDefault(); setAberta(false); } return; }
    if (!achados.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); irPara(mostrar ? (atual + 1) % achados.length : 0); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); irPara(mostrar ? (atual - 1 + achados.length) % achados.length : achados.length - 1); }
    else if (e.key === 'Enter' && mostrar) { e.preventDefault(); escolher(achados[atual]); }
  };

  return (
    <div className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setAberta(false); }}>
      <label htmlFor="molBusca" className="block text-sm max-md:text-base font-semibold text-slate-700 mb-1">Buscar molécula</label>
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" aria-hidden="true" />
        <input
          id="molBusca" type="text" role="combobox" autoComplete="off" autoCapitalize="none" spellCheck="false" enterKeyHint="go"
          aria-expanded={mostrar} aria-controls={`${id}-lista`} aria-autocomplete="list" aria-activedescendant={mostrar && achados.length ? `${id}-${atual}` : undefined}
          placeholder="Nome ou fórmula: glicerol, H3PO4…"
          value={texto} onChange={(e) => { setTexto(e.target.value); setAberta(true); setAtual(0); }} onFocus={() => setAberta(true)} onKeyDown={tecla}
          className="w-full pl-9 pr-3 py-2 max-md:py-3 text-base rounded-md border border-slate-400 bg-white text-slate-800 placeholder:text-slate-600"
        />
      </div>
      <p role="status" className="sr-only">{mostrar ? (achados.length ? `${achados.length} ${achados.length === 1 ? 'molécula encontrada' : 'moléculas encontradas'}.` : 'Nenhuma molécula encontrada.') : ''}</p>
      <div className={`absolute z-30 left-0 right-0 mt-1 rounded-md border border-slate-400 bg-white shadow-lg ${mostrar ? '' : 'hidden'}`}>
        <ul ref={lista} id={`${id}-lista`} role="listbox" aria-label="Moléculas encontradas" className="max-h-72 overflow-y-auto">
          {mostrar && achados.map((m, i) => (
            <li key={m.id} id={`${id}-${i}`} role="option" aria-selected={i === atual}
              onMouseDown={(e) => e.preventDefault()} onClick={() => escolher(m)} onMouseEnter={() => setAtual(i)}
              className="px-3 py-2 max-md:py-3 cursor-pointer text-slate-800" style={i === atual ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : undefined}>
              <span className="font-semibold">{m.nome}</span> <span className="text-sm">{m.formula} · {m.grupo}</span>
            </li>
          ))}
        </ul>
        {mostrar && !achados.length && <p className="px-3 py-2 text-sm max-md:text-base text-slate-700">Nenhuma molécula pronta com esse nome. Você pode montá-la no editor abaixo.</p>}
      </div>
    </div>
  );
};

export default BuscaMolecula;
