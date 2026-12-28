import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { PainelAba, CabecalhoAba, TEXTO_ABA, TITULO_SECAO_ABA } from '../components/common/PainelAba';
import { traduzirParaBraille, cellsToBrailleUnicode } from '../utils/brailleParser';
import {
  fotoBlocos, fotoRegua, fotoDados, fotoGiroscopio, fotoDadosIonicos, fotoGeometria,
  fotoReguasNaImpressora, fotoAndreImpressora, fotoOficina, fotoDadosIonicosCores, fotoPartida, fotoBrailleRelevo, fotoDadosNaImpressora,
  fotoDodecaedrano, fotoChaveiros, fotoGeometriaTexturas, fotoFulereno, fotoNanotubos, fotoCaraCarbono, fotoAndreApresentando, fotoVisitaIBC
} from '../data/fotosInicio';

// Página inicial (endereço "/"): apresenta o projeto a quem chega pelo Google ou
// por um link. As peças de cada lista são editadas aqui; as fotos, em data/fotosInicio.js.
// "emBreve" = a página do material ainda não tem o arquivo para baixar.
const MATERIAIS = [
  { para: '/ionicos', nome: 'Blocos Iônicos', texto: 'Peças de encaixe para montar compostos e entender a valência.', foto: fotoBlocos, alt: 'Seis blocos azuis de cátions, cada um com o símbolo do elemento e pontos em Braille em relevo branco.' },
  { para: '/reguas', nome: 'Réguas Químicas', texto: 'Réguas com recortes de moléculas e vidrarias, do tamanho que você quiser.', foto: fotoRegua, alt: 'Mão segurando uma régua azul e amarela de 8 centímetros, com recortes de anéis e estruturas químicas.' },
  { para: '/dados-radioativos', nome: 'Dados Radioativos', texto: 'Um jogo de dados para ensinar decaimento e meia-vida.', foto: fotoDados, alt: 'Kit dos Dados Radioativos: dados amarelos com o símbolo de radiação, caixa preta com Braille, tampa verde e folha de instruções.' },
  { para: '/giroscopios', nome: 'Giroscópios Atômicos', texto: 'Átomos com anéis que giram e elétrons em relevo.', foto: fotoGiroscopio, alt: 'Giroscópio preto do cálcio impresso em 3D, com quatro anéis e elétrons brancos em relevo, ao lado de peças do carbono e do neônio.' },
  { para: '/dados-ionicos', nome: 'Dados Iônicos', texto: 'Dados com cátions e ânions nas faces, para sortear íons e montar fórmulas.', foto: fotoDadosIonicos, alt: 'Caixa de madeira aberta com dados vermelhos de cátions e azuis de ânions, ao lado da tampa gravada com o nome Dados Iônicos.', emBreve: true },
  { para: '/geometria', nome: 'Kit Geometria Molecular', texto: 'Modelos para sentir com as mãos a forma das moléculas.', foto: fotoGeometria, alt: 'Dois modelos impressos sobre a mesa: uma estrela de octaedros laranja, branca e preta, e um átomo de carbono preto com quatro ligações.', emBreve: true }
];

const EM_USO = [
  { foto: fotoReguasNaImpressora, legenda: 'Réguas saindo da impressora 3D', alt: 'Impressora 3D fazendo várias réguas azuis com bordas amarelas de uma vez.' },
  { foto: fotoDadosNaImpressora, legenda: 'Dados Radioativos impressos abertos, prontos para dobrar', alt: 'Placa da impressora 3D coberta de dados planificados, brancos por cima e roxos por baixo, com um deles já dobrado em cubo.' },
  { foto: fotoBrailleRelevo, legenda: 'Braille impresso em relevo e gravado', alt: 'Mão segura duas plaquinhas pretas com pontos Braille: uma com pontos gravados, outra com pontos em relevo.' },
  { foto: fotoAndreImpressora, legenda: 'André Gaito com uma das impressoras do projeto', alt: 'André segura uma impressora 3D Anycubic Kobra X em um corredor.' },
  { foto: fotoOficina, legenda: 'Atividade didática na Nave do Conhecimento', alt: 'André e quatro participantes em volta de uma mesa com dados e outras peças.' },
  { foto: fotoDadosIonicosCores, legenda: 'Dados Iônicos: cátions em ciano e ânions em rosa', alt: 'Dados impressos em 3D com íons gravados nas faces: sódio, hidrogênio, ferro e bário em ciano; hidróxido e cianeto em rosa.' },
  { foto: fotoPartida, legenda: 'Partida de Cara Carbono, do ATOMIZANDO, no laboratório', alt: 'Jogador pensa diante do tabuleiro lilás, com o tabuleiro verde do adversário ao lado, na bancada do laboratório.' }
];

const OUTRAS_PECAS = [
  { nome: 'Dodecaedrano (C₂₀H₂₀)', foto: fotoDodecaedrano, alt: 'Molécula em forma de gaiola, com esferas vermelhas ligadas por hastes brancas.' },
  { nome: 'Fulereno (C₆₀)', foto: fotoFulereno, alt: 'Mão segura uma molécula preta em forma de bola, com átomos ligados em pentágonos e hexágonos.' },
  { nome: 'Nanotubos de carbono', foto: fotoNanotubos, alt: 'Dois tubos pretos formados por hexágonos, em pé sobre a mesa.' },
  { nome: 'Cara Carbono, jogo de química', credito: 'Créditos: ATOMIZANDO', foto: fotoCaraCarbono, alt: 'Quatro tabuleiros, dois lilases e dois verdes, com fichas brancas e o nome Atomizando em relevo.' },
  { nome: 'Chaveiros de átomo', foto: fotoChaveiros, alt: 'Mão segura vários chaveiros dourados em forma de átomo, com órbitas pretas e elétrons azuis; outros estão espalhados embaixo.' },
  { nome: 'Kit Geometria Molecular, com texturas', foto: fotoGeometriaTexturas, alt: 'Dois modelos de molécula com um átomo preto ligado a quatro brancos: no da esquerda, três dos átomos brancos têm textura ondulada; no da direita, todos são lisos.' }
];

const FOCO = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-700';
const TEXTO = 'leading-relaxed';

const FRASE = 'Química que se lê com as mãos';
// Texto Unicode (e não desenho), para poder ser selecionado e copiado. O <wbr /> deixa
// a linha quebrar entre as palavras, porque o espaço em Braille (U+2800) não quebra sozinho.
const FRASE_EM_BRAILLE = cellsToBrailleUnicode(traduzirParaBraille(FRASE).celas).match(/[^\u2800]+\u2800?/g);

const InicioTab = ({ theme, corPrincipal, setCorPrincipal }) => {
  const linkNoTexto = { color: theme.corTexto };
  return (
    <PainelAba id="painel-inicio" theme={theme}>
      <CabecalhoAba
        theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
        titulo={FRASE}
        subtitulo={
          <span role="img" aria-label="A mesma frase em Braille" className="text-xl leading-snug select-text">
            {FRASE_EM_BRAILLE.map((palavra, i) => <Fragment key={i}>{palavra}<wbr /></Fragment>)}
          </span>
        }
      />

      {/* Abertura: só texto, sem foto */}
      <section>
        <p className={TEXTO_ABA}>
          Materiais didáticos em impressão 3D, com relevo e Braille, para estudantes cegos, com baixa visão e videntes aprenderem juntos. Personalize no site, baixe de graça e imprima.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/gerador" className={`px-6 py-3 rounded-lg font-bold border-2 hover:opacity-90 transition-opacity ${FOCO}`} style={{ backgroundColor: theme.corSolida, borderColor: theme.corSolida, color: theme.textoSolido }}>
            Abrir o gerador
          </Link>
          <Link to="/sobre" className={`px-6 py-3 rounded-lg font-bold border-2 hover:opacity-80 transition-opacity ${FOCO}`} style={{ borderColor: theme.corTexto, color: theme.corTexto }}>
            Conhecer o projeto
          </Link>
        </div>
      </section>

      <div className="space-y-14 pt-2">
        {/* Materiais que já podem ser baixados */}
        <section>
          <h2 className={TITULO_SECAO_ABA}>Escolha um material para imprimir</h2>
          <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {MATERIAIS.map(m => (
              <li key={m.para}>
                <Link to={m.para} className={`group block rounded-lg ${FOCO}`}>
                  <img src={m.foto} alt={m.alt} loading="lazy" width="900" height="675" className="w-full aspect-[4/3] object-cover rounded-lg" />
                  <span className="block mt-3 text-lg font-bold group-hover:underline underline-offset-4" style={linkNoTexto}>{m.nome}</span>
                  <span className={`block mt-1 ${TEXTO}`}>{m.texto}</span>
                  {m.emBreve && <span className={`block mt-2 font-semibold text-slate-800 ${TEXTO}`}>Em desenvolvimento: o arquivo ainda não está no site.</span>}
                </Link>
              </li>
            ))}
          </ul>
          <p className={`mt-10 p-5 rounded-lg ${TEXTO}`} style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }}>
            <strong>Não tem impressora 3D?</strong> Você pode <Link to="/parcerias" className="font-semibold underline underline-offset-2" style={linkNoTexto}>pedir um kit pronto ou ver onde imprimir</Link>.
          </p>
        </section>

        {/* Produção e uso das peças */}
        <section>
          <h2 className={TITULO_SECAO_ABA}>Da impressora para as mãos</h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-6">
            {EM_USO.map(f => (
              <li key={f.legenda} className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc((100%-3rem)/3)]">
                <img src={f.foto} alt={f.alt} loading="lazy" width="800" height="600" className="w-full aspect-[4/3] object-cover rounded-lg" />
                <p className={`mt-2 ${TEXTO}`}>{f.legenda}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Peças impressas que ainda não têm arquivo no site */}
        <section>
          <h2 className={TITULO_SECAO_ABA}>Outras peças que já imprimimos</h2>
          <p className={`mt-2 ${TEXTO}`}>Estes modelos ainda não têm arquivo para baixar no site.</p>
          <ul className="mt-6 grid grid-cols-1 min-[600px]:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-6">
            {OUTRAS_PECAS.map(p => (
              <li key={p.nome}>
                <img src={p.foto} alt={p.alt} loading="lazy" width="800" height="600" className="w-full aspect-[4/3] object-cover rounded-lg" />
                <p className="mt-2 font-semibold text-slate-800">{p.nome}</p>
                {p.credito && <p className={TEXTO}>{p.credito}</p>}
              </li>
            ))}
          </ul>
        </section>

        {/* Origem */}
        <section className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
          <img
            src={fotoAndreApresentando} loading="lazy" width="1000" height="750"
            alt="André Gaito mostra modelos impressos em 3D durante uma apresentação sobre materiais didáticos."
            className="w-full aspect-[4/3] object-cover rounded-lg"
          />
          <div className="space-y-4">
            <h2 className={TITULO_SECAO_ABA}>Como o projeto começou</h2>
            <p className={TEXTO}>
              André Gaito, licenciando em Química na UFRJ, começou a unir impressão 3D e ensino de química entre 2023 e 2024, como hobby. A ideia virou seu trabalho de conclusão de curso e esta plataforma aberta e gratuita.
            </p>
            <p className={TEXTO}>
              <Link to="/sobre" className="font-semibold underline underline-offset-2" style={linkNoTexto}>Leia a história completa</Link>
            </p>
          </div>
        </section>

        {/* Parcerias */}
        <section className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
          <figure className="md:order-last">
            <img
              src={fotoVisitaIBC} loading="lazy" width="1000" height="750"
              alt="Raissa Ecard sorri com um modelo tátil nas mãos, ao lado de um armário com modelos de células e vírus."
              className="w-full aspect-[4/3] object-cover rounded-lg"
            />
            <figcaption className={`mt-2 ${TEXTO}`}>Raissa Ecard em visita ao IBC, em 2026</figcaption>
          </figure>
          <div className="space-y-4">
            <h2 className={TITULO_SECAO_ABA}>Parcerias</h2>
            <ul className={`space-y-3 ${TEXTO}`}>
              <li><strong>Instituto Benjamin Constant (IBC):</strong> aprovou o projeto, recebeu nossas primeiras visitas em 2026 e terá as atividades oficiais em 2027.</li>
              <li><strong>Instituto Federal do Rio de Janeiro (IFRJ)</strong></li>
            </ul>
            <p className={TEXTO}>
              <Link to="/saiba-mais" className="font-semibold underline underline-offset-2" style={linkNoTexto}>Veja os próximos passos</Link>
            </p>
          </div>
        </section>
      </div>
    </PainelAba>
  );
};

export default InicioTab;
