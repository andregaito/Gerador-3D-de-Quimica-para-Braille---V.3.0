import { Download, RefreshCw } from 'lucide-react';

/**
 * Botão de download do STL. Se o visitante mudou o texto ou as medidas
 * depois de gerar, o botão vira "Gerar de novo": assim nunca se baixa uma
 * peça diferente da que aparece no visualizador (issue #3).
 */
const BotaoBaixarSTL = ({ theme, desatualizado, onBaixar, onGerarDeNovo, gerando = false }) => {
  if (desatualizado) {
    return (
      <button
        type="button" onClick={onGerarDeNovo} disabled={gerando}
        className="px-4 py-2 font-medium rounded-md shadow-sm transition-colors flex items-center space-x-2 bg-amber-100 text-amber-900 border-2 border-amber-400 hover:bg-amber-200 disabled:opacity-60"
      >
        <RefreshCw className={`w-4 h-4 ${gerando ? 'animate-spin' : ''}`} aria-hidden="true" />
        <span>Você mudou a peça: gerar de novo</span>
      </button>
    );
  }
  return (
    <button
      type="button" onClick={onBaixar}
      className="px-4 py-2 font-medium rounded-md shadow-sm transition-colors flex items-center space-x-2 hover:opacity-90"
      style={{ backgroundColor: theme.btnBaixar, color: theme.textoBtnBaixar, border: `2px solid ${theme.borderBtnBaixar}` }}
    >
      <Download className="w-4 h-4" aria-hidden="true" /><span className="hidden sm:inline">Baixar Arquivo STL</span><span className="sm:hidden">Baixar STL</span>
    </button>
  );
};

export default BotaoBaixarSTL;
