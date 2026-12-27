import { arVisivel } from '../../data/recursosSecretos';

// A Realidade Aumentada ainda está em teste: o botão só aparece para quem
// ligou o modo secreto (ver src/data/recursosSecretos.js).
const BotaoAtivarAR = ({ onClick }) => (!arVisivel() ? null : (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex items-center gap-3 bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
  >
    <span className="text-xl" aria-hidden="true">📱</span>
    Ativar Realidade Aumentada (AR)
  </button>
));

export default BotaoAtivarAR;
