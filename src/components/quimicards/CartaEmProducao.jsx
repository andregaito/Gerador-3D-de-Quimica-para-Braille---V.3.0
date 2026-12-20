import { useState } from 'react';
import { Link } from 'react-router-dom';
import ARScanner from '../ARScanner';
import { PainelAba, CabecalhoAba, TEXTO_ABA } from '../common/PainelAba';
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
    <PainelAba theme={theme}>
      <CabecalhoAba
        theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
        titulo={titulo}
        subtitulo={`QuimiCards · ${categoria}`}
      />

      <p className={TEXTO_ABA}>
        O conteúdo explicativo desta carta está em produção. Você já pode apontar a câmera para a carta física e testar o reconhecimento em Realidade Aumentada.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <BotaoAtivarAR onClick={() => setCameraAtiva(true)} />
        <Link to="/quimicards" className="font-semibold underline" style={{ color: theme.corPrincipal }}>Ver todas as cartas</Link>
      </div>
    </PainelAba>
  );
};

export default CartaEmProducao;
