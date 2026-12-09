import { useState } from 'react';
import { Link } from 'react-router-dom';
import ARScanner from '../../components/ARScanner';
import ColorTester from '../../components/common/ColorTester';
import BotaoAtivarAR from '../../components/quimicards/BotaoAtivarAR';

// Carta de Defesa "Blindagem de Chumbo" (antigo endereço /quimicards/escudo-de-chumbo
// continua funcionando: redireciona para cá).
const BlindagemDeChumboTab = ({ theme, corPrincipal, setCorPrincipal }) => {
  const [cameraAtiva, setCameraAtiva] = useState(false);

  if (cameraAtiva) {
    return <ARScanner cartaId="blindagem-de-chumbo" aoFechar={() => setCameraAtiva(false)} />;
  }

  return (
    <div
      className="relative p-8 sm:p-12 rounded-xl shadow-sm transition-colors duration-500 text-slate-700 fade-in space-y-8 text-left"
      style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}
    >
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-10">
        <ColorTester corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal} />
      </div>

      <div className="pr-16 sm:pr-[140px]">
        <Link to="/quimicards" className="text-sm font-semibold underline" style={{ color: theme.corPrincipal }}>← Voltar ao QuimiCards</Link>
        <p className="text-sm font-bold uppercase tracking-wide mt-4" style={{ color: theme.corPrincipal }}>Carta de Habilidade · Defesa</p>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">Blindagem de Chumbo</h2>
      </div>

      <section className="rounded-xl p-5 border border-slate-200 bg-white/60 space-y-4">
        <p className="leading-relaxed">
          Aponte a câmera para a carta física para visualizar a estrutura tridimensional e a simulação de atenuação de radiação.
        </p>
        <BotaoAtivarAR onClick={() => setCameraAtiva(true)} />
      </section>

      <section className="space-y-4 leading-relaxed">
        <h3 className="text-xl font-bold" style={{ color: theme.corPrincipal }}>Princípio Químico e Físico</h3>
        <p>
          O chumbo (<strong className="text-slate-900">Pb</strong>, número atômico Z = 82) possui alta densidade (11,34 g/cm³) e elevada seção de choque para absorção de radiação ionizante, como raios gama e raios X.
        </p>

        <h3 className="text-xl font-bold" style={{ color: theme.corPrincipal }}>Mecanismo de Atenuação</h3>
        <p>
          Devido ao seu alto número atômico, a interação da radiação com os elétrons das camadas internas do átomo de chumbo ocorre predominantemente por <strong className="text-slate-900">Efeito Fotoelétrico</strong> e <strong className="text-slate-900">Espalhamento Compton</strong>, reduzindo a intensidade do feixe incidente.
        </p>

        <div className="border-l-4 bg-slate-50 p-4 rounded-r-lg" style={{ borderColor: theme.corPrincipal }}>
          <h4 className="font-bold text-slate-900">Efeito no Jogo:</h4>
          <p className="mt-1 text-slate-700">
            Anula o dano de ataques baseados em decaimento radioativo (alfa, beta ou gama) desferidos contra o jogador nesta rodada.
          </p>
        </div>
      </section>
    </div>
  );
};

export default BlindagemDeChumboTab;
