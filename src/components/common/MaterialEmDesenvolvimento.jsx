import { Box } from 'lucide-react';
import { PainelAba, CabecalhoAba, SecaoAba, TEXTO_ABA } from './PainelAba';

// Página padrão dos materiais didáticos que ainda não têm gerador.
const MaterialEmDesenvolvimento = ({ nomeMaterial, theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo={nomeMaterial}
      subtitulo="Material didático em desenvolvimento."
    />
    <SecaoAba titulo="Em breve na plataforma" icone={Box}>
      <p className={TEXTO_ABA}>
        Este material já existe e está sendo testado em sala de aula antes de chegar ao site: cada peça passa por impressões de teste e pela avaliação de estudantes e professores, para sair do jeito certo para quem lê com as mãos.
      </p>
      <p className={TEXTO_ABA}>
        Quando a validação terminar, você vai poder personalizar o modelo e baixar os arquivos 3D gratuitamente aqui. Acompanhe as novidades no Instagram do projeto.
      </p>
    </SecaoAba>
  </PainelAba>
);

export default MaterialEmDesenvolvimento;
