import { ELEMENTOS } from '../../data/elementosQuimicos';
import { elemento, lugarNaTabela } from '../../moleculas/elementos';
import { corDosDetalhes } from '../../gerador3d/cores';

/** Tabela periódica para escolher o elemento. Cada quadrado tem a cor do átomo no modelo. */
const TabelaPeriodica = ({ atual, onEscolher }) => (
  <div className="overflow-x-auto pb-1" role="group" aria-label="Tabela periódica: escolha um elemento">
    <div className="grid gap-[3px] min-w-[44rem]" style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))', gridTemplateRows: 'repeat(7, auto) 0.5rem repeat(2, auto)' }}>
      {ELEMENTOS.map(({ numero, simbolo, nome }) => {
        const { linha, coluna } = lugarNaTabela(numero);
        const { cor } = elemento(numero);
        const escolhido = numero === atual;
        return (
          <button
            key={numero} type="button" onClick={() => onEscolher(numero)}
            aria-label={`${simbolo}, ${nome}`} aria-pressed={escolhido} title={nome}
            className={`h-10 rounded text-base font-bold border border-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-900 ${escolhido ? 'ring-4 ring-slate-900 relative z-10' : 'hover:brightness-90'}`}
            style={{ gridRow: linha, gridColumn: coluna, backgroundColor: cor, color: corDosDetalhes(cor) }}
          >
            {simbolo}
          </button>
        );
      })}
    </div>
  </div>
);

export default TabelaPeriodica;
