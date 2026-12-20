import { PainelAba, CabecalhoAba, SecaoAba, TEXTO_ABA } from '../components/common/PainelAba';

const SaibaMaisTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba id="painel-saiba-mais" theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="Novidades e Próximos Passos"
      subtitulo="Acompanhe o desenvolvimento contínuo, nossas pesquisas e redes de colaboração institucional."
    />

    {/* Seção 1: Expansão */}
    <SecaoAba titulo="Expansão e Articulação Institucional">
      <p className={TEXTO_ABA}>
        O <strong>Química ao Alcance das Mãos</strong> é uma iniciativa em contínua expansão e aprimoramento científico. Atualmente, nosso foco está na consolidação de redes de colaboração e no rigoroso processo de validação técnica e educacional das nossas tecnologias assistivas, em articulação com instituições de excelência no ensino e na pesquisa, como o <strong>Instituto Benjamin Constant (IBC)</strong>, a <strong>Universidade Federal do Rio de Janeiro (UFRJ)</strong>, o <strong>Instituto Federal do Rio de Janeiro (IFRJ)</strong> e o <strong>Colégio Pedro II</strong>.
      </p>
      <p className={TEXTO_ABA}>
        Estamos preparando novos recursos, dinâmicas interativas e formações didáticas que serão disponibilizadas em breve aqui na plataforma. Para acompanhar em tempo real nossas próximas atualizações, aprovações, agendas de aplicação nas escolas e parcerias firmadas, siga nossos canais oficiais de comunicação no Instagram:
      </p>
      <ul className="list-none space-y-2 pt-2 text-slate-700 font-medium pl-2">
        <li className="flex items-center gap-2">
          📱 <strong>Projeto Oficial:</strong> 
          <a href="https://www.instagram.com/quimicaaoalcancedasmaos/" target="_blank" rel="noopener noreferrer" className="hover:underline transition-colors" style={{ color: theme.corPrincipal }}>
            @quimicaaoalcancedasmaos
          </a>
        </li>
        <li className="flex items-center gap-2">
          🤝 <strong>Projeto Parceiro:</strong> 
          <a href="https://www.instagram.com/projetoatomizando/" target="_blank" rel="noopener noreferrer" className="hover:underline transition-colors" style={{ color: theme.corPrincipal }}>
            @projetoatomizando
          </a>
        </li>
      </ul>
    </SecaoAba>

    {/* Seção 2: Força-Tarefa */}
    <SecaoAba titulo="Uma Força-Tarefa pela Divulgação Científica e Inclusão">
      <p className={TEXTO_ABA}>
        Com grande satisfação, atuamos em estreita parceria com o <a href="https://www.instagram.com/projetoatomizando/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline" style={{ color: theme.corPrincipal }}>Projeto Atomizando (@projetoatomizando)</a>, uma brilhante iniciativa de extensão e divulgação científica da Universidade Federal do Rio de Janeiro (UFRJ). O Atomizando se destaca por aproximar a química do dia a dia e das escolas através de dinâmicas lúdicas, metodologias ativas e experimentação, tornando a aprendizagem muito mais interativa e estimulante.
      </p>
      <p className={TEXTO_ABA}>
        Esta aliança estratégica representa uma verdadeira "força-tarefa" que soma conhecimentos teóricos, práticos e metodológicos para enriquecer e consolidar ambos os projetos. O traço de união dessa parceria é a <strong>Profa. Dra. Fernanda das Neves Costa</strong> (IPPN/UFRJ), coordenadora do Atomizando e peça fundamental na equipe do <em>Química ao Alcance das Mãos</em>. Sua liderança é indispensável na condução da articulação institucional do nosso projeto, especialmente nos trâmites acadêmicos e nas submissões ao Comitê de Ética em Pesquisa (CEP) em colaboração com o Instituto Benjamin Constant (IBC).
      </p>
    </SecaoAba>
  </PainelAba>
);

export default SaibaMaisTab;
