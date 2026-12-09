import { useState } from 'react';
import { Link } from 'react-router-dom';
import ARScanner from '../ARScanner';
import ColorTester from '../common/ColorTester';
import BotaoAtivarAR from './BotaoAtivarAR';

/**
 * Página padrão de uma carta do QuimiCards cujo conteúdo didático ainda está
 * sendo escrito. Já permite reconhecer a carta física pela câmera (AR).
 */
const CartaEmProducao = ({ cartaId, titulo, categoria, theme, corPrincipal, setCorPrincipal }) => {
  const [cameraAtiva, setCameraAtiva] = useState(false);

  if (cameraAtiva) {
    return <ARScanner cartaId={cartaId} aoFechar={() => setCameraAtiva(false)} />;
  }

  return (
    <div
      className="relative p-8 sm:p-12 rounded-xl shadow-sm transition-colors duration-500 text-slate-700 fade-in space-y-6 text-left"
      style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}
    >
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-10">
        <ColorTester corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal} />
      </div>

      <div className="pr-16 sm:pr-[140px]">
        <p className="text-sm font-bold uppercase tracking-wide" style={{ color: theme.corPrincipal }}>QuimiCards · {categoria}</p>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">{titulo}</h2>
      </div>

      <p className="leading-relaxed text-slate-700">
        O conteúdo explicativo desta carta está em produção. Você já pode apontar a câmera para a carta física e testar o reconhecimento em Realidade Aumentada.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <BotaoAtivarAR onClick={() => setCameraAtiva(true)} />
        <Link to="/quimicards" className="font-semibold underline" style={{ color: theme.corPrincipal }}>Ver todas as cartas</Link>
      </div>
    </div>
  );
};

export default CartaEmProducao;
