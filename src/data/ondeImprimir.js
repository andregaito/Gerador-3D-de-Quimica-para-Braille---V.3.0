// Lugares no Rio de Janeiro onde é possível usar impressoras 3D (aba Parcerias).
// Regras e horários mudam: o texto pede sempre para confirmar com o local.
// Fontes conferidas em 12/2026: fablabs.io (Fab Lab Casa Firjan), Prefeitura
// do Rio (GETs, Naves do Conhecimento, Jovens Cientistas Cariocas).

const mapa = (busca) => `https://www.google.com/maps/search/${encodeURIComponent(busca)}`;

export const TELEFONE_KITS = '5521987362454';
export const TELEFONE_KITS_EXIBICAO = '(21) 98736-2454';
export const LINK_WHATSAPP_KITS = `https://wa.me/${TELEFONE_KITS}?text=${encodeURIComponent('Olá! Vi o site Química ao Alcance das Mãos e quero um orçamento de kit de materiais didáticos.')}`;

export const LUGARES_IMPRESSAO = [
  {
    nome: 'Casa Firjan (Fab Lab)',
    onde: 'Botafogo, Rua Guilhermina Guinle, 211',
    regras: 'Centro de inovação da Firjan com Fab Lab equipado com impressoras 3D, cortadora a laser e scanner 3D. A Casa tem programação gratuita aberta ao público; o acesso às máquinas costuma acontecer em cursos, oficinas e eventos. Consulte a programação e como agendar.',
    parceria: 'Escolas e projetos podem propor oficinas e visitas pelo e-mail do laboratório: casafirjan.fablab@firjan.com.br.',
    mapa: mapa('Casa Firjan, Rua Guilhermina Guinle 211, Botafogo, Rio de Janeiro')
  },
  {
    nome: 'Escolas GET (Ginásios Educacionais Tecnológicos)',
    onde: 'Mais de 300 escolas da rede municipal do Rio',
    regras: 'Escolas de tempo integral da Prefeitura com "colaboratório": impressoras 3D, cortadora a laser, robótica e realidade virtual. As máquinas são para os estudantes e professores da própria escola.',
    parceria: 'Professores da rede podem imprimir os materiais do site com os alunos; para parcerias, procure a direção do GET mais perto de você.',
    mapa: mapa('Ginásio Educacional Tecnológico Rio de Janeiro')
  },
  {
    nome: 'IFRJ (Instituto Federal do Rio de Janeiro)',
    onde: 'Campi na capital e no interior do estado',
    regras: 'Vários campi têm laboratórios maker e de prototipagem, usados nas aulas e em projetos de pesquisa e extensão. A comunidade de fora costuma participar por meio desses projetos.',
    parceria: 'Fale com a coordenação de extensão do campus mais próximo para propor um projeto ou uma oficina.',
    mapa: mapa('IFRJ Instituto Federal do Rio de Janeiro campus')
  },
  {
    nome: 'Naves do Conhecimento',
    onde: '12 Naves e unidades satélites da Prefeitura do Rio',
    regras: 'Espaços públicos e gratuitos de tecnologia, com cursos e oficinas (programação, robótica, design e mais). As inscrições ficam em capacitacao.navedoconhecimento.rio. Pergunte na unidade se há impressora 3D disponível para uso.',
    parceria: 'O programa Jovens Cientistas Cariocas (JCC 2026) dá bolsas a universitários com projetos de impacto social perto das Naves: um caminho para levar materiais como estes às comunidades.',
    mapa: mapa('Nave do Conhecimento Rio de Janeiro')
  },
  {
    nome: 'Fab Labs',
    onde: 'Rede mundial com vários laboratórios no Rio (Firjan SENAI, universidades e outros)',
    regras: 'Laboratórios de fabricação digital da rede criada no MIT. Muitos têm horários abertos ao público (open labs), às vezes cobrando só o material, e seguem a regra da rede: aprender fazendo e compartilhar o que fez.',
    parceria: 'Veja os Fab Labs perto de você no mapa da rede (fablabs.io) e combine o uso direto com cada laboratório.',
    mapa: 'https://www.fablabs.io/labs/map'
  }
];
