import { AlertTriangle } from 'lucide-react';
import { cargaDaFormula } from '../../utils/formulaQuimica';
import { normalizarFormulaIonica } from '../../blocoIonicoLayout';

const comSinal = (carga) => `${carga > 0 ? '+' : '-'}${Math.abs(carga)}`;
const nomeDoIon = (carga) => `${carga > 0 ? 'Cátion' : 'Ânion'} ${comSinal(carga)}`;

/**
 * Aviso laranja dos Blocos Iônicos: a carga escrita na fórmula (H⁺) não é a do
 * tipo de íon selecionado (Cátion +2). Só avisa; não impede de gerar a peça.
 * A região "status" fica sempre na página para o leitor de tela anunciar.
 */
const AvisoCargaDiferente = ({ formula, tipo, valencia, onCorrigir }) => {
  const digitada = cargaDaFormula(formula);
  const selecionada = tipo === 'cation' ? valencia : -valencia;
  const diferente = digitada !== null && digitada !== selecionada;
  const temBloco = diferente && Math.abs(digitada) <= 4; // os blocos vão de 1 a 4 cargas

  return (
    <div id="aviso-carga-ion" role="status" className={diferente ? 'md:col-span-2' : 'sr-only'}>
      {diferente && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border-2 border-orange-400 bg-orange-50 px-3 py-2 text-sm text-orange-950">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 text-orange-600" aria-hidden="true" />
          <p className="flex-1 min-w-[12rem]">
            <strong>Carga diferente:</strong> {normalizarFormulaIonica(formula)} tem carga {comSinal(digitada)}, mas está selecionado <strong>{nomeDoIon(selecionada)}</strong>.
            {!temBloco && ' Os blocos vão até 4 cargas.'}
          </p>
          {temBloco && (
            <button
              type="button" onClick={() => onCorrigir(digitada > 0 ? 'cation' : 'anion', Math.abs(digitada))}
              className="px-3 py-1 rounded border border-orange-400 bg-white font-bold text-orange-950 hover:bg-orange-100 transition-colors"
            >
              Usar {nomeDoIon(digitada)}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default AvisoCargaDiferente;
