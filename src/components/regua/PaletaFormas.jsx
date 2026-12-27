import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { FORMAS_REGUA, svgDaForma, svgParaDataUrl } from '../../reguaFormas';

const CATEGORIAS = ['Régua base', 'Geometria', 'Estruturas', 'Vidraria', 'Minhas imagens'];

/**
 * Barra deslizante com as formas pré-carregadas e as imagens enviadas.
 * Cada item pode ser arrastado para o quadro (mouse) ou clicado/tocado
 * (adiciona no centro da área útil, bom para celular e teclado).
 */
const PaletaFormas = ({ traco, imagens, onAdicionar, onRemoverImagem, onEnviar, enviando, erroEnvio, cor, corSobre = '#ffffff' }) => {
  const [categoria, setCategoria] = useState('Régua base');
  const [inverter, setInverter] = useState(false);

  const itens = categoria === 'Minhas imagens'
    ? imagens.map(img => ({ chave: img.id, item: { tipo: 'imagem', id: img.id }, nome: img.nome, src: img.src, removivel: true }))
    : FORMAS_REGUA.filter(fm => fm.categoria === categoria).map(fm => {
      const [w, h] = fm.tamanho(traco);
      return { chave: fm.id, item: { tipo: 'forma', id: fm.id }, nome: fm.nome, src: svgParaDataUrl(svgDaForma(fm.id, w, h, traco, '#0f172a')) };
    });

  const aoEscolherArquivo = (e) => {
    const arquivo = e.target.files && e.target.files[0];
    e.target.value = '';
    if (arquivo) onEnviar(arquivo, inverter).then(ok => { if (ok) setCategoria('Minhas imagens'); });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categorias de formas">
        {CATEGORIAS.map(c => (
          <button
            key={c} type="button" role="tab" aria-selected={categoria === c}
            onClick={() => setCategoria(c)}
            className={`px-3 py-1.5 text-xs font-bold rounded-full border transition-colors ${categoria === c ? '' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}
            style={categoria === c ? { backgroundColor: cor, borderColor: cor, color: corSobre } : {}}
          >
            {c}{c === 'Minhas imagens' && imagens.length ? ` (${imagens.length})` : ''}
          </button>
        ))}
      </div>

      {/* No máximo 9 formas por linha; o resto aparece rolando a barra para o lado. */}
      <div className="grid grid-flow-col auto-cols-[max(4rem,calc((100%-4rem)/9))] gap-2 overflow-x-auto pb-2 snap-x w-full" role="list" aria-label={`Formas: ${categoria}`}>
        {itens.map(({ chave, item, nome, src, removivel }) => (
          <div key={chave} role="listitem" className="relative snap-start min-w-0">
            <button
              type="button"
              draggable
              onDragStart={(e) => { e.dataTransfer.setData('application/x-regua', JSON.stringify(item)); e.dataTransfer.effectAllowed = 'copy'; }}
              onClick={() => onAdicionar(item)}
              title={`${nome}: arraste para o quadro ou clique para adicionar`}
              aria-label={`Adicionar ${nome} ao quadro`}
              className="w-full aspect-square flex flex-col items-center justify-between p-1.5 bg-white border border-slate-300 rounded-lg hover:border-slate-500 hover:shadow-sm cursor-grab active:cursor-grabbing"
            >
              <img src={src} alt="" className="w-3/5 min-h-0 flex-1 object-contain desenho-escuro pointer-events-none" draggable={false} />
              <span className="text-[0.625rem] leading-tight font-semibold text-slate-700 text-center line-clamp-2">{nome}</span>
            </button>
            {removivel && (
              <button type="button" onClick={() => onRemoverImagem(item.id)} aria-label={`Remover a imagem ${nome}`} className="absolute -top-1.5 -right-1.5 p-0.5 rounded-full bg-white border border-slate-300 text-slate-600 hover:text-red-700">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
        {categoria === 'Minhas imagens' && !imagens.length && (
          <p className="col-span-9 text-xs text-slate-600 py-6">Nenhuma imagem enviada ainda. Use o botão abaixo para enviar a silhueta que quer recortar.</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 p-3 rounded-lg border border-dashed border-slate-300 bg-white">
        <label className={`flex items-center gap-2 px-3 py-2 text-sm font-bold rounded-md cursor-pointer ${enviando ? 'opacity-60' : 'hover:opacity-90'}`} style={{ backgroundColor: cor, color: corSobre }}>
          <Upload className="w-4 h-4" />
          {enviando ? 'Processando…' : 'Enviar imagem (PNG, JPG ou SVG)'}
          <input type="file" accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml" className="sr-only" onChange={aoEscolherArquivo} disabled={enviando} />
        </label>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input type="checkbox" checked={inverter} onChange={(e) => setInverter(e.target.checked)} className="w-4 h-4" />
          Inverter cores (desenho claro em fundo escuro)
        </label>
        <p className="w-full text-xs text-slate-600">As partes <strong>escuras</strong> da imagem (ou as opacas, num PNG com fundo transparente) viram o recorte; o fundo branco ou transparente continua sendo régua.</p>
        {erroEnvio && <p role="alert" className="w-full text-xs font-semibold text-red-800">{erroEnvio}</p>}
      </div>
    </div>
  );
};

export default PaletaFormas;
