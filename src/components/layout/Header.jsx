// Importação "Imagens Legado" (mantida para referência futura)
import { logoPrincipal } from '../../data/assets';

// Logo oficial do projeto Química Ao Alcance Das Mãos em parceria com o projeto Atomizando UFRJ.
// Versão otimizada (432 px, ~34 KB): é exibida no máximo a 144 px, então 432 px cobre telas 3x.
import logoNovaLuva from '../../assets/logo-luva-branca.webp';

const Header = ({ theme }) => {
  // ============================================================================
  // CÓDIGO LEGADO: Mantém a lógica antiga viva na memória do código.
  // Calcula qual seria a logo colorida (azul, amarela, vermelha...) baseada
  // na paleta do momento, caso o projeto queira voltar a esse sistema no futuro.
  // ============================================================================
  const logoLegada = theme.logo || logoPrincipal;

  // ============================================================================
  // NOVA LÓGICA: Força a logo selecionada a ser sempre a da Luva Branca,
  // ignorando a troca de cores do tema para a imagem.
  // ============================================================================
  const logoSelecionada = logoNovaLuva;

  return (
    <header className="pt-6 pb-6 sm:pt-10 sm:pb-8 px-4 sm:px-6 z-10 relative transition-colors duration-500 shadow-sm" style={{ backgroundColor: theme.cabecalho }}>
      <div className="max-w-5xl mx-auto flex flex-row items-center justify-start gap-3 sm:gap-6">

        <img
          src={logoSelecionada}
          alt="Logo Química ao Alcance das Mãos"
          width="346"
          height="432"
          fetchPriority="high"
          className="w-16 h-16 sm:w-28 sm:h-28 md:w-36 md:h-36 object-contain drop-shadow-sm flex-shrink-0 transition-all duration-300"
          data-logo-legada={logoLegada} /* Passa a logo legada como um atributo de dados (invisível) apenas para rastreio */
        />

        <div className="text-left flex flex-col justify-center">
          <h1 className="text-lg sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight" style={{ color: theme.textoCabecalho }}>Química ao Alcance das Mãos:</h1>
          <p className="text-[13px] sm:text-xl md:text-2xl font-medium mt-0.5 sm:mt-2 opacity-80" style={{ color: theme.textoCabecalho }}>Gerador 3D de Química para Braille</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
