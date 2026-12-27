import { useRef, useState } from 'react';
import { marcacoesEscala, foraDaArea, ALTURA_FAIXA } from '../../reguaLayout';
import { srcDoElemento } from '../../utils/silhueta';
import { COR_X, COR_Y, mmTexto } from './coresRegua';
import { someNoVisualizador } from '../../data/theme';
import { corDosDetalhes } from '../../gerador3d/cores';

const COR_FURO = '#0f172a';

const arred = (n) => Math.round(n * 10) / 10;

/** Escala desenhada no quadro (só visual; o 3D usa as mesmas medidas). */
function EscalaQuadro({ L, larguraMarca, cor, positivo, moldura }) {
  const esc = marcacoesEscala(L, larguraMarca);
  return (
    <g fill={cor}>
      {/* Relevo positivo: a faixa é rebaixada (mais escura) e as marcações ficam em alto */}
      {positivo && <rect x={moldura} y={moldura} width={L - 2 * moldura} height={ALTURA_FAIXA - moldura} fill="#000000" fillOpacity={0.28} />}
      {esc.tracos.map(t => <rect key={t.x} x={t.x - t.largura / 2} y={0} width={t.largura} height={t.comprimento} />)}
      {!positivo && <rect x={esc.linha.x0 - esc.linha.largura / 2} y={esc.linha.y - esc.linha.largura / 2} width={esc.linha.x1 - esc.linha.x0 + esc.linha.largura} height={esc.linha.largura} />}
      {esc.numeros.map(n => (
        <text key={n.x} x={n.x} y={n.yTopo + n.altura} fontSize={n.altura * 1.36} fontWeight="bold" textAnchor="middle" fontFamily="Arial, sans-serif">{n.valor}</text>
      ))}
    </g>
  );
}

/**
 * Quadro 2D da régua: o usuário arrasta formas da barra (ou imagens enviadas)
 * para dentro, move, seleciona e redimensiona. Ao selecionar, a forma ganha
 * um contorno pontilhado e as medidas X (vermelho) e Y (verde).
 * Funciona com mouse, toque e teclado (setas movem; Delete apaga).
 */
const QuadroRegua = ({
  medidas, elementos, selecionadoId, traco, corPlaca,
  onSelecionar, onAtualizar, onRemover, onSoltar
}) => {
  const svgRef = useRef(null);
  const arrasto = useRef(null);
  const [soltando, setSoltando] = useState(false);
  const { L, W, raio, area } = medidas;

  const fonte = Math.min(6, Math.max(2.2, L * 0.03));
  const pad = fonte * 3;

  const pontoMM = (clientX, clientY) => {
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = clientX; pt.y = clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  };

  const iniciar = (e, el, modo) => {
    e.stopPropagation();
    e.preventDefault();
    onSelecionar(el.id);
    e.currentTarget.closest('g[data-elemento]')?.focus({ preventScroll: true });
    arrasto.current = { id: el.id, modo, inicio: pontoMM(e.clientX, e.clientY), orig: { ...el } };
    svgRef.current.setPointerCapture(e.pointerId);
  };

  const mover = (e) => {
    const a = arrasto.current;
    if (!a) return;
    const p = pontoMM(e.clientX, e.clientY);
    const { orig } = a;
    if (a.modo === 'mover') {
      onAtualizar(a.id, { x: arred(orig.x + p.x - a.inicio.x), y: arred(orig.y + p.y - a.inicio.y) });
      return;
    }
    // Redimensionar pelo canto: a forma cresce em volta do centro.
    const ang = (-(orig.rot || 0) * Math.PI) / 180;
    const dx = p.x - orig.x; const dy = p.y - orig.y;
    const u = Math.abs(dx * Math.cos(ang) - dy * Math.sin(ang));
    const v = Math.abs(dx * Math.sin(ang) + dy * Math.cos(ang));
    if (orig.proporcional) {
      const s = Math.max(Math.hypot(u, v) / Math.hypot(orig.w / 2, orig.h / 2), 0.05);
      onAtualizar(a.id, { w: arred(Math.max(orig.w * s, 1)), h: arred(Math.max(orig.h * s, 1)) });
    } else {
      onAtualizar(a.id, { w: arred(Math.max(2 * u, 1)), h: arred(Math.max(2 * v, 1)) });
    }
  };

  const terminar = () => { arrasto.current = null; };

  const aoTeclar = (e, el) => {
    const passo = e.shiftKey ? 5 : 0.5;
    const mapa = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, -passo], ArrowDown: [0, passo] };
    if (mapa[e.key]) {
      e.preventDefault();
      onAtualizar(el.id, { x: arred(el.x + mapa[e.key][0]), y: arred(el.y + mapa[e.key][1]) });
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault(); onRemover(el.id);
    } else if (e.key === 'Escape') {
      onSelecionar(null);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); onSelecionar(el.id);
    }
  };

  const aoSoltar = (e) => {
    e.preventDefault();
    setSoltando(false);
    const dados = e.dataTransfer.getData('application/x-regua');
    if (!dados) return;
    try {
      const item = JSON.parse(dados);
      const p = pontoMM(e.clientX, e.clientY);
      onSoltar(item, arred(p.x), arred(p.y));
    } catch { /* arrasto de outra coisa */ }
  };

  // Branca, ou escura quando a régua é clara (branca, bege...), como na peça 3D.
  const corEscala = corDosDetalhes(corPlaca);
  // Numa régua preta, os recortes escuros não apareceriam.
  const corFuro = someNoVisualizador(corPlaca) ? '#cbd5e1' : COR_FURO;

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`${-pad} ${-pad} ${L + 2 * pad} ${W + 2 * pad}`}
        className={`w-full h-auto rounded-lg border-2 touch-none select-none ${soltando ? 'border-dashed border-slate-500 bg-[#f1f5f9]' : 'border-slate-200 bg-[#f8fafc]'}`}
        style={{ maxHeight: '70vh' }}
        role="group"
        aria-label={`Quadro 2D da régua, ${String(L / 10).replace('.', ',')} por ${String(W / 10).replace('.', ',')} centímetros, com ${elementos.length} recorte${elementos.length === 1 ? '' : 's'}. Use Tab para escolher um recorte e as setas para movê-lo.`}
        onPointerMove={mover}
        onPointerUp={terminar}
        onPointerCancel={terminar}
        onPointerDown={() => onSelecionar(null)}
        onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; setSoltando(true); }}
        onDragLeave={() => setSoltando(false)}
        onDrop={aoSoltar}
      >
        {/* Régua */}
        <rect x={0} y={0} width={L} height={W} rx={raio} fill={corPlaca} fillOpacity={0.9} stroke="#334155" strokeWidth={0.25} />
        <clipPath id="reguaContorno"><rect x={0} y={0} width={L} height={W} rx={raio} /></clipPath>
        <g clipPath="url(#reguaContorno)">
        {medidas.escalaSuperior && <EscalaQuadro L={L} larguraMarca={medidas.larguraMarca} cor={corEscala} positivo={medidas.relevoEscala === 'positivo'} moldura={medidas.moldura} />}
        {medidas.escalaInferior && (
          <g transform={`rotate(180 ${L / 2} ${W / 2})`}><EscalaQuadro L={L} larguraMarca={medidas.larguraMarca} cor={corEscala} positivo={medidas.relevoEscala === 'positivo'} moldura={medidas.moldura} /></g>
        )}
        </g>
        {/* Área útil */}
        <rect x={area.x} y={area.y} width={area.largura} height={Math.max(area.altura, 0)} fill="none" stroke={corEscala} strokeOpacity={0.7} strokeWidth={0.2} strokeDasharray="1 1" pointerEvents="none" />

        {/* Recortes */}
        {elementos.map(el => {
          const sel = el.id === selecionadoId;
          const fora = foraDaArea(el, area);
          return (
            <g
              key={el.id}
              data-elemento={el.id}
              transform={`translate(${el.x} ${el.y}) rotate(${el.rot || 0})`}
              tabIndex={0}
              role="button"
              aria-pressed={sel}
              aria-label={`${el.nome}, ${mmTexto(el.w)} por ${mmTexto(el.h)}, centro em X ${mmTexto(el.x)} e Y ${mmTexto(el.y)}${fora ? ', passa da área útil' : ''}`}
              onPointerDown={(e) => iniciar(e, el, 'mover')}
              onKeyDown={(e) => aoTeclar(e, el)}
              onFocus={() => onSelecionar(el.id)}
              className="cursor-move outline-none"
            >
              <image href={srcDoElemento(el, traco, corFuro)} x={-el.w / 2} y={-el.h / 2} width={el.w} height={el.h} preserveAspectRatio="none" />
              {/* Área de toque: a caixa inteira pega o clique, não só o traço fino */}
              <rect x={-el.w / 2} y={-el.h / 2} width={el.w} height={el.h} fill="transparent" />
              {fora && !sel && <rect x={-el.w / 2} y={-el.h / 2} width={el.w} height={el.h} fill="none" stroke="#f59e0b" strokeWidth={0.35} strokeDasharray="0.8 0.6" pointerEvents="none" />}
              {sel && (
                <g pointerEvents="none">
                  <rect x={-el.w / 2} y={-el.h / 2} width={el.w} height={el.h} fill="none" stroke="#0f172a" strokeWidth={0.3} strokeDasharray="1 0.7" />
                  {/* Medida X (vermelho) em cima */}
                  <line x1={-el.w / 2} y1={-el.h / 2 - fonte * 0.6} x2={el.w / 2} y2={-el.h / 2 - fonte * 0.6} stroke={COR_X} strokeWidth={0.3} />
                  <text x={0} y={-el.h / 2 - fonte * 0.9} fontSize={fonte} fontWeight="bold" fill={COR_X} textAnchor="middle" fontFamily="Arial, sans-serif" stroke="#ffffff" strokeWidth={fonte * 0.18} paintOrder="stroke">X {mmTexto(el.w)}</text>
                  {/* Medida Y (verde) à direita */}
                  <line x1={el.w / 2 + fonte * 0.6} y1={-el.h / 2} x2={el.w / 2 + fonte * 0.6} y2={el.h / 2} stroke={COR_Y} strokeWidth={0.3} />
                  <text transform={`translate(${el.w / 2 + fonte * 0.9} 0) rotate(90)`} fontSize={fonte} fontWeight="bold" fill={COR_Y} textAnchor="middle" fontFamily="Arial, sans-serif" stroke="#ffffff" strokeWidth={fonte * 0.18} paintOrder="stroke" dy={-fonte * 0.15}>Y {mmTexto(el.h)}</text>
                </g>
              )}
              {sel && (
                <circle
                  cx={el.w / 2} cy={el.h / 2} r={Math.max(fonte * 0.45, 1.2)}
                  fill="#ffffff" stroke="#0f172a" strokeWidth={0.3}
                  className="cursor-nwse-resize"
                  onPointerDown={(e) => iniciar(e, el, 'redimensionar')}
                >
                  <title>Arraste para aumentar ou diminuir</title>
                </circle>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default QuadroRegua;
