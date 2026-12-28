// As logos coloridas antigas (uma por cor do tema) foram guardadas em
// legado/logos-coloridas/, fora do site: ficam no GitHub sem pesar no deploy.

import { Link } from 'react-router-dom';
import logoNovaLuva from '../../assets/logo-luva-branca.webp';

const Header = ({ theme }) => {
  return (
    <header className="pt-6 pb-6 sm:pt-10 sm:pb-8 px-4 sm:px-6 z-10 relative transition-colors duration-500 shadow-sm" style={{ backgroundColor: theme.cabecalho }}>
      <div className="max-w-5xl mx-auto flex">
        <Link to="/" aria-label="Química ao Alcance das Mãos: Gerador 3D de Química para Braille, página inicial" className="flex flex-row items-center justify-start gap-3 sm:gap-6 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-500">
          <img
            src={logoNovaLuva}
            alt=""
            width="346"
            height="432"
            fetchPriority="high"
            className="w-16 h-16 sm:w-28 sm:h-28 md:w-36 md:h-36 object-contain drop-shadow-sm flex-shrink-0 transition-all duration-300"
          />

          <div className="text-left flex flex-col justify-center">
            <p className="text-lg sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight" style={{ color: theme.textoCabecalho }}>Química ao Alcance das Mãos:</p>
            <p className="text-[0.8125rem] sm:text-xl md:text-2xl font-medium mt-0.5 sm:mt-2 opacity-90" style={{ color: theme.textoCabecalho }}>Gerador 3D de Química para Braille</p>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;
