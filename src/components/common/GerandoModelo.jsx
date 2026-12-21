import { Loader2, XCircle } from 'lucide-react';

/**
 * Aviso enquanto a peça é gerada fora da tela principal: a página continua
 * respondendo e o visitante pode cancelar uma geração demorada.
 */
const GerandoModelo = ({ gerando, onCancelar, texto = 'Gerando o modelo 3D…' }) => {
  if (!gerando) return null;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-700">
      <p className="flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" aria-hidden="true" />
        <span>{texto} Você pode continuar usando a página enquanto isso.</span>
      </p>
      <button type="button" onClick={onCancelar} className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-300 hover:bg-slate-100 font-semibold text-slate-700">
        <XCircle className="w-4 h-4" aria-hidden="true" /> Cancelar
      </button>
    </div>
  );
};

export default GerandoModelo;
