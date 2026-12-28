import { PainelAba, CabecalhoAba, SecaoAba, TEXTO_ABA } from '../components/common/PainelAba';

// Esta aba é o MODELO visual de todas as outras (ver components/common/PainelAba.jsx).
const SobreProjetoTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba id="painel-sobre" theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="Química ao Alcance das Mãos"
      subtitulo="Democratizando o ensino de ciências através da tecnologia e da manufatura aditiva."
    />

    <SecaoAba titulo="O Desafio da Inclusão">
      <p className={TEXTO_ABA}>O ensino de química é historicamente pautado em elementos visuais: fórmulas espaciais, reações, cores e gráficos. Para alunos com deficiência visual ou baixa visão, isso cria uma barreira imensa no aprendizado. Embora o <strong>Instituto Benjamin Constant (IBC)</strong> e o Ministério da Educação (MEC) tenham estabelecido a norma da <a href="https://www.gov.br/ibc/pt-br/pesquisa-e-tecnologia/materiais-especializados-1/livros-em-braille-1/o-sistema-braille-arquivos/grafia-quimica-braille-para-uso-no-brasil-pdf.pdf/@@display-file/file" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline transition-colors" style={{ color: theme.corTexto }}>Grafia Química Braille para Uso no Brasil (3ª edição, 2017)</a>, a produção e o acesso a esses materiais físicos ainda são escassos, caros e lentos nas escolas regulares.</p>
    </SecaoAba>
    
    <SecaoAba titulo="A Solução: Código Aberto e Impressão 3D">
      <p className={TEXTO_ABA}>O Gerador 3D de Química para Braille nasceu para ser uma ponte entre a tecnologia de prototipagem rápida e a educação inclusiva. Através desta plataforma <strong>Open Source</strong>, qualquer professor, escola ou laboratório maker pode digitar uma fórmula e gerar uma matriz tátil digital (STL) em segundos. O que antes demorava semanas para ser encomendado, agora pode ser fabricado na própria escola via impressão 3D, sob demanda e com baixo custo.</p>
    </SecaoAba>
    
    <SecaoAba titulo="Como o Projeto Surgiu">
      <p className={TEXTO_ABA}>O Química ao Alcance das Mãos foi idealizado e é desenvolvido por <strong>André Vinnicios S. Gaito</strong>, licenciando em Química na Universidade Federal do Rio de Janeiro (UFRJ). Tudo começou entre o fim de 2023 e o início de 2024, como um hobby que unia impressão 3D e ensino de química.</p>
      <p className={TEXTO_ABA}>O hobby cresceu: deu origem ao Trabalho de Conclusão de Curso do André, sobre impressão 3D, ludicidade e acessibilidade no ensino de química, ganhou esta plataforma aberta e gratuita e reuniu uma equipe de professores e estudantes. Hoje é um projeto formal, com parcerias com o <strong>Instituto Benjamin Constant (IBC)</strong>, que aprovou o projeto e receberá as atividades oficiais em 2027, e com o <strong>Instituto Federal do Rio de Janeiro (IFRJ)</strong>.</p>
      <p className={TEXTO_ABA}>Do hobby à parceria institucional, a convicção é a mesma: a tecnologia assistiva deve ser ágil e escalável. Nosso objetivo é consolidar um ecossistema onde o design de hardware torne os laboratórios de ciências espaços 100% acessíveis.</p>
    </SecaoAba>
  </PainelAba>
);

export default SobreProjetoTab;
