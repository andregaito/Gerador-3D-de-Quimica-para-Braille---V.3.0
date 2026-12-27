import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronsUpDown, Pipette } from 'lucide-react';
import { hexParaHsv, hexParaRgb, hslParaRgb, hsvParaHex, lerHex, rgbParaHex, rgbParaHsl } from '../../utils/conversaoCor';

// ============================================================================
// SELETOR DE COR
// O <input type="color"> abre a janela do próprio aparelho: no notebook é o
// painel completo do Chrome, mas no celular é só uma lista de cores. Este
// componente desenha o painel completo (quadro, barra de tons e números) igual
// em qualquer aparelho. As medidas são em "em": no celular a página é reduzida
// (src/utils/janelaCelular.js) e o painel cresce na mesma proporção.
// ============================================================================

const FORMATOS = ['RGB', 'HSL', 'HEX'];
const MAXIMOS = { RGB: [255, 255, 255], HSL: [360, 100, 100] };
const FUNDO_TONS = 'linear-gradient(90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)';
const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

/** Quanto a página está reduzida neste aparelho (1 no computador, cerca de 2 no celular). */
const escalaDaPagina = () => limitar(document.documentElement.clientWidth / (window.screen.width || Infinity), 1, 2.2);

/** Área que devolve a posição (0 a 1) do dedo ou do mouse enquanto é arrastada. */
const AreaDeArraste = ({ onMover, children, ...props }) => {
  const mover = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    onMover(limitar((e.clientX - r.left) / r.width, 0, 1), limitar((e.clientY - r.top) / r.height, 0, 1));
  };
  return (
    <div
      {...props}
      role="slider" tabIndex={0}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); mover(e); }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) mover(e); }}
    >
      {children}
    </div>
  );
};

/** Campo que aceita digitação livre e só muda a cor quando o valor é válido. */
const Campo = ({ rotulo, valor, onDigitar, ...props }) => {
  const [rascunho, setRascunho] = useState(null);
  return (
    <input
      {...props}
      type="text" aria-label={rotulo} value={rascunho ?? valor}
      onFocus={(e) => e.target.select()}
      onChange={(e) => { setRascunho(e.target.value); onDigitar(e.target.value); }}
      onBlur={() => setRascunho(null)}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); setRascunho(null); } }}
      className="w-full min-w-0 text-center border border-slate-300 bg-white text-slate-900 focus:outline focus:outline-2 focus:outline-slate-700"
      style={{ fontSize: '1em', padding: '0.35em 0' }}
    />
  );
};

const Painel = ({ cor, onChange, onFechar, ancoraRef, rotulo }) => {
  const painelRef = useRef(null);
  const [posicao, setPosicao] = useState(null);
  const [escala] = useState(escalaDaPagina);
  const [formato, setFormato] = useState('RGB');

  // O tom e a saturação ficam guardados aqui: em preto, branco e cinza o
  // hexadecimal não os contém, e a bolinha saltaria para o vermelho.
  const [hsv, setHsv] = useState(() => hexParaHsv(cor));
  const atual = hsvParaHex(hsv) === cor ? hsv : hexParaHsv(cor);
  const [h, s, v] = atual;

  const mudarHsv = (novo) => { setHsv(novo); onChange(hsvParaHex(novo)); };
  const mudarHex = (hex) => { setHsv(hexParaHsv(hex)); onChange(hex); };

  // Abre logo abaixo do quadradinho (ou acima, se não couber), sempre dentro da tela.
  const posicionar = useCallback(() => {
    if (!painelRef.current || !ancoraRef.current) return;
    const a = ancoraRef.current.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: alt } = painelRef.current;
    const margem = 8;
    const abaixo = a.bottom + margem;
    const cabeAbaixo = abaixo + alt <= window.innerHeight - margem;
    const topo = cabeAbaixo ? abaixo : Math.max(margem, a.top - alt - margem);
    setPosicao({
      left: limitar(a.right - w, margem, Math.max(margem, document.documentElement.clientWidth - w - margem)) + window.scrollX,
      top: topo + window.scrollY
    });
  }, [ancoraRef]);

  useLayoutEffect(() => { posicionar(); painelRef.current?.focus({ preventScroll: true }); }, [posicionar]);

  useEffect(() => {
    const fora = (e) => {
      if (!painelRef.current?.contains(e.target) && !ancoraRef.current?.contains(e.target)) onFechar();
    };
    document.addEventListener('pointerdown', fora);
    window.addEventListener('orientationchange', onFechar);
    return () => {
      document.removeEventListener('pointerdown', fora);
      window.removeEventListener('orientationchange', onFechar);
    };
  }, [ancoraRef, onFechar]);

  const setas = (mudar) => (e) => {
    const passo = e.shiftKey ? 10 : 1;
    const [dx, dy] = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, passo], ArrowDown: [0, -passo] }[e.key] || [0, 0];
    if (dx || dy) { e.preventDefault(); mudar(dx, dy); }
  };

  const contaGotas = async () => {
    try { mudarHex((await new window.EyeDropper().open()).sRGBHex.toLowerCase()); } catch { /* cancelado com Esc */ }
  };

  const rgb = hexParaRgb(cor);
  const valores = formato === 'HSL' ? rgbParaHsl(rgb).map(Math.round) : rgb;
  const digitarNumero = (i) => (texto) => {
    if (!/^\d{1,3}$/.test(texto.trim())) return;
    const novos = valores.map((x, k) => (k === i ? limitar(parseInt(texto, 10), 0, MAXIMOS[formato][i]) : x));
    mudarHex(rgbParaHex(formato === 'HSL' ? hslParaRgb(novos) : novos));
  };

  const bolinha = 'absolute rounded-full border-white pointer-events-none -translate-x-1/2 -translate-y-1/2';
  const contorno = { borderWidth: '0.15em', boxShadow: '0 0 0 0.1em #000' };
  const foco = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700';

  return createPortal(
    <div
      ref={painelRef} role="dialog" aria-label={rotulo} tabIndex={-1}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); onFechar(); ancoraRef.current?.focus({ preventScroll: true }); } }}
      className="absolute z-50 bg-white text-slate-900 border border-slate-300 shadow-xl select-none focus:outline-none"
      style={{ width: '16.6em', fontSize: `${0.875 * escala}rem`, left: 0, top: 0, visibility: posicao ? 'visible' : 'hidden', ...posicao }}
    >
      <AreaDeArraste
        aria-label="Saturação e brilho" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s)}
        aria-valuetext={`Saturação ${Math.round(s)}%, brilho ${Math.round(v)}%`}
        onMover={(x, y) => mudarHsv([h, x * 100, (1 - y) * 100])}
        onKeyDown={setas((dx, dy) => mudarHsv([h, limitar(s + dx, 0, 100), limitar(v + dy, 0, 100)]))}
        className={`relative w-full cursor-crosshair touch-none ${foco}`}
        style={{ height: '9.8em', background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${h} 100% 50%)` }}
      >
        <span className={bolinha} style={{ ...contorno, width: '1.1em', height: '1.1em', left: `${s}%`, top: `${100 - v}%`, backgroundColor: cor }} />
      </AreaDeArraste>

      <div className="flex items-center" style={{ gap: '0.8em', padding: '0.7em 1em 0' }}>
        {'EyeDropper' in window && (
          <button type="button" onClick={contaGotas} aria-label="Pegar uma cor da tela" title="Pegar uma cor da tela" className={`flex-shrink-0 ${foco}`}>
            <Pipette aria-hidden="true" style={{ width: '1.3em', height: '1.3em' }} />
          </button>
        )}
        <span aria-hidden="true" className="flex-shrink-0 rounded-full border border-slate-300" style={{ width: '2.3em', height: '2.3em', backgroundColor: cor }} />
        <AreaDeArraste
          aria-label="Tom da cor" aria-valuemin={0} aria-valuemax={360} aria-valuenow={Math.round(h)}
          onMover={(x) => mudarHsv([Math.min(x * 360, 359.9), s, v])}
          onKeyDown={setas((dx, dy) => mudarHsv([limitar(h + dx + dy, 0, 359.9), s, v]))}
          className={`relative flex-grow cursor-pointer touch-none ${foco}`}
          style={{ height: '2em' }}
        >
          {/* A faixa é fina, mas a área de toque tem a altura toda. */}
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2" style={{ height: '0.85em', background: FUNDO_TONS }} />
          <span className={bolinha} style={{ ...contorno, width: '1.2em', height: '1.2em', left: `${(h / 360) * 100}%`, top: '50%', backgroundColor: `hsl(${h} 100% 50%)` }} />
        </AreaDeArraste>
      </div>

      <div className="flex items-start" style={{ gap: '0.5em', padding: '0.7em 1em 0.8em' }}>
        {formato === 'HEX' ? (
          <div className="flex-grow text-center">
            <Campo key="HEX" rotulo="Código hexadecimal" valor={cor} maxLength={7} autoCapitalize="off" autoCorrect="off" spellCheck={false}
              onDigitar={(texto) => { const hex = lerHex(texto); if (hex) mudarHex(hex); }} />
            <span aria-hidden="true" style={{ fontSize: '0.85em' }}>HEX</span>
          </div>
        ) : [...formato].map((letra, i) => (
          <div key={formato + letra} className="flex-1 min-w-0 text-center">
            <Campo rotulo={letra} valor={valores[i]} inputMode="numeric" maxLength={3} onDigitar={digitarNumero(i)} />
            <span aria-hidden="true" style={{ fontSize: '0.85em' }}>{letra}</span>
          </div>
        ))}
        <button
          type="button" onClick={() => setFormato(f => FORMATOS[(FORMATOS.indexOf(f) + 1) % FORMATOS.length])}
          aria-label={`Trocar o formato dos números (agora: ${formato})`} title="RGB, HSL ou HEX"
          className={`flex-shrink-0 flex items-center justify-center rounded hover:bg-slate-100 ${foco}`} style={{ width: '1.8em', height: '2.1em' }}
        >
          <ChevronsUpDown aria-hidden="true" style={{ width: '1.1em', height: '1.1em' }} />
        </button>
      </div>
    </div>,
    document.body
  );
};

/**
 * Quadradinho com a cor atual que abre o painel de cor livre.
 * `cor` e o valor passado a `onChange` são sempre "#rrggbb".
 */
const SeletorCor = ({ cor, onChange, rotulo, titulo = rotulo, className = '', onAbrir }) => {
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef(null);
  const mudarAberto = useCallback((valor) => { setAberto(valor); onAbrir?.(valor); }, [onAbrir]);
  const fechar = useCallback(() => mudarAberto(false), [mudarAberto]);

  // Se a página trocar com o painel aberto, avisa que ele fechou.
  useEffect(() => () => onAbrir?.(false), [onAbrir]);

  return (
    <>
      <button
        ref={botaoRef} type="button" onClick={() => mudarAberto(!aberto)}
        aria-label={rotulo} aria-haspopup="dialog" aria-expanded={aberto} title={titulo}
        className={`cursor-pointer border border-slate-400 shadow-sm flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 ${className}`}
        style={{ backgroundColor: cor }}
      />
      {aberto && <Painel cor={cor} onChange={onChange} onFechar={fechar} ancoraRef={botaoRef} rotulo={rotulo} />}
    </>
  );
};

export default SeletorCor;
