import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { CAMPOS, TRATADO, contextoDe } from '../../moleculas/contextos';

/** Contexto histórico do composto aberto, para as moléculas da seção "Armas Químicas".
 * Só aparece quando o modelo tem texto em src/moleculas/contextos.js. */
const ContextoHistorico = ({ id, nome, theme }) => {
  const [aberto, setAberto] = useState(false);
  const contexto = contextoDe(id);
  if (!contexto) return null;

  return (
    <section className="rounded-lg border-2 bg-white" style={{ borderColor: theme.bordaGeral }} data-contexto-historico>
      <button
        type="button" aria-expanded={aberto} onClick={() => setAberto(a => !a)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <span className="flex items-center gap-2 font-bold" style={{ color: theme.corTexto }}>
          <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
          Contexto histórico: {nome}
        </span>
        {aberto
          ? <ChevronUp className="w-5 h-5 shrink-0 text-slate-700" aria-hidden="true" />
          : <ChevronDown className="w-5 h-5 shrink-0 text-slate-700" aria-hidden="true" />}
      </button>
      {aberto && (
        <div className="px-4 pb-4 space-y-3">
          {CAMPOS.filter(([campo]) => contexto[campo]).map(([campo, titulo]) => (
            <div key={campo}>
              <h4 className="text-sm font-bold uppercase tracking-wide text-slate-700">{titulo}</h4>
              <p className="text-sm sm:text-base text-slate-800">{contexto[campo]}</p>
            </div>
          ))}
          <p className="text-sm text-slate-800 border-t border-slate-300 pt-3">{TRATADO}</p>
        </div>
      )}
    </section>
  );
};

export default ContextoHistorico;
