import { useState } from 'react';
import { Mail, Heart, Check } from 'lucide-react';
import { CONTATOS_EMAILS, CHAVE_PIX } from '../data/equipe';
import { PainelAba, CabecalhoAba, SecaoAba, DestaqueAba, TEXTO_ABA } from '../components/common/PainelAba';

const ParceriasTab = ({ theme, corPrincipal, setCorPrincipal }) => {
  const [pixCopiado, setPixCopiado] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(CHAVE_PIX);
    setPixCopiado(true);
    setTimeout(() => setPixCopiado(false), 3000);
  };

  return (
    <PainelAba id="painel-parcerias" theme={theme}>
      <CabecalhoAba
        theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
        titulo="Parcerias e Expansão"
        subtitulo="Leve os materiais do projeto para a sua escola, laboratório ou instituição."
      />

      <SecaoAba titulo="Conhecimento Aberto para Todo o Brasil">
        <p className={TEXTO_ABA}>O projeto <strong>Química ao Alcance das Mãos</strong> visa transformar o ensino e a aprendizagem da química através da aplicação de ferramentas inclusivas e tecnologias inovadoras, como a impressão 3D e o design aberto de materiais didáticos. Nosso maior objetivo é <strong>expandir o alcance dessa tecnologia</strong>. Acreditamos que o conhecimento aberto tem o poder de mudar realidades, e por isso queremos que nossas matrizes de impressão 3D cheguem ao máximo possível de escolas, laboratórios e institutos de educação em todos os estados do país.</p>
        <DestaqueAba theme={theme}>
          <p className="font-medium text-slate-700 text-justify">Qualquer escola, instituição ou entidade educacional que tenha interesse em aplicar os nossos materiais pedagógicos, testar o gerador ou firmar algum tipo de colaboração e parceria conosco é mais que bem-vinda!</p>
        </DestaqueAba>
        <div className="pt-2">
          <a href={`mailto:${CONTATOS_EMAILS}?subject=Interesse%20em%20Parceria%20-%20Química%20ao%20Alcance%20das%20Mãos`} className="inline-flex items-center px-6 py-3 text-white font-bold rounded-lg shadow-md transition-opacity hover:opacity-90" style={{ backgroundColor: theme.corPrincipal }}>
            <Mail className="w-5 h-5 mr-2" aria-hidden="true" />Entre em Contato Conosco
          </a>
          <p className="mt-3 text-sm text-slate-500">Ou envie um e-mail para: <strong>{CONTATOS_EMAILS.split(',').join('; ')}</strong></p>
        </div>
      </SecaoAba>

      <SecaoAba titulo="Apoie esta Iniciativa" icone={Heart}>
        <p className={TEXTO_ABA}>O <strong>Química ao Alcance das Mãos</strong> é um projeto independente e 100% voluntário. Nós garantimos que nossa plataforma e todos os seus recursos permanecerão <strong>sempre gratuitos e de código aberto</strong> para educadores, escolas e alunos de todo o Brasil. No entanto, temos custos contínuos para manter o site no ar de forma estável e continuar trazendo melhorias ao projeto. Se este gerador foi útil para você ou sua instituição, considere fazer uma doação voluntária de qualquer valor! Sua contribuição é fundamental para nos ajudar a manter a ferramenta no ar, além de permitir atualizações e a criação de novas funcionalidades assistivas.</p>
        <div className="pt-2">
          <button type="button" onClick={handleCopyPix} className="inline-flex items-center px-6 py-3 font-bold text-white rounded-lg shadow-md transition-opacity hover:opacity-90" style={{ backgroundColor: theme.corPrincipal }}>
            {pixCopiado ? <Check className="w-5 h-5 mr-2" aria-hidden="true" /> : <Heart className="w-5 h-5 mr-2 fill-current" aria-hidden="true" />}{pixCopiado ? 'Chave PIX Copiada!' : 'Fazer um PIX'}
          </button>
          <p className="mt-3 text-sm text-slate-500">Chave PIX (E-mail): <strong className="font-mono">{CHAVE_PIX}</strong></p>
        </div>
      </SecaoAba>
    </PainelAba>
  );
};

export default ParceriasTab;
