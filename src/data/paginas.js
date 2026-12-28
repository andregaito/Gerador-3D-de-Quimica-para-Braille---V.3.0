// ============================================================================
// DADOS DE CADA PÁGINA PARA BUSCADORES E REDES SOCIAIS (SEO)
// Arquivo sem React: é lido pelo site (título, descrição e endereço canônico
// a cada troca de página) e pelo build (vite.config.js), que gera um HTML por
// página com essas informações, o sitemap.xml e o robots.txt.
//
// - descricao: aparece no Google e nas prévias de links (até ~160 caracteres)
// - indexar:   false = a página funciona, mas fica fora do sitemap e pede aos
//              buscadores para não indexar (materiais ainda em teste e as
//              cartas, que são acessadas pelo QR code da carta)
// ============================================================================

export const SITE_URL = 'https://quimicaaoalcancedasmaos.com.br';
export const NOME_SITE = 'Química ao Alcance das Mãos';
export const IMAGEM_PADRAO = `${SITE_URL}/previa-links.jpg`;
export const DESCRICAO_PADRAO = 'Gerador 3D de Química para Braille: converte fórmulas químicas e textos em modelos STL para impressão 3D e leitura tátil, seguindo a Grafia Química Braille para Uso no Brasil.';

// Endereço principal ("/"): usa o próprio index.html, por isso fica fora de PAGINAS.
export const PAGINA_INICIAL = {
  titulo: `${NOME_SITE}: materiais 3D em Braille`,
  descricao: 'Materiais didáticos de química em impressão 3D, com relevo e Braille, gratuitos para professores e escolas. Personalize, baixe e imprima.'
};

export const PAGINAS = {
  gerador: { titulo: 'Gerador Braille', descricao: DESCRICAO_PADRAO, prioridade: 1.0 },
  moleculas: { titulo: 'Gerador de Moléculas', descricao: 'Monte moléculas em 3D no navegador, átomo a átomo, com a geometria corrigida, e baixe o modelo de graça para impressão 3D, em uma cor ou colorido.', prioridade: 0.9 },
  ionicos: { titulo: 'Blocos Iônicos', descricao: 'Gere blocos de encaixe para ensinar ligação iônica, valência e balanceamento, com fórmula em relevo e Braille opcional. Arquivos STL gratuitos para impressão 3D.' },
  'dados-radioativos': { titulo: 'Dados Radioativos', descricao: 'Jogo de dados para ensinar decaimento radioativo e meia-vida. Arquivos 3MF gratuitos para impressoras de uma cor e multicoloridas.' },
  giroscopios: { titulo: 'Giroscópios Atômicos', descricao: 'Modelo atômico em giroscópio, impresso já montado: escolha o elemento e os elétrons por camada e baixe o STL gratuito.' },
  reguas: { titulo: 'Réguas Químicas', descricao: 'Crie réguas de desenho químico personalizadas, com escala em centímetros e recortes de vidrarias e moléculas. STL gratuito para impressão 3D.' },
  'dados-ionicos': { titulo: 'Dados Iônicos', descricao: 'Material didático em desenvolvimento do projeto Química ao Alcance das Mãos.', indexar: false },
  geometria: { titulo: 'Kit Geometria Molecular', descricao: 'Material didático em desenvolvimento do projeto Química ao Alcance das Mãos.', indexar: false },
  carimbos: { titulo: 'Carimbos Atômicos', descricao: 'Material didático em desenvolvimento do projeto Química ao Alcance das Mãos.', indexar: false },
  spinner: { titulo: 'Spinner Elementar', descricao: 'Material didático em desenvolvimento do projeto Química ao Alcance das Mãos.', indexar: false },
  sobre: { titulo: 'Sobre o Projeto', descricao: 'Como surgiu o Química ao Alcance das Mãos, criado por André Gaito na UFRJ: impressão 3D para ensinar química a estudantes cegos e com baixa visão.' },
  instrucoes: { titulo: 'Instruções', descricao: 'Passo a passo para imprimir os modelos em Braille: configuração do OrcaSlicer, impressão multicolorida e dicas de acabamento.' },
  'manual-do-professor': { titulo: 'Manual do Professor', descricao: 'Planos de aula e atividades com os kits do Química ao Alcance das Mãos. Página em construção.', indexar: false },
  'producoes-cientificas': { titulo: 'Produções Científicas', descricao: 'Artigos, trabalhos e eventos do projeto Química ao Alcance das Mãos, e como citar o projeto em ABNT, APA e BibTeX.' },
  'saiba-mais': { titulo: 'Saiba Mais', descricao: 'A parceria com o Instituto Benjamin Constant, a validação com pessoas cegas e daltônicas e os próximos passos do projeto.' },
  parcerias: { titulo: 'Parcerias', descricao: 'Apoie o projeto, peça um kit de materiais didáticos e descubra onde imprimir em 3D de graça no Rio de Janeiro.' },
  equipe: { titulo: 'Equipe', descricao: 'Quem faz o Química ao Alcance das Mãos, criado e coordenado por André Gaito: pesquisadores, professores e estudantes da UFRJ e parceiros.' },
  bug: { titulo: 'Achou um Bug?', descricao: 'Encontrou um erro ou imprimiu uma peça? Conte para a gente: relatos e fotos ajudam a melhorar o projeto.' },
  quimicards: { titulo: 'Cartas', descricao: 'Conceitos químicos em cartas.', indexar: false }
};

/** Dados de SEO de um endereço (ex.: "/ionicos"), com os padrões do site. */
export function dadosDaPagina(pathname) {
  const caminho = String(pathname || '').replace(/^\/+|\/+$/g, '');
  if (!caminho) return { caminho, ...PAGINA_INICIAL, url: `${SITE_URL}/`, imagem: IMAGEM_PADRAO, indexar: true };
  const pagina = PAGINAS[caminho];
  const naoIndexar = !pagina || pagina.indexar === false || caminho.startsWith('quimicards');
  return {
    caminho,
    titulo: pagina ? `${pagina.titulo} | ${NOME_SITE}` : NOME_SITE,
    descricao: pagina?.descricao || DESCRICAO_PADRAO,
    url: `${SITE_URL}/${caminho}`,
    imagem: pagina?.imagem || IMAGEM_PADRAO,
    indexar: !naoIndexar
  };
}

/** Páginas que entram no sitemap.xml. */
export const paginasIndexaveis = () => ['', ...Object.keys(PAGINAS)].filter(c => dadosDaPagina(c).indexar);
