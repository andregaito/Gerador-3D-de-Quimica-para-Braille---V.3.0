import { Download, Palette, RefreshCw } from 'lucide-react';

/**
 * Botão de download do STL. Se o visitante mudou o texto ou as medidas
 * depois de gerar, o botão vira "Gerar de novo": assim nunca se baixa uma
 * peça diferente da que aparece no visualizador (issue #3).
 * Com `onBaixarColorido`, oferece as duas versões: monocor (STL) e colorida (3MF).
 */
const BotaoBaixarSTL = ({ theme, desatualizado, onBaixar, onBaixarColorido, onGerarDeNovo, gerando = false }) => {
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
  if (onBaixarColorido) {
    const classe = 'px-4 py-2 font-medium rounded-md shadow-sm transition-colors flex items-center justify-center space-x-2 hover:opacity-90';
    return (
      <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto flex-shrink-0">
        <button type="button" onClick={onBaixar} className={classe} style={{ backgroundColor: theme.btnBaixar, color: theme.textoBtnBaixar, border: `2px solid ${theme.borderBtnBaixar}` }}>
          <Download className="w-4 h-4" aria-hidden="true" /><span>Baixar Monocor STL</span>
        </button>
        <button type="button" onClick={onBaixarColorido} className={classe} style={{ backgroundColor: theme.btnVisualizar, color: theme.textoBtnVis, border: `2px solid ${theme.borderBtnVis}` }}>
          <Palette className="w-4 h-4" aria-hidden="true" /><span>Baixar Colorido 3MF</span>
        </button>
      </div>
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
