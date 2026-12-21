import { useState } from 'react';
import { Link } from 'react-router-dom';
import ARScanner from '../../components/ARScanner';
import { PainelAba, CabecalhoAba } from '../../components/common/PainelAba';
import BotaoAtivarAR from '../../components/quimicards/BotaoAtivarAR';
import { arVisivel } from '../../data/recursosSecretos';

// Carta de Defesa "Blindagem de Chumbo" (antigo endereço /quimicards/escudo-de-chumbo
// continua funcionando: redireciona para cá).
const BlindagemDeChumboTab = ({ theme, corPrincipal, setCorPrincipal }) => {
  const [cameraAtiva, setCameraAtiva] = useState(false);

  if (cameraAtiva) {
    return <ARScanner cartaId="blindagem-de-chumbo" aoFechar={() => setCameraAtiva(false)} />;
  }

  return (
    <PainelAba theme={theme}>
      <CabecalhoAba
        theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
        titulo="Blindagem de Chumbo"
        subtitulo="Carta de Habilidade · Defesa"
        sobretitulo={<Link to="/quimicards" className="inline-block mb-4 text-sm font-semibold underline" style={{ color: theme.corPrincipal }}>← Voltar ao QuimiCards</Link>}
      />

      {arVisivel() && (
        <section className="rounded-xl p-5 border border-slate-200 bg-white/60 space-y-4">
          <p className="leading-relaxed">
            Aponte a câmera para a carta física para visualizar a estrutura tridimensional e a simulação de atenuação de radiação.
          </p>
          <BotaoAtivarAR onClick={() => setCameraAtiva(true)} />
        </section>
      )}

      <section className="space-y-4 leading-relaxed text-justify">
        <h3 className="text-xl font-bold text-slate-800">Princípio Químico e Físico</h3>
        <p>
          O chumbo (<strong className="text-slate-900">Pb</strong>, número atômico Z = 82) possui alta densidade (11,34 g/cm³) e elevada seção de choque para absorção de radiação ionizante, como raios gama e raios X.
        </p>

        <h3 className="text-xl font-bold text-slate-800">Mecanismo de Atenuação</h3>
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
    </PainelAba>
  );
};

export default BlindagemDeChumboTab;
