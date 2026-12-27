import { lazy, Suspense, useEffect, useState } from 'react';
import urlPecas from '../../assets/dados-radioativos.bin?url';
import { lerPecas, PASSOS, TIPOS_DE_DADO } from './pecasDado';

// O Three.js só é baixado quando o visualizador chega perto da tela.
const CenaMontagem = lazy(() => import('./CenaMontagem'));

const BOTAO = 'px-4 py-2 rounded-md font-bold shadow-sm transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900';

const Aviso = ({ children }) => (
  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-sm text-slate-300">{children}</div>
);

/** Visualizador 3D dos dados radioativos: escolher o tipo (1 a 5 faces), montar, desmontar e virar. */
const MontagemDado3D = ({ theme }) => {
  const [caixa, setCaixa] = useState(null);
  const [visivel, setVisivel] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const [pecas, setPecas] = useState(null);
  const [erro, setErro] = useState(false);
  const [faces, setFaces] = useState(1);
  const [montado, setMontado] = useState(false);
  const [virado, setVirado] = useState(false);
  const [passo, setPasso] = useState(0);

  useEffect(() => {
    if (!caixa || visivel) return undefined;
    const observador = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisivel(true); }, { rootMargin: '300px' });
    observador.observe(caixa);
    return () => observador.disconnect();
  }, [caixa, visivel]);

  useEffect(() => {
    if (!visivel) return undefined;
    let ativo = true;
    fetch(urlPecas)
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); })
      .then(b => { if (ativo) setPecas(lerPecas(b)); })
      .catch(() => { if (ativo) setErro(true); });
    return () => { ativo = false; };
  }, [visivel, tentativa]);

  const tipo = TIPOS_DE_DADO.find(t => t.faces === faces);
  const carregando = <Aviso>Carregando o visualizador 3D…</Aviso>;

  return (
    <div className="flex flex-col h-full gap-3">
      <fieldset>
        <legend className="font-semibold text-slate-700 mb-2">Faces radioativas do dado</legend>
        <div className="flex gap-2">
          {TIPOS_DE_DADO.map(t => (
            <label key={t.faces} className="flex-1 cursor-pointer" title={`Dado ${t.nomeCor}`}>
              <input type="radio" name="tipo-dado-3d" value={t.faces} checked={t.faces === faces} onChange={() => setFaces(t.faces)}
                className="sr-only peer" aria-label={`${t.faces} ${t.faces === 1 ? 'face radioativa' : 'faces radioativas'}, dado ${t.nomeCor}`} />
              <span
                className="flex items-center justify-center gap-2 py-2 rounded-md border-2 font-bold bg-white text-slate-800 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-slate-900"
                style={{ borderColor: t.faces === faces ? theme.corTexto : '#cbd5e1' }}
              >
                <span aria-hidden="true" className="w-3.5 h-3.5 rounded-sm border border-slate-400" style={{ backgroundColor: t.cor }} />
                {t.faces}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div ref={setCaixa} className="relative flex-1 min-h-[360px] sm:min-h-[420px] bg-slate-900 rounded-lg overflow-hidden cursor-move" data-passo={passo}>
        {erro ? (
          <Aviso>
            Não foi possível carregar o modelo 3D.
            <button type="button" className={`${BOTAO} bg-white text-slate-800`} onClick={() => { setErro(false); setTentativa(n => n + 1); }}>Tentar de novo</button>
          </Aviso>
        ) : !pecas ? carregando : (
          <Suspense fallback={carregando}>
            <div aria-hidden="true" className="absolute inset-0">
              <CenaMontagem pecas={pecas} tipo={tipo} montado={montado} virado={virado} aoMudarPasso={setPasso} />
            </div>
            <p aria-hidden="true" className="absolute bottom-3 left-0 w-full px-2 text-center text-xs text-slate-300 font-medium pointer-events-none">Arraste para girar • Role para aproximar</p>
          </Suspense>
        )}
      </div>

      <p aria-live="polite" className="text-sm text-slate-700 text-center min-h-[2.5rem] flex items-center justify-center">{PASSOS[passo]}</p>

      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" disabled={!pecas} className={`${BOTAO} text-white disabled:opacity-50`} style={{ backgroundColor: theme.corSolida, color: theme.textoSolido }}
          onClick={() => { setVirado(false); setMontado(m => !m); }}>
          {montado ? 'Desmontar' : 'Montar'}
        </button>
        <button type="button" disabled={!pecas} className={`${BOTAO} bg-white text-slate-700 border border-slate-300 disabled:opacity-50`}
          onClick={() => setVirado(v => !v)}>
          Virar
        </button>
      </div>
    </div>
  );
};

export default MontagemDado3D;
