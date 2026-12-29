/** Contexto Alimentar: nutrientes, aromas e aditivos. Tópicos e parágrafo final em ../categorias.js. */
import { F, artigo, fonte, jecfa, wiki } from '../fontes';

export default {
  // Biomoléculas

  'acido-glutamico': {
    onde: 'Está naturalmente no tomate, nos queijos e nos caldos de carne. O sal dele, o glutamato monossódico, é vendido como realçador de sabor e entra em temperos prontos, sopas e salgadinhos.',
    funcao: 'Dá o umami, o quinto gosto, ao lado de doce, salgado, azedo e amargo: aquele sabor de caldo que enche a boca.',
    quem: 'O alemão Karl Heinrich Ritthausen o achou em 1866, no glúten do trigo. Em 1908 o japonês Kikunae Ikeda o tirou da alga kombu, percebeu que era ele o sabor do caldo e deu ao gosto o nome de umami. No ano seguinte o tempero já estava à venda.',
    corpo: 'A fama de dar dor de cabeça, a "síndrome do restaurante chinês", tem pouca prova. A revisão de 1995 feita para a agência americana concluiu que ele é seguro nas quantidades comuns, embora algumas pessoas possam reagir a 3 gramas ou mais de estômago vazio.',
    usos: 'Tem cerca de um terço do sódio do sal de cozinha, em peso. Hoje é feito por bactérias que fermentam melaço de cana ou de beterraba.',
    fontes: [wiki('Monosodium glutamate'), artigo('o que se sabe do glutamato monossódico (2019)', '10.1111/1541-4337.12448')]
  },
  cafeina: {
    onde: 'No café, no chá, no mate, no guaraná, no cacau, nos refrigerantes de cola e nos energéticos.',
    funcao: 'Dá um toque amargo e tira o sono. Na semente do guaraná, planta da Amazônia, há mais cafeína que no grão de café.',
    quem: 'O nome guaraná vem de warana, palavra dos Sateré-Mawé, povo da Amazônia que tem um mito sobre o nascimento da planta. A molécula foi isolada em 1819, por Friedlieb Runge, depois que o escritor Goethe lhe deu grãos de café para estudar.',
    corpo: 'A agência europeia EFSA não vê problema em até 400 miligramas por dia para adultos saudáveis, e uma xícara de café tem de 80 a 175. Para grávidas o limite é a metade, e crianças devem ficar bem abaixo disso. Quem tem problema de coração deve perguntar ao médico.',
    usos: 'Remédios para dor e para bebês prematuros: veja o Contexto Medicinal.',
    fontes: [wiki('Caffeine'), wiki('Guarana'), wiki('Friedlieb Ferdinand Runge'), artigo('cafeína em adultos, grávidas e crianças (2017)', '10.1016/j.fct.2017.04.002')]
  },
  capsaicina: {
    onde: 'Nas pimentas do gênero Capsicum, como malagueta, dedo-de-moça e habanero. O pimentão é do mesmo gênero e não arde.',
    funcao: 'Não é gosto, é sensação: ela liga na boca o sensor que avisa quando algo queima. Por isso a pimenta "esquenta" até um prato frio.',
    quem: 'Christian Bucholz a extraiu em 1816, e John Clough Thresh a purificou em 1876. A ardência é medida pela escala de Scoville.',
    corpo: 'Se ardeu demais, água ajuda pouco, porque a capsaicina não se dissolve bem nela. Leite funciona melhor, até o desnatado, talvez porque a proteína dele leve a capsaicina embora.',
    usos: 'Vira creme e adesivo contra dor de nervo e o spray de pimenta. Para a planta, é defesa: os mamíferos evitam a pimenta, e as aves, que não sentem o ardor, a comem.',
    fontes: [wiki('Capsaicin'), artigo('que bebida apaga o ardor da pimenta (2019)', '10.1016/j.physbeh.2019.05.018'), wiki('Bell pepper')]
  },
  fenilalanina: {
    onde: 'Em carne, ovo, leite, feijão e soja, como parte das proteínas, e no adoçante aspartame.',
    funcao: 'No aspartame, ela se junta a outro aminoácido, o ácido aspártico, e o par engana a língua: é cerca de 200 vezes mais doce que o açúcar.',
    quem: 'James Schlatter descobriu o aspartame por acaso, em 1965. Trabalhava em um remédio para úlcera, lambeu o dedo para pegar um papel e sentiu doce.',
    corpo: 'Para a maioria das pessoas é um aminoácido comum e necessário. Quem tem fenilcetonúria não consegue usá-la direito e precisa controlar, a vida toda, quanto come dela.',
    lei: 'O rótulo de produto com aspartame tem de avisar, em negrito: "Contém fenilalanina".',
    fontes: [wiki('Aspartame'), wiki('Phenylketonuria'), fonte('Anvisa: fenilalanina em alimentos', 'https://www.gov.br/anvisa/pt-br/assuntos/alimentos/fenilalanina'), fonte('Anvisa: RDC 727/2022, art. 26 (rótulos)', 'https://antigo.anvisa.gov.br/documents/10181/6503668/(1)RDC_727_2022_COMP.pdf/8167fbac-395a-4189-ab43-024e4d3aa667')]
  },
  frutose: {
    onde: 'Nas frutas, no mel e, ligada à glicose, no açúcar de mesa. Nos Estados Unidos, adoça refrigerantes como xarope de milho.',
    funcao: 'É o mais doce dos açúcares naturais: de 1,2 a 1,8 vez a doçura do açúcar comum. Também segura a umidade, e o bolo fica macio por mais tempo.',
    corpo: 'O problema é o excesso, sobretudo em bebida adoçada: pode favorecer obesidade e gordura alta no sangue. A Organização Mundial da Saúde pede menos açúcar de doces, refrigerantes, mel e sucos, mas não vê mal no das frutas frescas.',
    usos: 'Gelada, parece mais doce; quente, menos. Por isso funciona melhor no refresco que no café.',
    lei: 'Alimento com muito açúcar acrescentado leva na frente a lupa "alto em açúcares adicionados".',
    fontes: [wiki('Fructose'), F.lupa, F.acucarOms]
  },
  glicose: {
    onde: 'No mel, na uva e, em fila, no amido do pão, do arroz e da batata. O xarope de glicose está em balas e em muitos alimentos industrializados.',
    funcao: 'Adoça menos que o açúcar comum, segura a umidade, dá volume e deixa a comida mais macia.',
    corpo: 'É o combustível das células. Quanto mais depressa um alimento vira glicose no sangue, mais alto é o seu índice glicêmico.',
    usos: 'A levedura a come e solta gás carbônico e álcool: é assim que o pão cresce e a cerveja nasce.',
    lei: 'Alimento com muito açúcar acrescentado leva na frente a lupa "alto em açúcares adicionados".',
    fontes: [wiki('Glucose'), F.lupa, wiki('Glucose syrup'), wiki('Ethanol fermentation')]
  },
  lactose: {
    onde: 'No leite e em quase tudo que se faz com ele. Queijo e iogurte têm bem menos, porque as bactérias já comeram boa parte dela.',
    funcao: 'É pouco doce: tem de 20% a 40% da doçura do açúcar comum. No calor, o açúcar e as proteínas do leite reagem entre si e escurecem: é daí que vêm a cor e o sabor do doce de leite.',
    corpo: 'Quem tem pouca lactase não a digere bem e sente gases e barriga estufada. No leite "zero lactose", a enzima já a cortou em dois açúcares mais doces, e por isso ele parece mais doce.',
    usos: 'Dá corpo a comprimidos e alimenta as bactérias que fazem o queijo.',
    lei: 'O rótulo tem de dizer "contém lactose".',
    fontes: [wiki('Lactose'), F.lactose, wiki('Maillard reaction')]
  },
  sacarose: {
    onde: 'É o açúcar da cana e da beterraba: no açucareiro de casa, em refrigerantes, doces, pães e até em molhos.',
    funcao: 'Adoça, vira caramelo no calor, dá estrutura a bolos, balas e sorvetes e, em grande quantidade, ajuda a conservar.',
    corpo: 'Vira glicose e frutose no intestino. Em excesso, favorece cárie, obesidade e diabetes tipo 2. A Organização Mundial da Saúde recomenda que os açúcares de doces, bebidas, mel e sucos somem menos de um décimo da energia do dia.',
    usos: 'O caldo de cana fermentado vira cachaça e etanol. A história da cana, ligada à escravidão no Brasil, está no Contexto Histórico.',
    lei: 'Alimento com muito açúcar acrescentado leva na frente a lupa "alto em açúcares adicionados" (RDC 429/2020 da Anvisa).',
    fontes: [wiki('Sucrose'), F.lupa, F.acucarOms, wiki('Cachaça')]
  },
  'vitamina-c': {
    onde: 'Na acerola, no caju, na goiaba, na laranja e no pimentão. Também é aditivo: no rótulo, aparece como ácido ascórbico ou INS 300.',
    funcao: 'É antioxidante: reage com o oxigênio antes da comida, e a fruta em conserva demora mais a escurecer. No pão, melhora a farinha.',
    quem: 'O nome ascórbico quer dizer "contra o escorbuto", a doença que matava marinheiros sem fruta fresca.',
    corpo: 'Precisamos dela todo dia, porque o corpo não a fabrica nem a guarda por muito tempo. Junto com o feijão, ajuda a absorver o ferro.',
    usos: 'Escorbuto e pesquisa médica: veja o Contexto Medicinal.',
    fontes: [wiki('Vitamin C'), F.aditivosAnvisa, artigo('acerola, uma das frutas mais ricas em vitamina C (2026)', '10.3390/molecules31111792'), artigo('vitamina C no suco e no bagaço do caju (2022)', '10.1016/j.heliyon.2022.e09528')]
  },

  // Hidrocarbonetos

  betacaroteno: {
    onde: 'Na cenoura, na abóbora, na manga, na batata-doce laranja e no dendê. Também colore margarina, manteiga, sucos e bolos: no rótulo, é o INS 160a.',
    funcao: 'Dá cor, do amarelo ao laranja. A cadeia comprida de ligações duplas alternadas absorve a luz azul, e o que volta para os olhos é laranja.',
    quem: 'Heinrich Wackenroder o tirou da cenoura em 1831, e veio dela o nome.',
    corpo: 'Vira vitamina A, na medida do necessário. Um fio de óleo ajuda, porque ele só se dissolve em gordura, e cozinhar por alguns minutos também. Cenoura demais deixa a pele alaranjada, e passa.',
    usos: 'É da família dos carotenoides, que pintam a gema de amarelo e o flamingo de rosa. Os bichos quase não os fabricam: tiram da comida.',
    fontes: [wiki('Beta-Carotene'), wiki('Carotenoid'), wiki('Carotene'), artigo('o betacaroteno como fonte de vitamina A (2010)', '10.3945/jn.109.119024'), fonte('Scientific American: a cor da gema', 'https://www.scientificamerican.com/article/are-darker-egg-yolks-really-healthier/')]
  },
  limoneno: {
    onde: 'Na casca da laranja, do limão e da tangerina: é o óleo que espirra quando se descasca a fruta. A indústria de alimentos também o usa como aroma.',
    funcao: 'Dá o cheiro da casca e entra no do suco. Também disfarça o amargo de alguns remédios.',
    quem: 'O nome vem de limão. A principal fonte são as cascas que sobram das fábricas de suco de laranja.',
    corpo: 'Como aroma, o comitê de aditivos da FAO e da OMS não achou preciso fixar um limite. Na pele, porém, o óleo velho, já oxidado pelo ar, pode dar alergia.',
    usos: 'Tira graxa e cola: veja o Contexto Industrial.',
    fontes: [wiki('Limonene'), artigo('alergia a limoneno oxidado (2022)', '10.1111/cod.13980'), jecfa('limoneno', 558)]
  },

  // Outras inorgânicas

  cianeto: {
    onde: 'Na mandioca-brava, nas sementes de maçã, no caroço do pêssego e na amêndoa amarga, preso a uma molécula de açúcar.',
    funcao: 'Não é tempero, é defesa da planta: quando um bicho morde, a célula se rompe e solta ácido cianídrico.',
    quem: 'Foram povos indígenas que passaram a cultivar a mandioca, no Brasil, há milhares de anos. O preparo tira o veneno: ralar, espremer, deixar de molho e torrar. É assim que se fazem a farinha, o beiju e o tucupi bem cozido.',
    corpo: 'Mandioca-brava só se come depois desse preparo, e o caldo cru não se bebe. A mandioca de mesa, ou aipim, tem muito menos cianeto e se come cozida. Uma semente de maçã engolida inteira não faz mal.',
    usos: 'Extrair ouro e fazer plásticos: veja o Contexto Histórico.',
    fontes: [wiki('Cassava'), wiki('Cyanide'), fonte('Embrapa: cianeto na mandioca, na farinha e no tucupi', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/409608/1/Doc290.pdf'), fonte('Embrapa: do preparo da farinha ao cianeto', 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1056664/1/LVMandiocacap13.pdf')]
  },

  // Outras orgânicas

  'acetato-isoamila': {
    onde: 'É o cheiro da banana, e também o das balas e chicletes "sabor banana".',
    funcao: 'Só aroma: lembra banana e também pera.',
    corpo: 'Na quantidade usada em alimentos, o comitê de aditivos da FAO e da OMS não vê problema. O líquido puro pega fogo e irrita os olhos e a pele.',
    usos: 'É o alarme das abelhas: a que ferroa solta esse cheiro e chama as outras para o ataque. Fábricas o usam também para testar se a máscara de proteção está bem ajustada ao rosto: se a pessoa sente banana, há vazamento.',
    lei: 'A Polícia Federal só controla a exportação dele para a Bolívia, a Colômbia e o Peru.',
    fontes: [wiki('Isoamyl acetate'), F.policiaFederal, jecfa('acetato de isoamila', 174), fonte('PubChem: acetato de isoamila (perigos GHS)', 'https://pubchem.ncbi.nlm.nih.gov/compound/31276')]
  },
  'acido-acetico': {
    onde: 'No vinagre, que tem de 4% a 8% dele, e em picles, mostarda, ketchup e molhos.',
    funcao: 'Dá o azedo e conserva, porque quase nenhum micróbio perigoso cresce em meio tão ácido. No rótulo, é o INS 260.',
    quem: 'O vinagre aparece sozinho quando vinho ou cerveja ficam abertos: bactérias do ar transformam o álcool em ácido acético. A humanidade o faz de propósito há pelo menos 5 mil anos.',
    corpo: 'O corpo o usa como combustível. Vinagre puro, todo dia, gasta o esmalte dos dentes.',
    usos: 'Matéria-prima de cola, tecido e filme fotográfico: veja o Contexto Histórico.',
    fontes: [wiki('Acetic acid'), wiki('Vinegar'), artigo('vinagre e esmalte dos dentes, em laboratório (2014)', '10.7754/clin.lab.2013.130528')]
  },
  'acido-benzoico': {
    onde: 'Em refrigerantes, sucos, molhos e picles. No rótulo, aparece como INS 210 ou como benzoato de sódio, INS 211.',
    funcao: 'Impede que mofo e levedura cresçam. Só funciona em comida ácida, porque é na forma ácida que ele entra na célula do micróbio.',
    quem: 'Já era tirado da resina de benjoim no século XVI. Em 1832, Justus von Liebig e Friedrich Wöhler descobriram de que átomos ele é feito.',
    corpo: 'Sai pela urina, ligado a um aminoácido. Em bebidas com vitamina C, pode formar traços de benzeno, e por isso os fabricantes cuidam da fórmula.',
    usos: 'O mirtilo e o cranberry já nascem com ele, e por isso demoram a mofar.',
    fontes: [wiki('Benzoic acid'), F.aditivosAnvisa]
  },
  'acido-butanoico': {
    onde: 'Na manteiga e no queijo parmesão. É também o cheiro da manteiga rançosa.',
    funcao: 'Preso na gordura, não cheira. Quando a gordura estraga, ele se solta, e o nariz acusa na hora.',
    quem: 'O químico francês Michel Eugène Chevreul o achou na manteiga, no começo do século XIX. O nome vem de "butyrum", manteiga em latim.',
    corpo: 'As bactérias do intestino o fabricam quando comemos fibras, e ele é o principal alimento das células da parede do intestino grosso.',
    usos: 'Combinado com álcoois, o fedor vira perfume: os ésteres dele cheiram a abacaxi e a outras frutas.',
    fontes: [wiki('Butyric acid'), artigo('fibras, bactérias do intestino e butirato (2016)', '10.1038/nrgastro.2016.165')]
  },
  'acido-citrico': {
    onde: 'No limão, na laranja e em quase todo refrigerante, suco em pó, bala e gelatina. No rótulo, é o INS 330.',
    funcao: 'Dá o azedo e ajuda a conservar. No sorvete, não deixa a gordura se separar, e no caramelo, evita que o açúcar vire cristal.',
    quem: 'Carl Wilhelm Scheele o separou do suco de limão em 1784. Em 1917, James Currie viu que um fungo, o Aspergillus niger, o fabrica a partir de açúcar, e hoje quase tudo vem daí: mais de 2 milhões de toneladas por ano.',
    corpo: 'O próprio corpo o produz a cada instante para tirar energia da comida. O excesso de bebida ácida gasta o esmalte dos dentes.',
    usos: 'Tira o calcário da chaleira e a ferrugem do aço.',
    fontes: [wiki('Citric acid'), F.aditivosAnvisa]
  },
  'acido-fumarico': {
    onde: 'Em bebidas, fermento em pó, tortilhas de trigo e pós para pudim. No rótulo, é o INS 297.',
    funcao: 'Dá um azedo forte: um grama dele faz o trabalho de um grama e meio de ácido cítrico. Nas tortilhas, também conserva e ajuda a massa a crescer.',
    quem: 'Existe na fumária, uma planta de nome parecido com o dele, em cogumelos e em líquens. A indústria de alimentos o usa desde 1946.',
    corpo: 'Faz parte do metabolismo das nossas células e, na pele, forma-se com a luz do sol.',
    usos: 'Compare com o ácido maleico, que está na lista: têm os mesmos átomos, e só muda o lado em que os grupos ficam na ligação dupla.',
    fontes: [wiki('Fumaric acid')]
  },
  'acido-latico': {
    onde: 'No iogurte, no kefir, em queijos frescos e no pão de fermentação natural. No rótulo, é o INS 270.',
    funcao: 'As bactérias transformam o açúcar em ácido láctico. O leite azeda, a proteína coalha, e o alimento dura mais.',
    quem: 'Carl Wilhelm Scheele o separou do leite azedo em 1780. Em 1856, Louis Pasteur mostrou que quem azeda o leite são micróbios vivos.',
    corpo: 'Os músculos o produzem no esforço, e o corpo o reaproveita como combustível. Na boca, porém, é ele, feito pelas bactérias da placa, que abre a cárie.',
    usos: 'Milhares deles em fila formam o PLA, o plástico da impressora 3D, que também está na lista.',
    fontes: [wiki('Lactic acid'), artigo('açúcar, bactérias e cárie (2022)', '10.1016/j.jdsr.2022.10.003')]
  },
  'acido-oleico': {
    onde: 'É a principal gordura do azeite. Também está na macadâmia, no amendoim, no gergelim e na gordura do porco e do frango.',
    funcao: 'A ligação dupla no meio da cadeia faz uma dobra, e as moléculas não se empilham bem. Por isso o azeite é líquido.',
    quem: 'O nome vem de "oleum", azeite em latim.',
    corpo: 'É gordura monoinsaturada. No lugar da gordura saturada, ajuda a baixar o colesterol LDL.',
    usos: 'Faz sabão e amacia a pele em cremes. Uma formiga morta começa a soltar ácido oleico, e é por esse cheiro que as outras a levam para o lixo do formigueiro.',
    fontes: [wiki('Oleic acid'), artigo('baixar o colesterol LDL pela comida (2014)', '10.1097/HCO.0000000000000078'), wiki('Fatty acid')]
  },
  'acido-tartarico': {
    onde: 'Na uva, no vinho e no tamarindo. No rótulo, é o INS 334.',
    funcao: 'Dá o azedo do vinho e o protege de bactérias. O sal dele, o cremor tártaro, dá volume à clara em neve e entra no fermento em pó.',
    corpo: 'Pouco passa para o sangue: só cerca de 12% aparecem na urina. O resto é desmanchado pelas bactérias do intestino grosso.',
    usos: 'Os cristais que às vezes aparecem na rolha ou no fundo da garrafa são dele, e não são defeito nem vidro. Ele também mudou a química: veja o Contexto Histórico.',
    fontes: [wiki('Tartaric acid'), artigo('ácido tartárico na comida, parecer da agência europeia EFSA (2020)', '10.2903/j.efsa.2020.6030'), wiki('Potassium bitartrate')]
  },
  benzaldeido: {
    onde: 'É o cheiro da amêndoa amarga, e também sai do caroço da cereja e do damasco. É o aroma artificial de amêndoa de bolos e biscoitos.',
    funcao: 'Só dá aroma: com ele, o bolo cheira a amêndoa mesmo sem levar amêndoa.',
    quem: 'Foi separado da amêndoa amarga em 1803 pelo farmacêutico francês Martrès. Em 1832, Friedrich Wöhler e Justus von Liebig o fizeram no laboratório.',
    corpo: 'Na quantidade usada em alimentos, é seguro. A amêndoa amarga crua, não: junto com o cheiro, ela solta cianeto. Respirar é outra história: em cigarros eletrônicos, este aroma machucou células em testes de laboratório.',
    usos: 'Perfumes, corantes e remédios. O cheiro também espanta abelhas.',
    fontes: [wiki('Benzaldehyde'), artigo('segurança do benzaldeído (2006)', '10.1080/10915810600716612'), artigo('aromas em cigarros eletrônicos (2021)', '10.1016/j.pharmthera.2021.107838')]
  },
  'butanoato-etila': {
    onde: 'Existe em muitas frutas, em pequena quantidade, e lembra abacaxi. Também reforça o sabor de sucos de laranja industrializados.',
    funcao: 'É um dos aromas mais usados: serve para imitar laranja, abacaxi, manga, cereja e até chiclete.',
    corpo: 'Na quantidade usada em alimentos, o comitê de aditivos da FAO e da OMS não vê problema. O líquido puro pega fogo e irrita os olhos e a pele.',
    usos: 'Também entra em perfumes e amacia plásticos de celulose. É um éster: nasce da união de um ácido fedorento, o butanoico, com o álcool.',
    fontes: [wiki('Ethyl butyrate'), jecfa('butanoato de etila', 3717), fonte('PubChem: butanoato de etila (perigos GHS)', 'https://pubchem.ncbi.nlm.nih.gov/compound/7762')]
  },
  cinamaldeido: {
    onde: 'Dá o cheiro e o sabor da canela: cerca de 90% do óleo da casca é cinamaldeído. Aparece em chicletes, balas, sorvetes e bebidas.',
    funcao: 'Só aroma e sabor: o de canela.',
    quem: 'Jean-Baptiste Dumas e Eugène Péligot o separaram do óleo de canela em 1834. Vinte anos depois, Luigi Chiozza o fez no laboratório.',
    corpo: 'Na quantidade usada em alimentos, o comitê de aditivos da FAO e da OMS não vê problema. Puro, irrita a pele. O "desafio da canela" é perigoso por outro motivo: o pó seco pode ir parar no pulmão. E respirar o aroma também não é bom: em cigarros eletrônicos, ele foi o que mais machucou células em testes de laboratório.',
    usos: 'Protege o aço da corrosão e, em testes, matou larvas do mosquito da dengue.',
    fontes: [wiki('Cinnamaldehyde'), artigo('aromas em cigarros eletrônicos (2021)', '10.1016/j.pharmthera.2021.107838'), jecfa('cinamaldeído', 1175), artigo('o "desafio da canela" entre crianças e adolescentes (2013)', '10.1542/peds.2012-3418')]
  },
  eugenol: {
    onde: 'É o cheiro do cravo-da-índia. Também está na canela, na noz-moscada, no manjericão e no louro.',
    funcao: 'Dá aroma a chás, carnes e bolos. Também é antisséptico e anestésico, e por isso o cravo deixa a língua dormente.',
    corpo: 'No tempero, a quantidade é pequena. O óleo puro irrita a pele e os olhos e, engolido, pode atacar o fígado.',
    usos: 'Dor de dente: veja o Contexto Medicinal. Também já foi matéria-prima da vanilina.',
    fontes: [wiki('Eugenol'), artigo('óleo de cravo e o fígado de uma criança (1992)', '10.1097/00001721-199210000-00025'), wiki('Vanillin'), fonte('PubChem: eugenol (perigos GHS)', 'https://pubchem.ncbi.nlm.nih.gov/compound/3314')]
  },
  mentol: {
    onde: 'Na hortelã-pimenta e, por causa dela, em balas, chicletes, pasta de dente e chá.',
    funcao: 'Dá a sensação de gelado sem esfriar nada: ele aciona os sensores de frio da boca.',
    quem: 'No Ocidente, foi isolado em 1771 pelo alemão Hieronymus Gaubius. Hoje parte dele é feita em fábrica: o jeito de produzir só a forma da molécula que existe na hortelã rendeu a Ryoji Noyori parte do Nobel de Química de 2001.',
    corpo: 'Na quantidade usada em alimentos, o comitê de aditivos da FAO e da OMS não vê problema. Respirar é outra história: em cigarros eletrônicos, este aroma machucou células em testes de laboratório.',
    usos: 'Pomadas e pastilhas: veja o Contexto Medicinal. Em cigarros, disfarça a irritação da fumaça e aumenta o risco de vício.',
    fontes: [wiki('Menthol'), artigo('hortelã-pimenta e mentol: usos e segurança (2024)', '10.1080/10408398.2023.2296991'), artigo('aromas em cigarros eletrônicos (2021)', '10.1016/j.pharmthera.2021.107838'), jecfa('mentol', 1519)]
  },
  vanilina: {
    onde: 'É o aroma principal da baunilha. A maior parte da "baunilha" de sorvetes, bolos e biscoitos é vanilina de fábrica, e não da fava.',
    funcao: 'Dá aroma doce: sorvetes e chocolates ficam com três quartos da vanilina usada como aroma. Em remédios, disfarça o gosto ruim.',
    quem: 'Vem da fava de uma orquídea do México, que os totonacas já cultivavam. Em 1841, na ilha da Reunião, Edmond Albius, um menino escravizado de 12 anos, descobriu como polinizar a flor à mão. Até ali, fora do México, ela abria e não dava fruto.',
    corpo: 'Na quantidade usada em alimentos, o comitê de aditivos da FAO e da OMS não vê problema. Respirar é outra história: em cigarros eletrônicos, este aroma machucou células em testes de laboratório.',
    usos: 'Já foi feita de eugenol do cravo e de sobras da fabricação de papel: veja o Contexto Histórico.',
    fontes: [wiki('Vanillin'), wiki('Vanilla'), artigo('aromas em cigarros eletrônicos (2021)', '10.1016/j.pharmthera.2021.107838'), jecfa('vanilina', 2599)]
  },

  // Óxidos

  'dioxido-enxofre': {
    onde: 'Em vinhos e frutas secas. No rótulo, aparece como INS 220 ou com os sais dele, os sulfitos.',
    funcao: 'Conserva. Impede que o damasco e a uva-passa escureçam e que bactérias estraguem o vinho.',
    quem: 'Os romanos já queimavam velas de enxofre dentro das vasilhas vazias de vinho, para que elas não ficassem com cheiro de vinagre. O gás que sai da queima é este.',
    corpo: 'A maioria das pessoas não sente nada nas quantidades permitidas. Entre quem tem asma, de 3 a 10% reagem aos sulfitos, às vezes com crise forte.',
    usos: 'No ar é poluente: veja o Contexto Ambiental.',
    fontes: [wiki('Sulfur'), wiki('Sulfur dioxide'), artigo('reações a sulfitos (2009)', '10.1111/j.1365-2222.2009.03362.x')]
  },
  'dioxido-titanio': {
    onde: 'Dá o branco de balas, chicletes, coberturas e cápsulas. No rótulo, é o INS 171.',
    funcao: 'Só pinta: não alimenta, não conserva e não tem gosto.',
    corpo: 'Os especialistas discordam. Em 2021 a agência europeia EFSA concluiu que não dava mais para garantir que é seguro na comida, porque não podia descartar dano ao DNA. O Reino Unido, o Canadá e o comitê de aditivos da FAO e da OMS também reviram os estudos e não viram motivo para proibir.',
    usos: 'É o branco das tintas e do protetor solar: veja o Contexto Industrial.',
    lei: 'A França o proibiu nos alimentos em 2020, e a União Europeia, em 2022. No Brasil ele continua permitido: em 2024 a Anvisa revisou os estudos e concluiu que eles não apontam risco no uso em alimentos.',
    fontes: [wiki('Titanium dioxide'), artigo('dióxido de titânio na comida, parecer da agência europeia EFSA (2021)', '10.2903/j.efsa.2021.6585'), fonte('Anvisa: nota técnica 18/2024 (dióxido de titânio em alimentos)', 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/NOTATCNICAN18_2024_SEI_GEARE_GGALI_DIRE2_ANVISA.pdf')]
  },

  // Polímeros

  amido: {
    onde: 'No arroz, no pão, na batata, na mandioca, no milho e no feijão. É o carboidrato mais comum na comida do mundo todo.',
    funcao: 'Engrossa molhos e mingaus: quente e com água, os grãos incham e formam um gel. O pão fica velho quando o amido volta a se arrumar e expulsa a água.',
    corpo: 'É uma fila de glicoses. A saliva já começa a cortá-la: mastigue um pedaço de pão por um minuto, e ele fica doce.',
    usos: 'Cola de papel, goma de roupa e plástico que se desmancha: veja o Contexto Industrial. A caneta de nota falsa e o teste do iodo da escola funcionam porque o amido fica azul-escuro com iodo.',
    fontes: [wiki('Starch'), wiki('Iodine'), wiki('Amylase')]
  },

  // Sais

  'bicarbonato-sodio': {
    onde: 'Em bolos, biscoitos, panquecas e no fermento em pó.',
    funcao: 'Com um ácido, como limão, iogurte ou vinagre, solta gás carbônico, e as bolhas fazem a massa crescer. Sem ácido, vira carbonato no forno e deixa gosto metálico. O fermento em pó já traz o ácido junto, seco, esperando a água.',
    quem: 'O fermento em pó nasceu em 1843, quando o químico inglês Alfred Bird quis fazer pão para a esposa, que era alérgica a levedura. Três anos depois, John Dwight e Austin Church já vendiam bicarbonato nos Estados Unidos.',
    corpo: 'No estômago, reage com o ácido e vira água, sal e gás carbônico. Por isso também é antiácido: veja o Contexto Medicinal. Ele tem sódio, que em excesso faz a pressão subir.',
    usos: 'Ajuda a limpar, tira cheiro de mofo e abafa um começo de fogo na panela, porque o calor o faz soltar gás carbônico. Na fritadeira funda, não: o gás pode espirrar o óleo quente.',
    fontes: [wiki('Sodium bicarbonate'), wiki('Baking powder'), F.sodioOms]
  },
  'cloreto-calcio': {
    onde: 'Em queijos, picles, legumes em conserva, isotônicos e água mineral com sais acrescentados. No rótulo, é o INS 509.',
    funcao: 'Ajuda o leite pasteurizado a virar queijo e deixa mais firmes os legumes em conserva e o tofu. No picles, dá gosto salgado sem aumentar o sódio.',
    corpo: 'Nas quantidades usadas em alimentos, a agência europeia EFSA não vê problema. O sal puro, seco, queima a boca: puxa água e esquenta ao se dissolver.',
    usos: 'Cozinheiros o usam para transformar suco de fruta em bolinhas, um "caviar" de mentira. Fora da cozinha, seca o ar e derrete gelo: veja o Contexto Histórico.',
    fontes: [wiki('Calcium chloride'), artigo('cloretos na comida, parecer da agência europeia EFSA (2019)', '10.2903/j.efsa.2019.5751')]
  },
  'cloreto-sodio': {
    onde: 'Em quase tudo: pão, queijo, embutidos, molhos e salgadinhos. No Brasil, pouco mais da metade do sódio que se compra para casa ainda vem do sal e de outros ingredientes de cozinha, mas a parte dos ultraprocessados cresce e já é de um quarto.',
    funcao: 'Dá o gosto salgado, firma a massa do pão e conserva: puxa a água dos micróbios, que não conseguem crescer. Foi assim que se guardou carne e peixe por séculos.',
    corpo: 'O corpo precisa de um pouco de sódio para os nervos e para o equilíbrio da água. Em excesso, a pressão sobe, e com ela o risco de doença do coração e de AVC.',
    usos: 'Fabricação de cloro, de soda e degelo de estradas: veja o Contexto Histórico.',
    lei: 'No Brasil, o sal de cozinha tem de ser iodado, com 15 a 45 miligramas de iodo por quilo. Alimento com muito sódio leva na frente a lupa "alto em sódio".',
    fontes: [wiki('Sodium chloride'), F.salIodado, F.lupa, wiki('Salt'), artigo('de onde vem o sódio no Brasil, de 2002 a 2018 (2024)', '10.1590/0102-311XEN073823'), F.sodioOms]
  }
};
