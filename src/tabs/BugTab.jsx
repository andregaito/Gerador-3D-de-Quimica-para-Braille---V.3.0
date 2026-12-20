import { Mail, Github } from 'lucide-react';
import { PainelAba, CabecalhoAba, SecaoAba, TEXTO_ABA } from '../components/common/PainelAba';

// E-mails específicos para a equipe de suporte/desenvolvimento
const BUG_EMAILS = "andrevinniciosgaito@gmail.com,quimicaaoalcancedasmaos@gmail.com,davidfiocchi.automacao@gmail.com";
const BUG_EMAILS_DISPLAY = "andrevinniciosgaito@gmail.com; quimicaaoalcancedasmaos@gmail.com; davidfiocchi.automacao@gmail.com";
const ISSUES_GITHUB = 'https://github.com/andregaito/Gerador-3D-de-Quimica-para-Braille---V.3.0/issues/new';

const BugTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba id="painel-bug" theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="Achou um Bug ou Tem uma Sugestão?"
      subtitulo="Ajude a aprimorar o gerador relatando erros e enviando suas ideias."
    />

    <SecaoAba titulo="Fale com a Equipe de Desenvolvimento">
      <p className={TEXTO_ABA}>
        O "Gerador 3D de Química para Braille" é um projeto de código aberto em constante evolução. Caso você encontre algum erro na geração dos caracteres, formatações inconsistentes, problemas na malha 3D ou qualquer outra falha técnica, por favor, nos avise! Suas sugestões de melhorias também são sempre bem-vindas, e essenciais para continuarmos aprimorando as ferramentas e funcionalidades do site.
      </p>
      <div className="pt-2">
        <a href={`mailto:${BUG_EMAILS}?subject=Reporte%20de%20Bug%20/%20Sugestão%20-%20Gerador%20Braille`} className="inline-flex items-center px-6 py-3 text-white font-bold rounded-lg shadow-md transition-opacity hover:opacity-90" style={{ backgroundColor: theme.corPrincipal }}>
          <Mail className="w-5 h-5 mr-2" aria-hidden="true" />Reportar para a Equipe
        </a>
      </div>
      <p className="text-sm text-slate-500">
        Ou envie um e-mail para: <strong>{BUG_EMAILS_DISPLAY}</strong>. Se você usa o GitHub, também pode <a href={ISSUES_GITHUB} target="_blank" rel="noopener noreferrer" className="font-semibold underline inline-flex items-center gap-1" style={{ color: theme.corPrincipal }}><Github className="w-4 h-4" aria-hidden="true" />abrir uma issue no repositório</a>.
      </p>
    </SecaoAba>
  </PainelAba>
);

export default BugTab;
