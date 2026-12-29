/** Contexto Industrial: polímeros, solventes e matérias-primas. Tópicos e parágrafo final em ../categorias.js. */
import { F, artigo, fonte, wiki } from '../fontes';

/** Os dois pedaços de nanotubo da lista têm o mesmo contexto. */
const nanotubo = {
  quem: 'O japonês Sumio Iijima os descreveu em 1991, e a pesquisa explodiu. Outros já tinham visto tubos parecidos antes, como os russos Radushkevich e Lukyanovich, em 1952.',
  usos: 'Misturados em plásticos, deixam raquetes, bicicletas e pás de vento mais fortes. Em baterias, ajudam a eletricidade a passar.',
  porque: 'É uma folha de grafeno enrolada. Conforme o ângulo em que se enrola, conduz como metal ou como o silício dos chips.',
  impactos: 'O produto pronto os prende. O cuidado é com a fábrica e com o lixo: ainda se estuda o que fazem na água e no solo.',
  cuidados: 'Um tipo de nanotubo comprido e rígido lembra a fibra do amianto e é possível causa de câncer. Quem lida com o pó usa máscara própria.',
  fontes: [wiki('Carbon nanotube'), F.iarc]
};

export default {
  // Alótropos

  diamante: {
    quem: 'A Índia já os procurava em rios há mais de 2 mil anos. No fim do século XVIII, Lavoisier e Smithson Tennant provaram que ele é carbono puro, queimando-o. Em 1953, uma empresa sueca fez os primeiros em laboratório, mas guardou segredo. A americana General Electric conseguiu depois e, em 1955, foi quem contou ao mundo.',
    usos: 'Só uma parte vira joia. Quase todo o diamante de fábrica está em brocas, serras de cortar pedra e discos de polir.',
    porque: 'Cada carbono segura outros quatro, nas pontas de um tetraedro, e a rede vai até o fim da pedra. Para riscá-lo, é preciso quebrar muitas ligações fortes: por isso é o mineral mais duro.',
    impactos: 'A mina remove montanhas de rocha por poucos gramas. Diamantes também já pagaram guerras na África, e em 2003 o Processo de Kimberley passou a exigir certificado de origem.',
    cuidados: 'É duro, mas não é invencível: uma martelada o parte, e no fogo, com ar, ele queima e vira CO₂.',
    fontes: [wiki('Diamond'), wiki('Synthetic diamond'), wiki('Kimberley Process Certification Scheme')]
  },
  grafeno: {
    quem: 'Andre Geim e Konstantin Novoselov o isolaram em 2004, em Manchester, na Inglaterra, puxando camadas de grafite com fita adesiva. Ganharam o Nobel de Física de 2010.',
    usos: 'Raquetes, capacetes, tintas, baterias e sensores. Ainda promete mais do que entrega, porque é difícil fazer folhas grandes e perfeitas.',
    porque: 'É uma folha de carbono com um só átomo de espessura. Os elétrons correm por ela quase sem obstáculo, e, com o mesmo peso, ela é muito mais forte que o aço.',
    impactos: 'O Brasil tem grandes reservas de grafite, a matéria-prima. Ainda se estuda o que acontece quando o pó vai para a água.',
    cuidados: 'O pó pede máscara: os efeitos nos pulmões ainda estão em estudo.',
    fontes: [wiki('Graphene')]
  },
  'nanotubo-c120': nanotubo,
  'nanotubo-c60': nanotubo,

  // Geometria molecular

  'hexafluoreto-enxofre': {
    quem: 'Foi obtido em 1901 pelos franceses Henri Moissan e Paul Lebeau.',
    usos: 'Isola disjuntores de alta tensão, ajuda a fazer chips e, na medicina, forma a bolha que segura a retina depois de uma cirurgia. Já encheu a sola de tênis de corrida.',
    porque: 'Os seis átomos de flúor fecham o enxofre por todos os lados, e nada consegue chegar até ele. Por isso não reage com quase nada e aguenta a faísca.',
    impactos: 'É o gás de efeito estufa mais forte que se conhece: veja o Contexto Ambiental.',
    cuidados: 'Quem o respira fica com a voz grossa, o contrário do hélio. A brincadeira é perigosa: ele é pesado, fica no fundo do pulmão e tira o lugar do oxigênio.',
    fontes: [wiki('Sulfur hexafluoride')]
  },
  'trifluoreto-cloro': {
    quem: 'Otto Ruff e H. Krug o fizeram em 1930, na Alemanha.',
    usos: 'Limpa por dentro as máquinas que fazem chips. Também serviu para preparar combustível nuclear.',
    porque: 'Dá flúor a quase tudo o que toca. A crosta de silício que gruda na máquina vira gás e sai sozinha, sem precisar desmontar.',
    impactos: 'Com água, vira ácidos muito corrosivos. O gás que sai da máquina passa por filtros antes de ir para o ar.',
    cuidados: 'Põe fogo em madeira, tecido, vidro e até amianto. Só entra em fábrica com tubulação própria e gente treinada.',
    fontes: [wiki('Chlorine trifluoride')]
  },
  'trifluoreto-nitrogenio': {
    quem: 'O alemão Otto Ruff tentou fazê-lo em 1903 e só conseguiu em 1928.',
    usos: 'Limpa as câmaras onde se fazem chips, telas de TV e painéis solares.',
    porque: 'É calmo na temperatura ambiente. Dentro da máquina, a eletricidade o quebra e solta flúor, que arranca a sujeira de silício.',
    impactos: 'Foi adotado porque quase todo se destrói no uso, ao contrário dos gases antigos. O que escapa aquece muito o planeta: veja o Contexto Ambiental.',
    cuidados: 'Respirado, impede o sangue de levar oxigênio.',
    fontes: [wiki('Nitrogen trifluoride'), wiki('Nitrogen')]
  },

  // Hidrocarbonetos

  butadieno: {
    quem: 'O francês Eugène Caventou o obteve em 1863. Em 1910, o russo Sergei Lebedev o transformou em borracha. Durante a Segunda Guerra, sem acesso à borracha da Ásia, os Estados Unidos fizeram fábricas inteiras dele.',
    usos: 'A maior parte dele vira borracha sintética, que está nos pneus, em anéis de vedação e em elásticos. Também está no ABS dos blocos de montar.',
    porque: 'Tem duas ligações duplas vizinhas. Ao formar a corrente, sobra uma ligação dupla em cada pedaço, e é nela que o enxofre prende uma corrente à outra.',
    impactos: 'Vem do petróleo, junto com o eteno. Também sai de escapamentos e do cigarro.',
    cuidados: 'Causa câncer em quem o respira por anos e está no grupo 1 da agência de câncer da OMS. O pneu pronto não o solta.',
    fontes: [wiki('Butadiene'), F.iarc]
  },
  'ciclo-hexano': {
    quem: 'Os químicos levaram décadas para fazê-lo. Só em 1894 Adolf von Baeyer e, por outro caminho, Haworth e Perkin Jr. conseguiram.',
    usos: 'Quase todo vira matéria-prima do náilon.',
    porque: 'O anel não é plano. Ele dobra na forma de uma cadeira, e cada carbono fica com o ângulo de que gosta. O norueguês Odd Hassel mostrou isso e dividiu o Nobel de Química de 1969 com Derek Barton.',
    impactos: 'Vem do benzeno, que vem do petróleo.',
    cuidados: 'Pega fogo com muita facilidade. Em 1974, um vazamento em uma fábrica em Flixborough, na Inglaterra, explodiu e matou 28 pessoas.',
    fontes: [wiki('Cyclohexane'), wiki('Cyclohexane conformation'), wiki('Flixborough disaster')]
  },
  ciclopentano: {
    quem: 'O alemão Johannes Wislicenus o fez em 1893.',
    usos: 'Incha a espuma que isola geladeiras e freezers.',
    porque: 'O gás preso nas bolhas da espuma deixa passar pouco calor. O anel de cinco carbonos se dobra como um envelope aberto.',
    impactos: 'Substituiu os CFC, que furavam a camada de ozônio. É uma troca que deu certo.',
    cuidados: 'Pega fogo com facilidade: a fábrica precisa de ventilação e de sensores.',
    fontes: [wiki('Cyclopentane')]
  },
  'cis-but-2-eno': {
    quem: 'É um dos quatro butenos, gases que saem do refino do petróleo.',
    usos: 'Vira gasolina de alta octanagem, butadieno para borracha e propeno para plástico.',
    porque: 'Os dois CH₃ estão do mesmo lado da ligação dupla, que não gira. A molécula fica um pouco polar e ferve a 3,7 graus, um pouco acima da irmã trans.',
    cuidados: 'É um gás que pega fogo com facilidade.',
    fontes: [wiki('But-2-ene')]
  },
  neopentano: {
    quem: 'O russo Mikhail Lvov o fez em 1870.',
    usos: 'Tem poucos usos: entra em gasolina de alta octanagem e em pesquisas sobre como as moléculas se atraem.',
    porque: 'É o irmão redondo do pentano: os mesmos 5 carbonos e 12 hidrogênios, em forma de bola. Bolas se tocam pouco, e por isso ele ferve a 9,5 graus, enquanto o pentano, comprido, ferve a 36.',
    cuidados: 'É um gás que pega fogo com facilidade.',
    fontes: [wiki('Neopentane'), F.neopentanoUsos]
  },
  estireno: {
    quem: 'Em 1839, o farmacêutico alemão Eduard Simon o destilou do estoraque, a resina de uma árvore da Turquia, e lhe deu o nome.',
    usos: 'Vira isopor, copo descartável, blocos de montar, borracha de pneu e a resina das piscinas e dos barcos de fibra de vidro.',
    porque: 'A ligação dupla se abre e uma molécula puxa a outra. Guardado sem um produto que segure a reação, endurece sozinho.',
    impactos: 'São dezenas de milhões de toneladas por ano, feitas de benzeno e eteno.',
    cuidados: 'Tem cheiro doce e forte, irrita olhos e pulmões e é provável causa de câncer em quem trabalha com ele.',
    fontes: [wiki('Styrene'), F.iarc]
  },
  eteno: {
    quem: 'Em 1795, quatro químicos holandeses estudaram o gás que o álcool solta com ácido sulfúrico. Com cloro, ele virava um óleo, e por isso o chamaram de gás formador de óleo.',
    usos: 'Ninguém compra eteno na loja, mas ele está por toda parte: vira polietileno das sacolas, PVC dos canos, PET das garrafas e isopor.',
    porque: 'A ligação dupla se abre com facilidade e deixa cada carbono com uma mão livre para segurar outra molécula. Repetindo isso milhares de vezes, nasce um plástico.',
    impactos: 'É o composto orgânico mais fabricado do mundo. Quase todo vem do petróleo e do gás, em fornos que passam de 750 graus e soltam muito CO₂. Em Triunfo, no Rio Grande do Sul, a Braskem o faz com etanol de cana desde 2010.',
    cuidados: 'É um gás que pega fogo com facilidade.',
    fontes: [wiki('Ethylene'), F.braskem]
  },
  hexano: {
    quem: 'É tirado do petróleo e faz parte da gasolina.',
    usos: 'Quase todo óleo de soja é tirado do grão com hexano, que depois evapora e volta para o tanque. Também está em colas de sapato e em limpadores.',
    porque: 'É apolar, como a gordura, e por isso a dissolve. Ferve a 69 graus, e é fácil separá-lo do óleo depois.',
    impactos: 'O que escapa ajuda a formar ozônio perto do chão.',
    cuidados: 'Respirá-lo por meses estraga os nervos das mãos e dos pés. Já adoeceu sapateiros na Itália e operários de telas de celular na China. Só com boa ventilação.',
    fontes: [wiki('Hexane')]
  },
  isopreno: {
    quem: 'Charles Greville Williams o separou em 1860, ao aquecer borracha natural até ela se desmanchar, e lhe deu o nome.',
    usos: 'Quase todo vira borracha sintética, igual à da seringueira, para pneus, luvas e solas. Também está na cola da fita adesiva e da fralda.',
    porque: 'É a peça de que a seringueira faz o látex. Na fábrica, um catalisador junta os isoprenos todos na forma cis, e a borracha sai elástica.',
    impactos: 'O da fábrica vem do petróleo. As árvores soltam muito mais: veja o Contexto Ambiental.',
    cuidados: 'Pega fogo com facilidade e é possível causa de câncer em quem trabalha com ele.',
    fontes: [wiki('Isoprene'), F.iarc]
  },
  limoneno: {
    quem: 'É tirado da casca da laranja, um subproduto das fábricas de suco.',
    usos: 'Limpa graxa, tira cola de etiqueta e chiclete e perfuma produtos de limpeza.',
    porque: 'É feito só de carbono e hidrogênio, como a graxa, e por isso a dissolve. As duas formas espelhadas têm cheiros diferentes: a direita lembra laranja, e a esquerda, pinheiro ou terebintina.',
    impactos: 'Vem de planta e substitui solventes de petróleo. Também dissolve o isopor, o que ajuda a reciclá-lo.',
    cuidados: 'Pega fogo e, velho e oxidado, dá alergia na pele. Use luvas.',
    fontes: [wiki('Limonene')]
  },
  'm-xileno': {
    quem: 'É um dos três xilenos, separados pela primeira vez do alcatrão de madeira, em 1850, por Auguste Cahours.',
    usos: 'Vira ácido isoftálico, que entra no plástico das garrafas para deixá-las mais claras e fáceis de moldar.',
    porque: 'Os CH₃ estão em posições alternadas do anel, a meta. É a forma que mais aparece na mistura que vem do petróleo.',
    impactos: 'Muitas fábricas o transformam no irmão para, que vale mais.',
    cuidados: 'Dá dor de cabeça e tontura e pega fogo. Só com ventilação.',
    fontes: [wiki('M-Xylene'), wiki('Xylene')]
  },
  'o-xileno': {
    quem: 'O francês Auguste Cahours achou o xileno em 1850, no alcatrão de madeira. O nome vem do grego xylon, madeira.',
    usos: 'Vira anidrido ftálico, usado em tintas, resinas e nos plastificantes que amaciam o PVC.',
    porque: 'Os dois CH₃ são vizinhos, na posição orto. Oxidados, ficam perto o bastante para fechar um anel.',
    impactos: 'Vem do petróleo, misturado com os irmãos meta e para, e separá-los dá trabalho, porque fervem quase juntos.',
    cuidados: 'Dá dor de cabeça e tontura e pega fogo. Só com ventilação.',
    fontes: [wiki('O-Xylene'), wiki('Xylene')]
  },
  'p-xileno': {
    quem: 'É um dos três xilenos, separados pela primeira vez do alcatrão de madeira, em 1850, por Auguste Cahours.',
    usos: 'É a matéria-prima do PET: das garrafas e do poliéster das roupas.',
    porque: 'Os CH₃ estão em pontas opostas do anel, a posição para. A molécula é simétrica e se empilha bem, e por isso congela a 13 graus. Os irmãos só congelam bem abaixo de zero, e assim dá para separá-lo.',
    impactos: 'Quase todo vem do petróleo.',
    cuidados: 'Dá dor de cabeça e tontura e pega fogo. Só com ventilação.',
    fontes: [wiki('P-Xylene'), wiki('Xylene')]
  },
  pentano: {
    quem: 'É um dos componentes leves do petróleo e da gasolina.',
    usos: 'É ele que incha as bolinhas do isopor. Também move turbinas em usinas que aproveitam o calor da terra.',
    porque: 'Ferve a 36 graus, quase a temperatura do corpo. Preso na bolinha de plástico, vira gás com o vapor quente e a faz crescer dezenas de vezes.',
    impactos: 'Tomou o lugar dos CFC em muitas espumas: não ataca a camada de ozônio.',
    cuidados: 'Evapora depressa, e o vapor pega fogo com qualquer faísca.',
    fontes: [wiki('Pentane'), wiki('Polystyrene')]
  },
  perileno: {
    quem: 'É um hidrocarboneto de cinco anéis. A partir de 1912 surgiram corantes vermelhos e violeta feitos dele, e desde 1957 eles são também pigmento de tinta de artista.',
    usos: 'Dá origem a pigmentos vermelhos muito firmes, usados em pintura de carro, e à luz azul de algumas telas OLED.',
    porque: 'Os elétrons se espalham por todos os anéis. Ele absorve luz violeta e devolve luz azul: é fluorescente.',
    cuidados: 'Como outros hidrocarbonetos de muitos anéis, pede luvas e capela no laboratório.',
    fontes: [wiki('Perylene'), fonte('Museu de Belas Artes de Boston (CAMEO): corantes de perileno', 'https://cameo.mfa.org/wiki/Perylene_dye')]
  },
  propeno: {
    quem: 'John Williams Reynolds, aluno do químico August Wilhelm von Hofmann, o descobriu em 1850, entre os gases de um álcool aquecido até se desmanchar.',
    usos: 'Vira o polipropileno dos potes e das máscaras, o acrílico das tintas, a acetona e a espuma dos colchões.',
    porque: 'Tem a mesma ligação dupla do eteno, com um CH₃ a mais. Esse braço extra permite fazer um plástico que aguenta mais calor.',
    impactos: 'É o segundo produto mais importante da indústria petroquímica, atrás do eteno, e quase todo vem do petróleo.',
    cuidados: 'É um gás que pega fogo com facilidade e, em lugar fechado, toma o espaço do oxigênio.',
    fontes: [wiki('Propylene')]
  },
  tolueno: {
    quem: 'Foi separado do óleo de pinheiro em 1837, por Pierre-Joseph Pelletier e Filip Walter. O nome vem do bálsamo de Tolu, uma resina da Colômbia.',
    usos: 'Está na gasolina, em tintas, vernizes e colas, e vira espuma de colchão.',
    porque: 'É um anel de benzeno com um CH₃. Dissolve borracha, tinta e gordura e evapora depressa.',
    impactos: 'Tomou o lugar do benzeno em muitos usos, porque o corpo consegue quebrá-lo e eliminá-lo pela urina.',
    cuidados: 'Respirar cola para se drogar destrói o cérebro, a visão e a audição, e pode parar o coração. Use tinta e cola com janela aberta.',
    lei: 'No Brasil, o Estatuto da Criança e do Adolescente proíbe vender a menores de 18 anos produtos que possam causar dependência, mesmo por uso errado, como a cola de sapateiro. A Polícia Federal também controla a venda do tolueno.',
    fontes: [wiki('Toluene'), F.eca, F.policiaFederal]
  },
  'trans-but-2-eno': {
    quem: 'É um dos quatro butenos, gases que saem do refino do petróleo, e costuma vir misturado com o irmão cis.',
    usos: 'Tem os mesmos destinos do cis: gasolina de alta octanagem, borracha e propeno.',
    porque: 'Os dois CH₃ estão em lados opostos da ligação dupla e se atrapalham menos. Por isso a trans é a forma mais estável, e ferve perto de 0,9 grau.',
    cuidados: 'É um gás que pega fogo com facilidade.',
    fontes: [wiki('But-2-ene')]
  },

  // Outras inorgânicas

  'dissulfeto-carbono': {
    quem: 'Wilhelm August Lampadius o descobriu em 1796, na Alemanha, ao aquecer pirita com carvão úmido.',
    usos: 'Dissolve a celulose da madeira para fazer viscose, o tecido, e celofane.',
    porque: 'É pequeno, apolar e reage com a celulose, que assim se solta e pode ser puxada em fios. Depois ele sai, e sobra a celulose.',
    impactos: 'Boa parte se recupera, mas o que escapa cheira mal e intoxica quem trabalha perto.',
    cuidados: 'Pega fogo só de encostar em um cano quente. Respirado por anos, ataca os nervos e o cérebro: por volta de 1900, operários da borracha enlouqueciam por causa dele.',
    fontes: [wiki('Carbon disulfide')]
  },

  // Outras orgânicas

  acetaldeido: {
    quem: 'Carl Wilhelm Scheele o notou em 1774, e Justus von Liebig lhe deu o nome em 1835: aldeído vem de álcool sem hidrogênio.',
    usos: 'Já foi a principal matéria-prima do ácido acético. Hoje faz perfumes, corantes e resinas. Também aparece sozinho na fruta madura, no pão e no café.',
    porque: 'O grupo CHO na ponta reage com quase tudo.',
    impactos: 'Sai do cigarro, da queima de madeira e do escapamento de carro a álcool.',
    cuidados: 'Irrita olhos e pulmões. É ele que o corpo faz com o álcool da bebida e que causa parte da ressaca e do câncer ligado à bebida.',
    fontes: [wiki('Acetaldehyde'), F.iarc]
  },
  'acetato-etila': {
    quem: 'O conde de Lauraguais o fez em 1759, na França, a partir de álcool e vinagre.',
    usos: 'Removedor de esmalte sem acetona, colas, tintas e um dos jeitos de tirar a cafeína do café. Também dá parte do cheiro de frutas e vinhos.',
    porque: 'Dissolve tintas e resinas e evapora depressa. É um éster, a família dos cheiros de fruta.',
    impactos: 'É um dos solventes menos agressivos: a água e as bactérias o desmancham em álcool e vinagre.',
    cuidados: 'Pega fogo com facilidade. O vapor em lugar fechado dá tontura.',
    lei: 'No Brasil, a Polícia Federal controla a venda de grandes quantidades.',
    fontes: [wiki('Ethyl acetate'), F.policiaFederal]
  },
  'acido-estearico': {
    quem: 'O francês Michel-Eugène Chevreul o separou do sebo no começo do século XIX. Com ele vieram velas melhores que as de sebo.',
    usos: 'Velas, sabão, cremes, giz de cera e pneus.',
    porque: 'São 18 carbonos em linha reta, sem nenhuma dobra. As moléculas se encostam bem, e por isso ele é sólido até 69 graus, enquanto o ácido oleico, que tem uma dobra, é líquido.',
    impactos: 'Vem do sebo do boi ou do óleo de palma. Quando a palma toma o lugar da floresta, o custo ambiental é alto.',
    cuidados: 'Não é tóxico: há ácido esteárico no chocolate e na carne.',
    fontes: [wiki('Stearic acid'), wiki('Michel Eugène Chevreul'), wiki('Candle')]
  },
  'acido-maleico': {
    quem: 'O nome vem do ácido málico, o da maçã (malum, em latim): aquecido, ele perde água e vira ácido maleico.',
    usos: 'Vira anidrido maleico, base da resina das piscinas, dos barcos e das caixas-d’água de fibra de vidro.',
    porque: 'Os dois grupos ácidos estão do mesmo lado da ligação dupla e se tocam. Por isso ele derrete a 135 graus e se dissolve bem em água. No irmão trans, o ácido fumárico, que está no nosso corpo, é o contrário.',
    cuidados: 'Irrita a pele, os olhos e a garganta de quem o manuseia em pó.',
    fontes: [wiki('Maleic acid')]
  },
  butanona: {
    quem: 'É irmã maior da acetona, com um carbono a mais, e a indústria a chama de MEK, sigla do nome em inglês.',
    usos: 'Tintas, vernizes, couro sintético, cola de PVC e tinta de impressora de validade, aquela que marca a data nas embalagens.',
    porque: 'Dissolve plásticos e resinas e evapora um pouco mais devagar que a acetona, o que dá tempo de espalhar a tinta.',
    impactos: 'O vapor ajuda a formar ozônio perto do chão, mas as bactérias a desmancham bem.',
    cuidados: 'Pega fogo com facilidade e irrita olhos e nariz.',
    lei: 'No Brasil, a Polícia Federal controla a venda.',
    fontes: [wiki('Butanone'), F.policiaFederal]
  },
  'cloreto-vinila': {
    quem: 'Justus von Liebig e o aluno Henri Victor Regnault o fizeram em 1835, na Alemanha.',
    usos: 'Praticamente só serve para uma coisa: fazer PVC, o plástico dos canos.',
    porque: 'É um eteno com um cloro no lugar de um hidrogênio. A ligação dupla se abre, e as moléculas se enfileiram.',
    impactos: 'Em fevereiro de 2023, um trem com cinco vagões dele descarrilou em East Palestine, nos Estados Unidos. A carga foi queimada de propósito, por medo de explosão, e cerca de 2 mil moradores tiveram de sair de casa. A investigação concluiu depois que a queima não era necessária.',
    cuidados: 'Causa um câncer raro do fígado e está no grupo 1 da agência de câncer da OMS. As fábricas o usam em circuito fechado desde que isso foi descoberto, nos anos 1970.',
    fontes: [wiki('Vinyl chloride'), F.iarc, wiki('2023 Ohio train derailment'), fonte('Agência de segurança dos transportes dos Estados Unidos (NTSB): a investigação do acidente (2024)', 'https://www.ntsb.gov/investigations/Pages/RRD23MR005.aspx')]
  },
  dietilenoglicol: {
    quem: 'É um subproduto da fábrica de etilenoglicol: duas moléculas dele, emendadas por um oxigênio.',
    usos: 'Resinas, fluido de freio, tintas e a secagem do gás natural.',
    porque: 'É líquido, doce, sem cheiro e gosta de água. Parece glicerol, e aí mora o perigo.',
    impactos: 'Em 1937, nos Estados Unidos, um xarope feito com ele matou mais de 100 pessoas, muitas delas crianças. O escândalo criou a lei que obriga a testar o remédio antes de vender.',
    cuidados: 'Destrói os rins. No Brasil, em janeiro de 2020, foi achado em cervejas da Backer, de Belo Horizonte: dez pessoas morreram e outras ficaram com sequelas graves.',
    fontes: [wiki('Diethylene glycol'), wiki('Elixir sulfanilamide'), F.backer]
  },
  sds: {
    quem: 'É da família dos primeiros detergentes sintéticos, feitos de álcool tirado de gordura. Eles chegaram às lojas da Alemanha em 1932.',
    usos: 'Pasta de dente, xampu, sabonete líquido e detergente. No rótulo aparece como sodium lauryl sulfate.',
    porque: 'Uma ponta gosta de água, e a cauda de 12 carbonos gosta de gordura. As moléculas cercam a gordura com as caudas para dentro, e a água leva tudo.',
    impactos: 'É feito com óleo de coco ou de palma e é bem comido por bactérias. Antes de ser tratado, faz mal aos peixes.',
    cuidados: 'Pode irritar pele sensível. A corrente que diz que ele causa câncer é falsa.',
    fontes: [wiki('Sodium dodecyl sulfate'), wiki('Detergent'), artigo('segurança do lauril sulfato de sódio (2015)', '10.4137/EHI.S31765')]
  },
  edta: {
    quem: 'O químico Ferdinand Münz o descreveu em 1935, na Alemanha, à procura de um substituto para o ácido cítrico na tinturaria.',
    usos: 'Xampu, sabão, papel, maionese e o tubo de tampa roxa do exame de sangue.',
    porque: 'Tem seis pontos que agarram o mesmo átomo de metal, como uma mão fechada. Sem cálcio e ferro soltos, o sabão espuma, a comida não estraga e o sangue não coagula.',
    impactos: 'Demora a se desmanchar nos rios e pode soltar metais que estavam presos na lama.',
    cuidados: 'Na quantidade dos produtos, é seguro. O uso como remédio está no Contexto Medicinal.',
    fontes: [wiki('Ethylenediaminetetraacetic acid')]
  },
  etilenoglicol: {
    quem: 'O francês Charles Adolphe Wurtz o fez em 1856.',
    usos: 'É o aditivo do radiador do carro e metade da receita do PET, das garrafas e do poliéster.',
    porque: 'Os dois OH se agarram à água e atrapalham a formação do gelo. A mistura também demora mais a ferver.',
    impactos: 'Desmancha-se em poucas semanas na água e no solo, mas gasta o oxigênio do rio.',
    cuidados: 'É muito venenoso e tem gosto doce, o que atrai crianças e cachorros. Guarde fechado, no alto, e limpe na hora o que pingar do carro.',
    fontes: [wiki('Ethylene glycol')]
  },
  fenol: {
    quem: 'Friedlieb Ferdinand Runge o tirou do alcatrão de carvão em 1834, na Alemanha.',
    usos: 'Vira policarbonato, resina de compensado e fórmica, náilon e remédios como o ácido acetilsalicílico.',
    porque: 'O OH preso ao anel o torna um ácido fraco e deixa o anel pronto para reagir. Com formaldeído, forma a baquelite.',
    impactos: 'Vem do benzeno. Na água, mesmo em pouca quantidade, dá gosto ruim e mata peixes.',
    cuidados: 'Queima a pele e entra no corpo por ela, sem doer na hora, porque adormece o local. Só com luvas e óculos. O uso na pele está no Contexto Medicinal.',
    fontes: [wiki('Phenol')]
  },
  formaldeido: {
    quem: 'O russo Aleksandr Butlerov o notou em 1859. Depois, o alemão August Wilhelm von Hofmann o fez passando vapor de metanol e ar por platina quente, e as fábricas de hoje ainda seguem essa ideia.',
    usos: 'Cola do MDF e do compensado, fórmica, espuma isolante e tecidos que não amassam.',
    porque: 'É o menor dos aldeídos e reage com quase tudo: une fenol, ureia ou melamina em uma rede dura.',
    impactos: 'Móvel novo solta um pouco dele por meses. Por isso existem chapas de baixa emissão, com a marca E1.',
    cuidados: 'Arde nos olhos e no nariz e está no grupo 1 da agência de câncer da OMS. Deixe móvel novo em lugar arejado. O uso em alisante de cabelo está no Contexto Medicinal.',
    fontes: [wiki('Formaldehyde'), F.iarc]
  },
  furano: {
    quem: 'O nome vem do latim furfur, farelo: ele nasce do furfural, tirado do farelo e do sabugo de milho. Heinrich Limpricht o fez em 1870.',
    usos: 'Vira tetra-hidrofurano, um solvente, e entra em remédios e agrotóxicos.',
    porque: 'O oxigênio do anel divide elétrons com os quatro carbonos, e o anel fica aromático, como o benzeno, só que mais fácil de reagir.',
    impactos: 'Pode vir de planta: o bagaço da cana também dá furfural.',
    cuidados: 'Ferve a 31 graus e pega fogo. Forma-se um pouco no café torrado e em comida enlatada, e é possível causa de câncer.',
    fontes: [wiki('Furan'), F.iarc]
  },
  glicerol: {
    quem: 'O sueco Carl Wilhelm Scheele o descobriu em 1779, ao aquecer azeite com óxido de chumbo, e o chamou de "princípio doce das gorduras".',
    usos: 'Sabonetes, cremes, pasta de dente, tintas e cápsulas de remédio.',
    porque: 'Os três OH puxam água do ar e a seguram. Por isso hidrata a pele e não deixa a pasta secar.',
    impactos: 'Cada 100 quilos de biodiesel deixam cerca de 10 de glicerol. Sobra tanto que pesquisadores procuram usos novos para ele.',
    cuidados: 'É dos produtos mais seguros da indústria. O perigo é a falsificação: já houve xarope feito com dietilenoglicol no lugar dele, e muita gente morreu.',
    fontes: [wiki('Glycerol'), wiki('Diethylene glycol'), F.glicerolHistoria]
  },
  metilamina: {
    quem: 'O francês Charles Adolphe Wurtz a fez em 1849. É a mais simples das aminas orgânicas.',
    usos: 'Vira agrotóxicos, remédios, solventes e produtos para limpar gás.',
    porque: 'É uma amônia com um CH₃ no lugar de um hidrogênio: também é base e também se dissolve em água.',
    impactos: 'Aparece sozinha quando peixe e carne apodrecem. É parte daquele cheiro.',
    cuidados: 'Gás que pega fogo e irrita olhos e pulmões.',
    lei: 'No Brasil, a venda é controlada pela Polícia Federal.',
    fontes: [wiki('Methylamine'), F.policiaFederal]
  },
  nitrobenzeno: {
    quem: 'O alemão Eilhard Mitscherlich o fez em 1834.',
    usos: 'Quase todo vira anilina, que vai para espumas de colchão, corantes e remédios. No século XIX, perfumava sabonete barato, porque cheira a amêndoa.',
    porque: 'O grupo NO₂ é fácil de trocar por NH₂, e é assim que nasce a anilina.',
    impactos: 'Em 2005, a explosão de uma fábrica em Jilin, na China, jogou cerca de 100 toneladas de benzeno e nitrobenzeno no rio Songhua. A cidade de Harbin ficou dias sem água.',
    cuidados: 'Entra pela pele e pelo ar, impede o sangue de levar oxigênio e é possível causa de câncer.',
    fontes: [wiki('Nitrobenzene'), F.iarc, F.nitrobenzenoHistoria, wiki('2005 Jilin chemical plant explosions')]
  },
  isopropanol: {
    quem: 'Em 1920, a Standard Oil, nos Estados Unidos, começou a fazê-lo com propeno. É tido como o primeiro produto da indústria petroquímica.',
    usos: 'Limpa placas eletrônicas, lentes e telas, e entra em tintas, cosméticos e lenços umedecidos.',
    porque: 'Dissolve gordura, mistura-se com água e evapora sem deixar resto, e por isso não estraga o circuito.',
    impactos: 'Desmancha-se depressa no ar e na água.',
    cuidados: 'Pega fogo com chama fraca. É mais tóxico que o álcool comum: nunca se bebe.',
    fontes: [wiki('Isopropyl alcohol'), fonte('AFPM (refinarias dos Estados Unidos): 170 anos de história', 'https://afpm.org/newsroom/blog/refining-and-petrochemical-industries-170-years-innovation')]
  },
  propanona: {
    quem: 'Os alquimistas já a tiravam do acetato de chumbo aquecido. Hoje sai da mesma fábrica que faz o fenol.',
    usos: 'Removedor de esmalte, limpeza de peças e laboratórios, tintas e a matéria-prima do acrílico.',
    porque: 'Tem um lado que gosta de água, o C=O, e dois que gostam de gordura, os CH₃. Por isso se mistura com água e também dissolve esmalte e plástico.',
    impactos: 'É pouco tóxica e se desmancha em poucos dias no ar e no solo. O nosso corpo também a produz: em jejum ou em diabetes sem controle, o hálito cheira a ela.',
    cuidados: 'Pega fogo com muita facilidade: nada de esmalte perto de chama. Resseca a pele e derrete isopor e alguns tecidos.',
    lei: 'No Brasil, a Polícia Federal controla a venda de grandes quantidades.',
    fontes: [wiki('Acetone'), F.policiaFederal]
  },
  thf: {
    quem: 'Vem do furano com quatro hidrogênios a mais, e daí o nome tetra-hidrofurano. Hoje é feito com matéria-prima do petróleo.',
    usos: 'A maior parte vira elastano, a fibra que estica nas roupas de ginástica. Também é solvente de cola e tinta de PVC.',
    porque: 'O oxigênio do anel gosta de água, e os carbonos, de gordura. Por isso dissolve coisas muito diferentes.',
    impactos: 'Mistura-se com a água e se espalha com ela se vazar.',
    cuidados: 'Pega fogo com facilidade. Frasco velho, aberto há muito tempo, forma peróxidos que podem explodir: por isso leva a data de abertura.',
    fontes: [wiki('Tetrahydrofuran')]
  },

  // Óxidos

  'dioxido-silicio': {
    quem: 'É a areia, o quartzo e a ametista. Egípcios e mesopotâmicos já faziam vidro com ele há mais de 4 mil anos.',
    usos: 'Vidro, concreto, azulejo, fibra óptica da internet, os saquinhos de sílica gel que vêm na caixa de sapato e o silício dos chips.',
    porque: 'Cada silício se liga a quatro oxigênios, e cada oxigênio, a dois silícios: é uma rede sem fim, e não uma molécula solta. Por isso é duro e só derrete acima de 1.700 graus. A página mostra um pedacinho dela.',
    impactos: 'Vidro pode ser derretido e refeito para sempre, sem perder qualidade. Já a areia de construção, tirada demais, destrói rios e praias.',
    cuidados: 'Na praia não faz mal. O pó fino, de quem corta pedra ou usa jato de areia, cicatriza os pulmões: é a silicose, que não tem cura. Está no grupo 1 da agência de câncer da OMS.',
    lei: 'No Brasil, o jato de areia, seca ou úmida, é proibido por causa da silicose (Portaria 99, de 2004).',
    fontes: [wiki('Silicon dioxide'), wiki('Silicosis'), F.jatoAreia, F.iarc]
  },
  'dioxido-titanio': {
    quem: 'William Gregor descobriu o titânio em 1791, em uma areia escura da Inglaterra. O pigmento branco só começou a ser fabricado em massa em 1916.',
    usos: 'É o branco da tinta de parede, do papel, do plástico, da pasta de dente e do protetor solar.',
    porque: 'Desvia a luz mais que qualquer outro pó branco comum, até mais que o diamante. Na pele, barra o ultravioleta. E, com luz, quebra sujeira: há vidro de prédio que se limpa sozinho por causa dele.',
    impactos: 'Substituiu o branco de chumbo, que envenenava pintores e crianças. São mais de 4 milhões de toneladas por ano.',
    cuidados: 'Na pele, não faz mal. O pó respirado é possível causa de câncer, e isso importa para quem trabalha na fábrica. Sobre o uso em comida, veja o Contexto Alimentar.',
    fontes: [wiki('Titanium dioxide'), wiki('Titanium'), F.iarc]
  },
  'oxido-aluminio': {
    quem: 'É a alumina, tirada da bauxita. Em 1886, o americano Charles Hall e o francês Paul Héroult, cada um por si, acharam o jeito de tirar dela o alumínio com eletricidade. Tinham os dois 22 anos.',
    usos: 'Vira o alumínio das latas e dos aviões. Pura, faz lixas, velas de carro e coletes. Com um pouco de cromo é rubi, e com ferro e titânio, safira.',
    porque: 'Os íons Al³⁺ e O²⁻ têm carga alta e se atraem com muita força: por isso é tão dura e derrete acima de 2 mil graus. Uma camada fina dela protege a lata da corrosão.',
    impactos: 'Cada tonelada deixa mais de uma tonelada de lama vermelha, que precisa ficar em barragem. Reciclar a lata gasta só 5% da energia de fazer uma nova.',
    cuidados: 'O pó da lixa pede máscara.',
    fontes: [wiki('Aluminium oxide'), wiki('Hall–Héroult process'), wiki('Red mud'), wiki('Aluminium recycling')]
  },

  // Polímeros

  amido: {
    quem: 'Os egípcios já colavam folhas de papiro com amido, e os romanos o usavam em cremes e no cabelo.',
    usos: 'Metade ou mais do que não vai para a comida vai para o papel: cola o papelão ondulado e dá firmeza à folha. Também engoma roupa e vira plástico que apodrece.',
    porque: 'Aquecido com água, o grão incha, estoura e solta as correntes de glicose, que prendem a água e formam a cola.',
    impactos: 'É renovável, mas disputa espaço com a comida. O plástico de amido só apodrece bem em composteira, e não jogado na rua.',
    cuidados: 'Amido em pó, solto no ar perto de fogo, pode explodir: já houve acidentes em silos e fábricas.',
    fontes: [wiki('Starch'), wiki('Dust explosion')]
  },
  baquelite: {
    quem: 'O belga Leo Baekeland a criou em 1907, em Nova York. Procurava um substituto para a goma-laca, uma resina tirada de insetos. Foi o primeiro plástico totalmente sintético.',
    usos: 'Fez telefones, rádios, tomadas, botões e joias. Hoje, parentes dela estão em cabos de panela, bolas de bilhar, interruptores e pastilhas de freio.',
    porque: 'Os anéis de fenol se ligam em todas as direções e formam uma rede só, como se a peça inteira fosse uma única molécula. Por isso não derrete: depois de moldada, fica assim para sempre.',
    impactos: 'Pelo mesmo motivo, não dá para derreter e reciclar. Mas durou: muito telefone preto dos anos 1930 ainda funciona.',
    cuidados: 'Peças antigas podem ter amianto na massa: não lixe nem serre.',
    fontes: [wiki('Bakelite')]
  },
  'borracha-natural': {
    quem: 'Povos do México e da América Central já faziam bolas de látex há mais de 3 mil anos. Em 1839, nos Estados Unidos, Charles Goodyear descobriu que aquecer a borracha com enxofre a deixa firme e elástica: é a vulcanização.',
    usos: 'Pneus de avião e caminhão, luvas, balões, elásticos, solas e preservativos.',
    porque: 'Todas as ligações duplas são cis, e a corrente fica dobrada como uma mola solta. Ao puxar, ela se estica, e ao soltar, volta. O enxofre prende uma corrente à outra, para elas não escorregarem.',
    impactos: 'Vem de uma árvore, a seringueira, e o seringal pode conviver com a floresta. Pneu usado não apodrece: vira asfalto, tapete e combustível de fábrica de cimento.',
    cuidados: 'Quem tem alergia ao látex precisa de luva de outro material e deve avisar o médico e o dentista.',
    fontes: [wiki('Natural rubber'), wiki('Vulcanization')]
  },
  celulose: {
    quem: 'O francês Anselme Payen a separou das plantas em 1838. Mas a humanidade a usa há milhares de anos, no algodão, no linho e no papel.',
    usos: 'Papel, papelão, algodão, celofane, viscose, fraldas e a película de comprimidos.',
    porque: 'São glicoses em fila, uma virada em relação à outra. A corrente sai reta e se prende às vizinhas por ligações de hidrogênio, o que faz fibras fortes. No amido, a mesma glicose se liga de outro jeito, e a corrente enrola.',
    impactos: 'É o polímero orgânico mais abundante do planeta. Apodrece e se recicla: o papel aguenta voltar à fábrica várias vezes. O custo está na água e na área de eucalipto e pinus.',
    cuidados: 'Papel engordurado, como o da pizza, atrapalha a reciclagem.',
    fontes: [wiki('Cellulose')]
  },
  kevlar: {
    quem: 'Stephanie Kwolek o criou na DuPont, nos Estados Unidos, em 1965. A solução saiu turva e rala, e o técnico não queria fiar aquilo, com medo de entupir a máquina. Ela insistiu, e saiu uma fibra que não arrebentava.',
    usos: 'Coletes à prova de bala, pneus, cabos, freios, luvas de proteção, canoas e raquetes.',
    porque: 'As moléculas são retas como varetas, por causa dos anéis de benzeno, e se alinham no fio. Entre elas, ligações de hidrogênio seguram tudo. Com o mesmo peso, aguenta cinco vezes mais que o aço.',
    impactos: 'É difícil de reciclar, porque não derrete. Colete velho costuma ser desfiado e vira pastilha de freio.',
    cuidados: 'O sol o enfraquece, e por isso o colete vem dentro de uma capa.',
    fontes: [wiki('Kevlar'), wiki('Stephanie Kwolek')]
  },
  'nylon-66': {
    quem: 'Foi feito em 28 de fevereiro de 1935 na DuPont, nos Estados Unidos, pela equipe de Wallace Carothers. É a primeira fibra totalmente sintética de sucesso.',
    usos: 'Estreou nas cerdas da escova de dentes, em 1938, e virou febre nas meias femininas, em 1940. Hoje está em engrenagens, cordas, airbags, tapetes e zíperes.',
    porque: 'Os grupos amida de uma corrente se prendem aos da corrente vizinha por ligações de hidrogênio, como um zíper. Por isso o fio é fino e forte. O 66 vem dos dois pedaços de que é feito, cada um com 6 carbonos.',
    impactos: 'Não apodrece: rede de pesca perdida continua pescando sozinha por anos. Já existe quem recolha essas redes para fazer fio novo.',
    cuidados: 'Derrete e gruda na pele quando pega fogo.',
    fontes: [wiki('Nylon'), wiki('Nylon 66')]
  },
  neopreno: {
    quem: 'Foi criado na DuPont, nos Estados Unidos, em 1930, pela equipe de Wallace Carothers, a partir de pesquisas do padre e químico Julius Nieuwland. Foi uma das primeiras borrachas sintéticas de sucesso.',
    usos: 'Roupa de mergulho, joelheira, mangueira, correia, cola de contato e apoio de ponte.',
    porque: 'É parecido com a borracha natural, mas com um cloro no lugar do CH₃. O cloro protege a ligação dupla, e a borracha aguenta melhor o óleo, o sol e o fogo. Na roupa de mergulho, são as bolhas de gás presas nela que seguram o calor do corpo.',
    impactos: 'Como toda borracha vulcanizada, não derrete, e é difícil de reciclar. O cloropreno, de que é feito, é suspeito de causar câncer. Em 2023 o governo dos Estados Unidos processou a fábrica de LaPlace por soltá-lo no ar e, em 2025, desistiu do processo.',
    cuidados: 'Pode dar alergia na pele, por causa dos produtos usados para vulcanizar.',
    fontes: [wiki('Neoprene'), F.neoprenoJustica, F.neoprenoDesistencia]
  },
  pla: {
    quem: 'Wallace Carothers, o mesmo do náilon, o descobriu na DuPont há cerca de cem anos, mas saía tão caro que só servia para pontos de cirurgia. Nos anos 1990, a empresa americana Cargill aprendeu a fazê-lo barato, com milho.',
    usos: 'É o fio mais comum das impressoras 3D, inclusive para peças como as deste site. Também faz copos, bandejas e fios de sutura.',
    porque: 'Vem do ácido láctico, o mesmo do iogurte, que as bactérias fazem a partir do açúcar. Amolece perto dos 60 graus, e isso facilita imprimir.',
    impactos: 'Vem de planta, mas não some na natureza em pouco tempo: precisa de composteira industrial, quente e úmida. No mar, dura como os outros plásticos.',
    cuidados: 'Peça de PLA esquecida no carro ao sol entorta. Imprima em lugar ventilado.',
    fontes: [wiki('Polylactic acid'), F.plaHistoria]
  },
  poliacetileno: {
    quem: 'Giulio Natta fez o pó preto em 1958. Nos anos 1970, no laboratório de Hideki Shirakawa, no Japão, um erro na quantidade de catalisador deu um filme prateado, com cara de metal. Com Alan Heeger e Alan MacDiarmid, ele descobriu em 1977 que um pouco de iodo o faz conduzir eletricidade.',
    usos: 'Quase nenhum, porque o ar o estraga. Mas abriu o caminho para plásticos que conduzem e acendem, como os das telas OLED.',
    porque: 'As ligações simples e duplas se alternam por toda a corrente. O iodo tira alguns elétrons, e os que ficam conseguem andar por ela, como em um fio.',
    impactos: 'Não chegou a ser produzido em massa.',
    cuidados: 'Reage com o oxigênio do ar e perde a condução.',
    fontes: [wiki('Polyacetylene'), wiki('Conductive polymer'), fonte('Prêmio Nobel: Química, 2000', 'https://www.nobelprize.org/prizes/chemistry/2000/popular-information/')]
  },
  poliacrilonitrila: {
    quem: 'Foi feita pela primeira vez em 1930, na Alemanha, por Hans Fikentscher e Claus Heuck. Ficou de lado, porque não derretia nem se dissolvia, até acharem um solvente. A DuPont lançou a fibra com o nome Orlon.',
    usos: 'É a lã acrílica de blusas e cobertores. E quase toda a fibra de carbono dos aviões, das bicicletas e dos carros de corrida começa como um fio dela.',
    porque: 'Aquecidos com cuidado, os grupos CN de unidades vizinhas dão as mãos e formam anéis. Com mais calor, tudo o que não é carbono vai embora, e sobra uma fibra leve e mais forte que o aço.',
    impactos: 'A blusa de acrílico solta fibrinhas na lavagem. A fibra de carbono dura muito, mas reciclá-la ainda é caro.',
    cuidados: 'Queima com facilidade, e a fumaça tem cianeto de hidrogênio. Não seque blusa de acrílico perto do fogo.',
    fontes: [wiki('Polyacrylonitrile'), wiki('Carbon fibers')]
  },
  policarbonato: {
    quem: 'Alfred Einhorn o viu pela primeira vez em 1898, na Alemanha, mas, depois de 30 anos de pesquisa, o material foi deixado de lado. Em 1953, Hermann Schnell, na Bayer, e Daniel Fox, na General Electric, chegaram a ele com uma semana de diferença, cada um por conta própria.',
    usos: 'Lentes de óculos, faróis, CDs e DVDs, capacetes, escudos da polícia, coberturas transparentes e galões de água.',
    porque: 'É transparente como vidro e difícil de quebrar: a corrente dobra e absorve a pancada em vez de rachar.',
    impactos: 'Leva o símbolo 7, o dos "outros". É feito com bisfenol A, o BPA, que imita um pouco o hormônio feminino e pode passar para a comida quando o plástico envelhece ou esquenta.',
    cuidados: 'Risca com facilidade. Não esquente comida em pote antigo e riscado de policarbonato.',
    lei: 'No Brasil, a Anvisa proíbe bisfenol A em mamadeiras e em utensílios para alimentar crianças de até 3 anos. A Lei 15.566, de 2026, proíbe também vender mamadeira, bico e chupeta com ele a partir de junho de 2027.',
    fontes: [wiki('Polycarbonate'), wiki('Bisphenol A'), F.bisfenol, fonte('Lei 15.566/2026 (bisfenol A em mamadeiras e chupetas)', 'https://www.lex.com.br/lei-no-15-566-de-3-de-dezembro-de-2026/')]
  },
  pvc: {
    quem: 'Em 1872, o alemão Eugen Baumann deixou um frasco de cloreto de vinila guardado por quatro semanas e achou nele um sólido branco. Era duro e quebradiço, e as primeiras tentativas de fazer produtos com ele falharam. Em 1926, o americano Waldo Semon misturou aditivos e o deixou flexível.',
    usos: 'Canos de água e esgoto, que levam metade da produção mundial, forros, janelas, fios elétricos, pisos, discos de vinil e bolsas de sangue.',
    porque: 'Cerca de 57% da massa dele é cloro. Sem aditivo, é duro como cano. Com plastificante, que entra entre as correntes e as deixa deslizar, vira cortina e mangueira.',
    impactos: 'Recicla-se, com o símbolo 3, mas longe dos outros plásticos, porque o cloro estraga a mistura. Queimado, solta cloreto de hidrogênio, que irrita os pulmões.',
    cuidados: 'Alguns plastificantes, os ftalatos, passam aos poucos para fora do plástico, e os mais arriscados estão sendo abandonados. Nunca queime PVC. O gás de que ele é feito, o cloreto de vinila, causa câncer, e é problema de quem trabalha na fábrica, não de quem usa o cano.',
    fontes: [wiki('Polyvinyl chloride')]
  },
  poliestireno: {
    quem: 'Em 1839, em Berlim, o farmacêutico Eduard Simon destilou a resina de uma árvore e viu o líquido virar geleia ao ficar guardado. Quase cem anos depois, a alemã IG Farben começou a fabricá-lo.',
    usos: 'Copos descartáveis, talheres, caixas de CD, potes de iogurte e, cheio de ar, o isopor.',
    porque: 'Os anéis de benzeno pendurados na corrente são grandes e travam o movimento: ele fica duro, transparente e quebradiço. No isopor, mais de 95% do volume é ar, e ar parado isola bem o calor.',
    impactos: 'É reciclável, com o símbolo 6, mas é leve e ocupa muito espaço, e pouca gente recolhe. O isopor quebra em bolinhas que o vento leva e que peixes e tartarugas engolem.',
    cuidados: 'Acetona e gasolina dissolvem o isopor. Ele pega fogo com fumaça preta e densa.',
    fontes: [wiki('Polystyrene')]
  },
  polietileno: {
    quem: 'Nasceu por acaso duas vezes. Em 1898, Hans von Pechmann o fez sem querer, ao estudar outra substância. Em 1933, na empresa inglesa ICI, Eric Fawcett e Reginald Gibson espremeram eteno sob pressão enorme e encontraram uma cera branca.',
    usos: 'É o plástico mais comum: sacolas, filmes, garrafas de leite, baldes, canos e até próteses de quadril. Na Segunda Guerra, isolou os cabos dos radares.',
    porque: 'É uma fila enorme de CH₂. Quando as correntes são retas, encaixam-se bem, e o plástico fica rígido (PEAD, símbolo 2). Quando têm ramos, ficam frouxas, e o plástico fica macio (PEBD, símbolo 4).',
    impactos: 'São mais de 100 milhões de toneladas por ano, perto de um terço de todos os plásticos. Quase não se desmancha na natureza. Em Triunfo, no Rio Grande do Sul, a Braskem faz polietileno com etanol de cana: o carbono dele veio do ar, mas a sacola é igual às outras e também precisa ser reciclada.',
    cuidados: 'Amolece perto dos 110 graus. Sacola não é brinquedo: pode sufocar crianças pequenas.',
    fontes: [wiki('Polyethylene'), F.braskem]
  },
  peg: {
    quem: 'O português Agostinho Vicente Lourenço e o francês Charles Adolphe Wurtz fizeram os primeiros, cada um por si, em 1859.',
    usos: 'Creme dental, xampu, pomadas, lubrificantes, tintas e a massa que gruda em muitos comprimidos.',
    porque: 'A cada dois carbonos há um oxigênio, que segura a água por ligação de hidrogênio. Por isso se dissolve em água, coisa rara entre plásticos.',
    impactos: 'Dissolvido, vai para o esgoto, e os mais curtos são comidos por bactérias.',
    cuidados: 'É pouco tóxico, e há até remédio feito dele: veja o Contexto Medicinal.',
    fontes: [wiki('Polyethylene glycol')]
  },
  acrilico: {
    quem: 'O alemão Otto Röhm o pôs à venda em 1933 com o nome Plexiglas. Quase ao mesmo tempo, químicos ingleses da ICI chegaram ao Perspex.',
    usos: 'Lanternas de carro, aquários gigantes, placas, lentes, janelas de avião e a base de tintas acrílicas.',
    porque: 'As correntes ficam emboladas, sem formar cristais que desviem a luz, e por isso ele deixa passar mais luz que o vidro. Pesa metade e não estilhaça.',
    impactos: 'Leva o símbolo 7. Tem uma vantagem rara: aquecido, desfaz-se quase todo na molécula de que foi feito, e dá para fazer acrílico novo.',
    cuidados: 'Risca fácil e racha com álcool: limpe só com água e sabão. Pega fogo.',
    fontes: [wiki('Poly(methyl methacrylate)')]
  },
  polipropileno: {
    quem: 'Paul Hogan e Robert Banks o obtiveram em 1951, nos Estados Unidos, quando tentavam fazer gasolina. Em 1954, na Itália, Giulio Natta aprendeu a fazer as correntes todas iguais, e o plástico ficou firme. Natta e o alemão Karl Ziegler ganharam o Nobel de Química de 1963.',
    usos: 'Potes, tampas com dobradiça, baldes, caixas de bateria de carro, cordas e o tecido das máscaras cirúrgicas.',
    porque: 'Cada unidade tem um CH₃ pendurado. Com todos do mesmo lado, as correntes se enrolam e encaixam, e o plástico só derrete perto dos 160 graus. Por isso ele aguenta água fervente e esterilização.',
    impactos: 'É o segundo plástico mais fabricado, atrás do polietileno. É reciclável, com o símbolo 5, mas quase nada volta para a fábrica.',
    cuidados: 'O sol e o frio forte o deixam quebradiço. Cadeira de plástico velha, largada no quintal, pode quebrar de repente.',
    fontes: [wiki('Polypropylene'), F.nobel1963]
  },
  pet: {
    quem: 'Os ingleses John Rex Whinfield e James Tennant Dickson o patentearam em 1941, para fazer tecido. A garrafa veio em 1973, patenteada pelo americano Nathaniel Wyeth.',
    usos: 'Garrafas de refrigerante e água, potes, filmes e tecido: o poliéster das roupas é PET em fios.',
    porque: 'O anel de benzeno dá firmeza, e os grupos éster dão um pouco de jogo. Esticada enquanto está quente, a garrafa fica transparente e forte o bastante para segurar o gás do refrigerante.',
    impactos: 'Leva o símbolo 1. O Brasil reciclou 410 mil toneladas em 2024, que viraram embalagem nova, tecido e outros produtos. Lavar roupa de poliéster solta fibras minúsculas, que chegam aos rios.',
    cuidados: 'Garrafa vazia não é lugar de guardar produto de limpeza, porque alguém pode beber. Água muito quente deforma o plástico.',
    fontes: [wiki('Polyethylene terephthalate'), F.petReciclado]
  },
  teflon: {
    quem: 'Em 1938, nos Estados Unidos, Roy Plunkett abriu um cilindro de gás de geladeira que parecia vazio, mas pesava como cheio. Serrou o cilindro e achou um pó branco e escorregadio.',
    usos: 'Panelas, fita de encanador, fios, tecidos que respiram, próteses de vasos sanguíneos e peças que não podem emperrar.',
    porque: 'Os átomos de flúor cobrem a corrente de carbono como uma armadura e quase não se atraem por nada. É tão escorregadio que nem a lagartixa consegue subir nele.',
    impactos: 'Dura quase para sempre, e o lixo também. O problema maior é um ajudante da fabricação, o PFOA: veja o Contexto Ambiental.',
    cuidados: 'Não esqueça panela vazia no fogo alto e use colher de madeira ou de silicone.',
    fontes: [wiki('Polytetrafluoroethylene')]
  },
  silicone: {
    quem: 'O inglês Frederic Kipping estudou esses compostos e lhes deu o nome no começo do século XX, sem ver utilidade neles. Na década de 1940, empresas americanas os transformaram em produto.',
    usos: 'Formas de bolo, vedação de box e janela, xampu, chupetas, lentes de contato e capas de celular.',
    porque: 'O esqueleto não é de carbono: é silício e oxigênio, alternados, uma ligação forte e muito flexível. Os CH₃ em volta repelem a água. Por isso aguenta o forno e o congelador.',
    impactos: 'Dura muito e quase não polui, mas a reciclagem é rara.',
    cuidados: 'Silicone de vedação não é o mesmo da medicina e nunca pode ser posto no corpo: veja o Contexto Medicinal.',
    fontes: [wiki('Silicone'), wiki('Frederic Kipping'), fonte('Plastics Technology: história dos silicones', 'https://ptonline.com/articles/tracing-the-history-of-polymeric-materials-part-25----silicone')]
  }
};
