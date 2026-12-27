import { useState } from 'react';
import { Handshake, Mail, Heart, Check, Package, ExternalLink } from 'lucide-react';
import { CONTATOS_EMAILS, CHAVE_PIX } from '../data/equipe';
import ColorTester from '../components/common/ColorTester';
import IconePinoGPS from '../components/icons/IconePinoGPS';
import { LUGARES_IMPRESSAO, LINK_WHATSAPP_KITS, TELEFONE_KITS_EXIBICAO } from '../data/ondeImprimir';

const ParceriasTab = ({ theme, corPrincipal, setCorPrincipal }) => {
  const [pixCopiado, setPixCopiado] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText(CHAVE_PIX);
    setPixCopiado(true);
    setTimeout(() => setPixCopiado(false), 3000);
  };

  return (
    <div id="painel-parcerias" className="relative p-8 sm:p-12 rounded-xl shadow-sm transition-colors duration-500 fade-in text-center" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
      
      {/* Ícone com posicionamento absoluto no canto direito */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-10">
        <ColorTester corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal} />
      </div>

      <div className="flex justify-center mb-6">
        <div className="p-5 rounded-full shadow-inner transition-colors" style={{ backgroundColor: `${theme.corTexto}1A`, color: theme.corTexto }}>
          <Handshake className="w-14 h-14" />
        </div>
      </div>
      
      <h2 className="text-3xl font-bold text-slate-800 mb-6 tracking-tight">Parcerias e Expansão</h2>
      
      <div className="max-w-3xl mx-auto space-y-6 text-slate-600 leading-relaxed text-left sm:text-center text-justify">
        <p>O projeto <strong>Química ao Alcance das Mãos</strong> visa transformar o ensino e a aprendizagem da química através da aplicação de ferramentas inclusivas e tecnologias inovadoras, como a impressão 3D e o design aberto de materiais didáticos. Nosso maior objetivo é <strong>expandir o alcance dessa tecnologia</strong>. Acreditamos que o conhecimento aberto tem o poder de mudar realidades, e por isso queremos que nossas matrizes de impressão 3D cheguem ao máximo possível de escolas, laboratórios e institutos de educação em todos os estados do país.</p>
        <p className="font-medium text-slate-700 bg-white/50 p-4 border-l-4 rounded-r-lg shadow-sm transition-colors text-justify" style={{ borderColor: theme.corTexto }}>Qualquer escola, instituição ou entidade educacional que tenha interesse em aplicar os nossos materiais pedagógicos, testar o gerador ou firmar algum tipo de colaboração e parceria conosco é mais que bem-vinda!</p>
      </div>
      
      <div className="mt-8 mb-12">
        <a href={`mailto:${CONTATOS_EMAILS}?subject=Interesse%20em%20Parceria%20-%20Química%20ao%20Alcance%20das%20Mãos`} className="inline-flex items-center px-8 py-4 text-white text-lg font-bold rounded-lg shadow-md transition-all transform hover:-translate-y-1 hover:opacity-90" style={{ backgroundColor: theme.corSolida, color: theme.textoSolido }}>
          <Mail className="w-6 h-6 mr-3" />Entre em Contato Conosco
        </a>
        <p className="mt-4 text-sm text-slate-600">Ou envie um e-mail para: <strong>{CONTATOS_EMAILS.split(',').join('; ')}</strong></p>
      </div>
      
      <div className="p-6 sm:p-8 rounded-xl bg-slate-50 border border-slate-200 shadow-sm mt-8">
        <Heart className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Apoie esta Iniciativa</h3>
        <p className="text-slate-600 text-justify max-w-2xl mx-auto leading-relaxed mb-6">O <strong>Química ao Alcance das Mãos</strong> é um projeto independente e 100% voluntário. Nós garantimos que nossa plataforma e todos os seus recursos permanecerão <strong>sempre gratuitos e de código aberto</strong> para educadores, escolas e alunos de todo o Brasil. No entanto, temos custos contínuos para manter o site no ar de forma estável e continuar trazendo melhorias ao projeto. Se este gerador foi útil para você ou sua instituição, considere fazer uma doação voluntária de qualquer valor! Sua contribuição é fundamental para nos ajudar a manter a ferramenta no ar, além de permitir atualizações e a criação de novas funcionalidades assistivas.</p>
        <div className="flex flex-col items-center justify-center">
          <button onClick={handleCopyPix} className="inline-flex items-center px-6 py-3 font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors shadow-md transform hover:-translate-y-0.5">
            {pixCopiado ? <Check className="w-5 h-5 mr-2" /> : <Heart className="w-5 h-5 mr-2 fill-current" />}{pixCopiado ? 'Chave PIX Copiada!' : 'Fazer um PIX'}
          </button>
          <p className="text-xs text-slate-600 mt-3 font-mono bg-white px-3 py-1 border border-slate-200 rounded">Chave PIX (E-mail): <strong>{CHAVE_PIX}</strong></p>
        </div>
      </div>

      {/* Peça um kit */}
      <div className="p-6 sm:p-8 rounded-xl bg-slate-50 border border-slate-200 shadow-sm mt-8">
        <Package className="w-12 h-12 mx-auto mb-4" style={{ color: theme.corTexto }} aria-hidden="true" />
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Peça um Kit</h3>
        <p className="text-slate-600 text-justify max-w-2xl mx-auto leading-relaxed mb-6">Não tem impressora 3D? Professores, escolas e qualquer pessoa interessada podem encomendar os materiais didáticos do projeto já impressos e prontos para usar em sala de aula. Atendemos pedidos de pronta entrega e também encomendas em média escala, para turmas inteiras ou redes de ensino. Entre em contato para fazer um orçamento:</p>
        <div className="flex flex-col items-center justify-center">
          <a href={LINK_WHATSAPP_KITS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 font-bold text-white rounded-lg transition-colors shadow-md transform hover:-translate-y-0.5 hover:opacity-90" style={{ backgroundColor: theme.corSolida, color: theme.textoSolido }}>
            <Package className="w-5 h-5 mr-2" aria-hidden="true" />Pedir orçamento pelo WhatsApp
          </a>
          <p className="text-sm text-slate-600 mt-3">Telefone e WhatsApp: <strong>{TELEFONE_KITS_EXIBICAO}</strong></p>
          <p className="text-xs text-slate-600 mt-2">Em breve: loja oficial no Mercado Livre e na Shopee.</p>
        </div>
      </div>

      {/* Onde imprimir em 3D */}
      <div className="p-6 sm:p-8 rounded-xl bg-slate-50 border border-slate-200 shadow-sm mt-8">
        <IconePinoGPS className="w-12 h-12 mx-auto mb-4 text-rose-600" />
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Onde Imprimir em 3D no Rio de Janeiro</h3>
        <p className="text-slate-600 text-justify max-w-2xl mx-auto leading-relaxed mb-6">Você não precisa ter uma impressora para usar os modelos do site. Estes lugares têm impressoras 3D e podem ser um caminho para a sua escola. As regras e os horários mudam com o tempo: confirme sempre com o local antes de ir.</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {LUGARES_IMPRESSAO.map(l => (
            <li key={l.nome} className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm flex flex-col">
              <h4 className="font-bold text-slate-800 flex items-start gap-2"><IconePinoGPS className="w-5 h-5 mt-0.5 flex-shrink-0 text-rose-600" />{l.nome}</h4>
              <p className="text-xs font-semibold text-slate-600 mt-1 ml-7">{l.onde}</p>
              <p className="text-sm text-slate-600 mt-3 text-left hyphens-auto" lang="pt-BR">{l.regras}</p>
              <p className="text-sm text-slate-600 mt-2 text-left hyphens-auto" lang="pt-BR"><strong>Parcerias:</strong> {l.parceria}</p>
              <a href={l.mapa} target="_blank" rel="noopener noreferrer" className="mt-3 self-start inline-flex items-center gap-1 text-sm font-semibold underline" style={{ color: theme.corTexto }}>
                Ver no mapa <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ParceriasTab;
