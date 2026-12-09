import { Link } from 'react-router-dom';
import ColorTester from '../../components/common/ColorTester';

const CARTAS = [
  { path: 'ligacao-covalente', nome: 'Ligação Covalente', categoria: 'Ataque' },
  { path: 'mudanca-ph', nome: 'Mudança de pH', categoria: 'Ataque' },
  { path: 'blindagem-de-chumbo', nome: 'Blindagem de Chumbo', categoria: 'Defesa' },
  { path: 'hibridizacao', nome: 'Hibridização', categoria: 'Estratégia' }
];

// Página inicial do QuimiCards: lista as cartas que têm página e Realidade Aumentada.
const QuimiCardsTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <div
    className="relative p-8 sm:p-12 rounded-xl shadow-sm transition-colors duration-500 text-slate-700 fade-in space-y-6 text-left"
    style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}
  >
    <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-10">
      <ColorTester corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal} />
    </div>

    <div className="pr-16 sm:pr-[140px]">
      <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">QuimiCards</h2>
      <p className="mt-2 leading-relaxed">Jogo de cartas de química. Escolha uma carta para ler a explicação e abrir a Realidade Aumentada.</p>
    </div>

    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {CARTAS.map((carta) => (
        <li key={carta.path}>
          <Link
            to={`/quimicards/${carta.path}`}
            className="block p-5 rounded-lg border-2 bg-white hover:shadow-md transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ borderColor: theme.bordaGeral }}
          >
            <span className="block text-sm font-bold uppercase tracking-wide" style={{ color: theme.corPrincipal }}>Carta de {carta.categoria}</span>
            <span className="block text-xl font-bold text-slate-900 mt-1">{carta.nome}</span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default QuimiCardsTab;
