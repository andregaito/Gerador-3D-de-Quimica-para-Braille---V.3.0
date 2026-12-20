import { Link } from 'react-router-dom';
import { PainelAba, CabecalhoAba, SecaoAba, TEXTO_ABA } from '../../components/common/PainelAba';

const CARTAS = [
  { path: 'ligacao-covalente', nome: 'Ligação Covalente', categoria: 'Ataque' },
  { path: 'mudanca-ph', nome: 'Mudança de pH', categoria: 'Ataque' },
  { path: 'blindagem-de-chumbo', nome: 'Blindagem de Chumbo', categoria: 'Defesa' },
  { path: 'hibridizacao', nome: 'Hibridização', categoria: 'Estratégia' }
];

// Página inicial do QuimiCards: lista as cartas que têm página e Realidade Aumentada.
const QuimiCardsTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="QuimiCards"
      subtitulo="Jogo de cartas de química com Realidade Aumentada."
    />

    <SecaoAba titulo="Escolha uma Carta">
      <p className={TEXTO_ABA}>Escolha uma carta para ler a explicação e abrir a Realidade Aumentada.</p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CARTAS.map((carta) => (
          <li key={carta.path}>
            <Link
              to={`/quimicards/${carta.path}`}
              className="block p-5 rounded-lg border-2 bg-white/60 hover:shadow-md transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ borderColor: theme.bordaGeral }}
            >
              <span className="block text-sm font-bold uppercase tracking-wide" style={{ color: theme.corPrincipal }}>Carta de {carta.categoria}</span>
              <span className="block text-xl font-bold text-slate-900 mt-1">{carta.nome}</span>
            </Link>
          </li>
        ))}
      </ul>
    </SecaoAba>
  </PainelAba>
);

export default QuimiCardsTab;
