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

    {/* Seção: parceria com o IBC e validação */}
    <SecaoAba titulo="Parceria formalizada com o Instituto Benjamin Constant">
      <p className={TEXTO_ABA}>
        O trabalho institucional avançou: o projeto foi submetido oficialmente e <strong>aprovado pelo Instituto Benjamin Constant (IBC)</strong>, referência nacional na educação de pessoas cegas e com baixa visão. As primeiras visitas ao Instituto aconteceram em 2026, e as atividades oficiais estão programadas para <strong>2027</strong>.
      </p>
      <p className={TEXTO_ABA}>
        Em 2027, os materiais serão validados no IBC <strong>com pessoas cegas e com daltonismo</strong>, que vão usar as peças e dizer o que funciona e o que precisa mudar. Além disso, um professor de química do IBC fará a <strong>revisão técnica dos materiais em Braille</strong>: a escrita 2D do site, as peças impressas em 3D e os materiais impressos.
      </p>
      <p className={TEXTO_ABA}>
        Os primeiros testes das peças foram feitos pelo <strong>Prof. Dr. Ricardo Cunha Michel</strong> (Instituto de Química da UFRJ), por <strong>Raissa Ecard</strong>, <strong>Hugo Reis</strong> e <strong>André Gaito</strong>. Desde a versão 3.9, as celas Braille em 3D seguem as medidas das Normas Técnicas para a Produção de Textos em Braille (ponto de 2 mm, 2,7 mm entre pontos e 6,6 mm entre celas), e a escrita química segue a Grafia Química Braille para Uso no Brasil.
      </p>
    </SecaoAba>

    <SecaoAba titulo="Novos materiais em validação">
      <p className={TEXTO_ABA}>
        Alguns modelos já existem, mas ainda não estão no site: antes de publicar, cada peça passa por impressões de teste e por avaliação em sala de aula. Entre eles estão os <strong>Dados Iônicos</strong>, o <strong>Kit de Geometria Molecular</strong>, os <strong>Carimbos Atômicos</strong>, o <strong>Spinner Elementar</strong> e as cartas do <strong>QuimiCards</strong>. Eles vão chegando ao menu Materiais Didáticos assim que forem aprovados.
      </p>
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
