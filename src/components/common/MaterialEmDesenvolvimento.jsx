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
        O gerador paramétrico para este material didático está em fase de modelagem e desenvolvimento. Em breve você poderá customizar as opções e baixar os arquivos 3D diretamente por aqui.
      </p>
    </SecaoAba>
  </PainelAba>
);

export default MaterialEmDesenvolvimento;
