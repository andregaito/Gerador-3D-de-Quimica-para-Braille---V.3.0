import { Mail, GraduationCap } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon } from '../icons/SocialIcons';
import { iconeAcessibilidade } from '../../data/assets';
import { CONTATOS_EMAILS, EMAIL_OFICIAL } from '../../data/equipe';

const Footer = ({ theme }) => (
  <footer className="bg-slate-900 text-slate-300 py-5 px-6 mt-auto">
    <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-4">
      <div className="flex items-center space-x-4 lg:flex-shrink-0">
        <img src={iconeAcessibilidade} alt="Símbolo de Acessibilidade" className="w-16 h-16 object-contain opacity-80 flex-shrink-0" />
        <div className="text-left">
          <h2 className="text-base sm:text-lg font-bold text-white">Química ao Alcance das Mãos:</h2>
          <p className="text-sm text-slate-300 mb-1">Gerador 3D de Química para Braille</p>
          <p className="text-xs text-slate-300 flex flex-wrap gap-x-2 gap-y-0.5">
            <span>Criado por <a href="https://www.linkedin.com/in/andre-gaito-2a58151b1/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 transition-colors" style={{ color: theme.corNoEscuro }}>André Vinnicios S. Gaito</a></span>
            <span aria-hidden="true" className="hidden sm:inline">|</span>
            <span>V {__VERSAO_SITE__.numero} - {__VERSAO_SITE__.data}</span>
          </p>
        </div>
      </div>
      {/* sm: o celular monta a página com 750 px (janelaCelular.js); mais estreito, sobra linha para a versão. */}
      <div className="flex flex-col items-center gap-2 flex-shrink-0 max-w-sm sm:w-60 lg:w-auto lg:max-w-none lg:flex-shrink">
        <div className="flex items-center gap-1">
          <a href={`mailto:${CONTATOS_EMAILS}`} aria-label="Enviar E-mail" className="p-2 text-slate-300 hover:text-white transition-colors"><Mail className="w-6 h-6" /></a>
          <a href="http://lattes.cnpq.br/9008126975057063" target="_blank" rel="noopener noreferrer" aria-label="Lattes" className="p-2 text-slate-300 hover:text-white transition-colors"><GraduationCap className="w-6 h-6" /></a>
          <a href="https://www.instagram.com/andre_gaito/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 text-slate-300 hover:text-white transition-colors"><InstagramIcon className="w-6 h-6" /></a>
          <a href="https://github.com/andregaito/Gerador-3D-de-Quimica-para-Braille---V.3.0" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 text-slate-300 hover:text-white transition-colors"><GithubIcon className="w-6 h-6" /></a>
          <a href="https://www.linkedin.com/in/andre-gaito-2a58151b1/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 text-slate-300 hover:text-white transition-colors"><LinkedinIcon className="w-6 h-6" /></a>
        </div>
        <p className="text-xs text-slate-300 text-center">
          <span className="lg:block">Nosso único e-mail oficial é <a href={`mailto:${EMAIL_OFICIAL}`} className="underline underline-offset-2 transition-colors break-words" style={{ color: theme.corNoEscuro }}>{EMAIL_OFICIAL}</a>.</span>{' '}
          <span className="lg:block">Nunca pedimos senhas nem códigos. Recebeu algo diferente? Desconfie e nos avise!</span>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
