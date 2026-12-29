/** Contexto Ambiental: poluentes, gases do efeito estufa e da camada de ozônio. Tópicos e parágrafo final em ../categorias.js. */
import { F, artigo, fonte, wiki } from '../fontes';

export default {
  // Ácidos inorgânicos

  'acido-carbonico': {
    origem: 'Forma-se quando o CO₂ se dissolve na água: na chuva, no mar, no refrigerante e no sangue.',
    ambiente: 'Deixa até a chuva limpa um pouco ácida. No mar, o CO₂ a mais já baixou o pH da superfície em 0,1 desde o começo da indústria. Parece pouco, mas é cerca de 30% mais acidez, e falta carbonato para corais e mariscos fazerem o esqueleto e a concha.',
    saude: 'No corpo é aliado: com o bicarbonato, segura o pH do sangue perto de 7,4. O pulmão ajusta a conta, soltando mais ou menos CO₂.',
    acoes: 'Só há um jeito de parar a acidificação do mar: soltar menos CO₂.',
    usos: 'Cava cavernas: a água um pouco ácida dissolve o calcário e, ao pingar, deixa estalactites.',
    fontes: [wiki('Carbonic acid'), wiki('Ocean acidification'), F.noaaAcidez, wiki('Acid rain'), wiki('Stalactite'), wiki('Carbonate')]
  },
  'acido-cromico': {
    origem: 'De oficinas de cromagem, que o usam para cobrir metal com cromo brilhante, e de curtumes e pigmentos.',
    ambiente: 'O cromo nessa forma, o cromo VI, dissolve-se na água e viaja pelo solo até os poços.',
    saude: 'Entra na célula disfarçado de sulfato e estraga o DNA. Respirado, causa câncer de pulmão, e está no grupo 1 da agência de câncer da OMS. Também machuca a pele e o interior do nariz.',
    acoes: 'Tratar a água da oficina: outro produto transforma o cromo VI em cromo III, que não causa câncer.',
    usos: 'Cromagem e limpeza de vidro de laboratório, hoje quase abandonada: veja o Contexto Histórico.',
    lei: 'No Brasil, a água de beber pode ter até 0,05 miligrama de cromo por litro.',
    fontes: [wiki('Hexavalent chromium'), wiki('Chromic acid'), F.agua, F.iarc]
  },
  'sulfeto-hidrogenio': {
    origem: 'De esgoto, pântanos, vulcões, poços de petróleo e de tudo o que apodrece sem ar.',
    ambiente: 'Com a ajuda de bactérias, corrói canos e redes de esgoto. É venenoso para quase todos os animais. No fundo do mar, porém, há bactérias que vivem dele, sem precisar de sol.',
    saude: 'Tem cheiro de ovo podre, mas o cheiro engana: em quantidade perigosa, ele paralisa o olfato, e a pessoa acha que o gás foi embora. Só nos Estados Unidos, matou 46 trabalhadores entre 2011 e 2017. Em fossas e tanques, muitas vezes morre também quem desce atrás para ajudar.',
    acoes: 'Só entra em fossa, silo ou tanque quem mediu o gás, ventilou e está preso a um cabo, com gente do lado de fora.',
    usos: 'No refino do petróleo, ele é separado e vira enxofre: veja o Contexto Histórico.',
    lei: 'No Brasil, a Norma Regulamentadora 33 manda medir os gases e treinar quem trabalha em espaço confinado.',
    fontes: [wiki('Hydrogen sulfide'), F.nr33, fonte('Segurança do trabalho dos Estados Unidos (OSHA): sulfeto de hidrogênio', 'https://www.osha.gov/SLTC/hydrogensulfide/hazards.html'), fonte('NIOSH, Estados Unidos: mortes em espaços confinados', 'https://www.cdc.gov/niosh/docs/86-110')]
  },

  // Armas Químicas

  'dioxina-tcdd': {
    origem: 'Ninguém a fabrica de propósito. Sai da queima de lixo, de certas indústrias e de queimadas, quando há cloro no que queima. Foi impureza do agrotóxico 2,4,5-T.',
    ambiente: 'Quase não se desmancha: gruda no solo, passa para o capim, a vaca e o leite, e se junta na gordura.',
    saude: 'Mais de 90% do que chega ao corpo vem da comida, principalmente carne, leite e peixe. Fica guardada na gordura por anos, mexe com hormônios e com as defesas e está no grupo 1 da agência de câncer da OMS.',
    acoes: 'A Convenção de Estocolmo, da qual o Brasil faz parte, manda reduzir as fontes. Em casa, o que ajuda é não queimar lixo.',
    usos: 'Nenhum. A história dela na guerra está no Contexto Bélico.',
    lei: 'No Brasil, queimar lixo a céu aberto é proibido pela Lei 12.305, de 2010.',
    fontes: [wiki('2,3,7,8-Tetrachlorodibenzodioxin'), F.cetesbPops, F.leiResiduos, F.iarc, F.dioxinasOms, wiki('Dioxins and dioxin-like compounds')]
  },

  // Geometria molecular

  'hexafluoreto-enxofre': {
    origem: 'Feito em fábrica para a rede elétrica, onde isola disjuntores de alta tensão. Vaza aos poucos.',
    ambiente: 'É o gás de efeito estufa mais forte que se conhece: a mesma massa aquece mais de 23 mil vezes mais que o CO₂. E dura mais de mil anos no ar.',
    saude: 'Não é tóxico, mas toma o lugar do oxigênio.',
    acoes: 'Recolher o gás na manutenção dos disjuntores e trocar por outros isolantes. A União Europeia proibiu quase todos os outros usos, como em tênis e pneus.',
    usos: 'Isolante elétrico: veja o Contexto Industrial.',
    fontes: [wiki('Sulfur hexafluoride'), fonte('Agência ambiental dos Estados Unidos: hexafluoreto de enxofre', 'https://www.epa.gov/eps-partnership/sulfur-hexafluoride-sf6-basics')]
  },
  metano: {
    origem: 'Da digestão do gado, do arroz alagado, do lixo e do esgoto, de vazamentos de gás e petróleo e dos pântanos. Perto de dois terços vêm da atividade humana, e a agropecuária responde por uns 40% dessa parte.',
    ambiente: 'Em 20 anos, aquece mais de 80 vezes mais que a mesma massa de CO₂. Já responde por cerca de 30% do aquecimento desde o começo das fábricas.',
    saude: 'Não é tóxico, mas explode em lugar fechado, como nas minas de carvão, e toma o lugar do oxigênio.',
    acoes: 'Como some do ar em cerca de 12 anos, cortar metano esfria a conta mais rápido. Em 2021, mais de 100 países prometeram emitir 30% menos até 2030, e o Brasil está entre eles.',
    usos: 'Aterro e esterco podem virar biogás: veja o Contexto Energético.',
    fontes: [wiki('Methane'), wiki('Global Methane Pledge'), F.metanoAie, F.metanoPnuma, F.metanoBrasil]
  },
  'trifluoreto-nitrogenio': {
    origem: 'Das fábricas de chips, telas e painéis solares, que o usam para limpar os equipamentos.',
    ambiente: 'Aquece o planeta de 16 mil a 17 mil vezes mais que a mesma massa de CO₂ e dura centenas de anos no ar.',
    saude: 'Respirado em quantidade, tira do sangue a capacidade de levar oxigênio.',
    acoes: 'Parte do gás sobra da limpeza e sai pela exaustão da fábrica. Equipamentos modernos cortam boa parte dessa sobra, e em muitos países as grandes fábricas têm de informar todo ano quanto soltam. Entrou na lista do Protocolo de Kyoto em 2012.',
    usos: 'Limpeza de câmaras de chips: veja o Contexto Industrial.',
    fontes: [wiki('Nitrogen trifluoride'), fonte('Agência ambiental dos Estados Unidos: gases com flúor', 'https://www.epa.gov/ghgemissions/fluorinated-gas-emissions'), fonte('GHG Protocol: trifluoreto de nitrogênio', 'https://ghgprotocol.org/blog/nitrogen-trifluoride-now-required-ghg-protocol-greenhouse-gas-emissions-inventories')]
  },

  // Hidrocarbonetos

  benzeno: {
    origem: 'Está no petróleo, na gasolina, na fumaça do cigarro e na de queimadas.',
    ambiente: 'Evapora fácil e se desmancha no ar em poucos dias. O que cai na terra pode atravessar o solo e chegar à água dos poços. Tanque de combustível enterrado que vaza solta vapor, que pode entrar nas casas vizinhas.',
    saude: 'Causa leucemia em pessoas, sem limite seguro conhecido, e está no grupo 1 da agência de câncer da OMS.',
    acoes: 'No posto, não peça para completar depois que o bico trava: o vapor que sai do tanque tem benzeno, e quem mais respira é o frentista.',
    usos: 'É a base de plásticos, náilon e corantes: veja o Contexto Histórico.',
    lei: 'No Brasil, a água de beber pode ter até 5 microgramas por litro. Todo posto tem de mostrar a placa "A gasolina contém benzeno, substância cancerígena. Risco à saúde".',
    fontes: [wiki('Benzene'), F.agua, F.benzenoPostos, F.iarc, fonte('Agência de substâncias tóxicas dos Estados Unidos (ATSDR): benzeno', 'https://www.atsdr.cdc.gov/toxfaqs/tfacts3.pdf')]
  },
  benzopireno: {
    origem: 'De qualquer coisa orgânica que queima mal: cigarro, diesel, carvão, queimada e a gordura que pinga na brasa do churrasco.',
    ambiente: 'Gruda na fuligem e na lama dos rios e demora a se desmanchar.',
    saude: 'Em 1933 foi apontado como a causa do câncer de pele de trabalhadores da indústria de combustíveis. No corpo, é transformado em algo que se encaixa no DNA e o estraga. Está no grupo 1 da agência de câncer da OMS e é um dos culpados pelo câncer de pulmão dos fumantes.',
    acoes: 'Quem fuma está entre os mais expostos, e por isso não fumar ajuda muito. No churrasco, evite a chama direta, vire a carne sempre e tire a parte queimada.',
    usos: 'Nenhum, fora da pesquisa. Em 1775 o médico Percivall Pott já tinha visto câncer em limpadores de chaminé: era a fuligem.',
    lei: 'No Brasil, a água de beber pode ter até 0,4 micrograma por litro.',
    fontes: [wiki('Benzo(a)pyrene'), F.agua, F.iarc, F.aromaticos, fonte('Instituto Nacional do Câncer dos Estados Unidos: carne na brasa', 'https://www.cancer.gov/about-cancer/causes-prevention/risk/diet/cooked-meats-fact-sheet')]
  },
  isopreno: {
    origem: 'As árvores o soltam no ar, sobretudo nas horas quentes. São centenas de milhões de toneladas por ano, metade delas de árvores tropicais, como as da Amazônia.',
    ambiente: 'Ajuda a folha a aguentar o calor. No ar, forma parte da névoa azulada das florestas. Em cidade, com a fumaça dos carros, ajuda a fazer ozônio. A culpa é da fumaça, e não da árvore.',
    saude: 'Nós também o soltamos na respiração. Em quantidade industrial, é possível causa de câncer.',
    acoes: 'Não se combate o isopreno das árvores: combate-se a fumaça que reage com ele.',
    usos: 'Borracha de pneus: veja o Contexto Industrial.',
    fontes: [wiki('Isoprene'), F.iarc]
  },
  metilpropano: {
    origem: 'Está no petróleo e no gás natural. Hoje é o gás das geladeiras novas, com o nome R-600a.',
    ambiente: 'Tomou o lugar dos CFC e dos parentes deles. Não ataca a camada de ozônio e quase não aquece o planeta.',
    saude: 'Não é tóxico nas quantidades do aparelho, mas pega fogo. Uma geladeira leva só algumas dezenas de gramas dele, bem fechadas nos tubos.',
    acoes: 'É a solução, e não o problema. Falta trocar os aparelhos antigos e recolher o gás deles.',
    usos: 'Fogareiro e gás de cozinha: veja o Contexto Energético.',
    fontes: [wiki('Isobutane'), F.ozonioBrasil, fonte('Governo dos Estados Unidos: limite de isobutano por geladeira (2011)', 'https://www.govinfo.gov/content/pkg/FR-2011-12-20/html/2011-32175.htm')]
  },
  pireno: {
    origem: 'Forma-se na queima incompleta de carvão, diesel e madeira. Também está no alcatrão.',
    ambiente: 'Junta-se à fuligem e ao fundo de rios. Como aparece quase sempre com os outros da família, serve de aviso: onde há pireno, houve queima ou derramamento.',
    saude: 'É bem menos perigoso que o benzopireno, que tem só um anel a mais. No corpo, ele sai na urina como 1-hidroxipireno, e medir isso mostra se um trabalhador respirou fumaça demais.',
    acoes: 'O catalisador cortou em 25 vezes o que os carros a gasolina soltam da família do pireno. Queimar menos lenha e menos lixo também ajuda.',
    usos: 'Corantes e sondas: ele brilha no ultravioleta, e o brilho muda conforme o que há em volta se parece mais com água ou com óleo.',
    fontes: [wiki('Pyrene'), fonte('PubMed: 1-hidroxipireno na urina de trabalhadores (2001)', 'https://pubmed.ncbi.nlm.nih.gov/11137694/'), F.aromaticos]
  },

  // Outras inorgânicas

  agua: {
    origem: 'A mesma água circula há bilhões de anos entre mar, nuvem, chuva e rio. Só 2,5% da água do planeta é doce, e a maior parte dela está congelada ou debaixo da terra.',
    ambiente: 'É o ar-condicionado da Terra: demora a esquentar e a esfriar. O gelo flutua, porque a água aumenta de volume ao congelar, e por isso os peixes sobrevivem embaixo do lago gelado.',
    saude: 'Sem água, uma pessoa vive poucos dias. Água suja transmite diarreia, cólera, disenteria, febre tifoide e poliomielite.',
    acoes: 'Tratar o esgoto, proteger as nascentes e consertar vazamentos: no Brasil, quase 40% da água tratada se perdeu no caminho em 2024, em vazamentos, ligações clandestinas e erros de medição. No mundo, a agricultura usa cerca de 70% da água doce.',
    usos: 'Veja o Contexto Histórico.',
    lei: 'A Constituição e a Lei 9.433, de 1997, dizem que a água é um bem público. Em falta, a prioridade é matar a sede de pessoas e animais.',
    fontes: [wiki('Water'), wiki('Fresh water'), F.leiAguas, wiki('Origin of water on Earth'), artigo('água, hidratação e saúde (2010)', '10.1111/j.1753-4887.2010.00304.x'), fonte('Organização Mundial da Saúde: água de beber', 'https://www.who.int/news-room/fact-sheets/detail/drinking-water'), fonte('Trata Brasil: perdas de água (2026)', 'https://tratabrasil.org.br/wp-content/uploads/2026/06/Release-Perdas-de-Agua-2026-SINISA-2024-v2.pdf')]
  },
  carbonato: {
    origem: 'Vem das rochas calcárias, das conchas e do CO₂ que o mar absorve.',
    ambiente: 'É o tijolo dos corais, das conchas e das cascas de ovo. Rochas de carbonato guardam muito mais carbono que todo o ar do planeta.',
    saude: 'Na água, junto com cálcio e magnésio, faz a chamada água dura, que gasta mais sabão e deixa crosta na chaleira. A Organização Mundial da Saúde não vê prova de que ela faça mal.',
    acoes: 'O mar mais ácido gasta o carbonato que corais e mariscos usariam. Proteger os recifes é, antes de tudo, soltar menos CO₂.',
    usos: 'Vidro, cimento e produtos de limpeza.',
    fontes: [wiki('Carbonate'), wiki('Ocean acidification'), F.noaaAcidez, wiki('Calcium carbonate'), wiki('Hard water'), wiki('Carbon cycle')]
  },
  fosfato: {
    origem: 'De adubo, esterco, esgoto e, por muito tempo, do sabão em pó.',
    ambiente: 'Em lagos e represas, costuma ser ele que falta para as algas crescerem. Quando chega de sobra, a água fica verde, as algas tomam a luz, e o oxigênio acaba. Algumas soltam toxinas.',
    saude: 'O fosfato em si é essencial: está nos ossos e no DNA. O risco é a toxina das algas na água de beber.',
    acoes: 'Tratar o esgoto, segurar o adubo na lavoura e tirar o fosfato do sabão em pó, como vários países já fizeram.',
    usos: 'Adubo: veja o Contexto Agrícola.',
    lei: 'No Brasil, a Resolução Conama 359, de 2005, limita o fósforo dos detergentes em pó.',
    fontes: [F.eutrofizacao, wiki('Phosphorus'), F.conamaDetergentes]
  },
  nitrato: {
    origem: 'Do adubo que a planta não aproveitou, do esterco e do esgoto sem tratamento.',
    ambiente: 'A chuva o leva para rios e poços. Na água, ele e o fosfato alimentam algas demais. Quando elas morrem, as bactérias que as comem gastam o oxigênio, e os peixes morrem sufocados: é a eutrofização.',
    saude: 'Na água de beber, é perigoso para bebês pequenos: vira nitrito, e o sangue deixa de levar oxigênio direito. É a síndrome do bebê azul.',
    acoes: 'Adubar na dose e na hora certas, deixar mata na beira do rio e tratar o esgoto.',
    usos: 'Adubo, conservante de carne e explosivos.',
    lei: 'No Brasil, a água de beber pode ter no máximo 10 miligramas de nitrogênio de nitrato por litro.',
    fontes: [F.eutrofizacao, wiki('Nitrate'), F.agua, F.nitratoSaude]
  },
  ozonio: {
    origem: 'Lá no alto, o ultravioleta quebra o O₂, e os pedaços formam O₃. Perto do chão, ele nasce da fumaça dos carros com a luz do sol, e por isso piora em tarde quente e parada.',
    ambiente: 'A mesma molécula é escudo e poluente. Na estratosfera, barra o ultravioleta que queimaria a vida. No chão, queima folhas e reduz colheitas.',
    saude: 'Respirado, inflama os pulmões e piora a asma. Em dia de ozônio alto, deixe o exercício forte na rua para a manhã.',
    acoes: 'O Protocolo de Montreal, de 1987, tirou do mercado os gases que furavam a camada, e ela está se recuperando. O Brasil aderiu em 1990 e zerou os CFC em 2010.',
    usos: 'Desinfeta a água sem deixar gosto de cloro.',
    lei: 'No Brasil, o ar é considerado bom com até 100 microgramas de ozônio por metro cúbico, na média de 8 horas.',
    fontes: [wiki('Ozone'), wiki('Ozone depletion'), F.ozonioBrasil, F.arBrasil, fonte('Agência ambiental dos Estados Unidos: guia do ozônio', 'https://document.airnow.gov/air-quality-guide-for-ozone.pdf')]
  },
  radonio: {
    origem: 'Do urânio que existe em pouca quantidade em quase toda rocha. O gás sobe pelo solo e entra nas casas por rachaduras e ralos.',
    ambiente: 'É natural e está em toda parte. Ao ar livre se espalha. Em porões e casas fechadas, junta-se.',
    saude: 'É a segunda maior causa de câncer de pulmão, depois do cigarro: cerca de 21 mil mortes por ano só nos Estados Unidos. Para quem fuma, o risco é cerca de 25 vezes maior.',
    acoes: 'Medir é simples e barato. Ventilar melhor, tapar as frestas do piso e das paredes e puxar o ar debaixo da casa reduzem o gás.',
    usos: 'Quase nenhum: veja o Contexto Histórico.',
    lei: 'A Organização Mundial da Saúde recomenda até 100 becqueréis por metro cúbico dentro de casa e, onde isso não for possível, no máximo 300.',
    fontes: [wiki('Radon'), fonte('Organização Mundial da Saúde: radônio (2023)', 'https://www.who.int/news-room/fact-sheets/detail/radon-and-health'), fonte('Agência ambiental dos Estados Unidos: riscos do radônio', 'https://www.epa.gov/radon/health-risk-radon'), fonte('Cetesb: radônio (2020)', 'https://cetesb.sp.gov.br/wp-content/uploads/sites/24/2019/01/Radonio.pdf')]
  },
  sulfato: {
    origem: 'Do mar, dos vulcões, da queima de carvão e petróleo e de minas abandonadas.',
    ambiente: 'No ar, forma um pó finíssimo que embaça a paisagem e devolve luz do sol ao espaço, o que esfria um pouco o planeta. Em minas, a pirita exposta à chuva vira sulfato e ácido, e o rio fica alaranjado e sem peixe: é a drenagem ácida.',
    saude: 'O pó fino entra fundo no pulmão e está ligado a doenças respiratórias e a mortes antes da hora. Na água, em excesso, pode soltar o intestino.',
    acoes: 'Menos enxofre no combustível, e, nas minas, cobrir o rejeito com argila e tampar as entradas abandonadas, como se faz na região do carvão, em Santa Catarina, e corrigir a acidez com calcário.',
    usos: 'Gesso, sabão em pó e adubo.',
    fontes: [wiki('Sulfate'), wiki('Acid mine drainage'), fonte('Fepam (Rio Grande do Sul): poluição do ar', 'https://www.fepam.rs.gov.br/poluicao-atmosferica'), fonte('Serviço Geológico do Brasil: recuperação da bacia carbonífera de Santa Catarina (2020)', 'https://rigeo.sgb.gov.br/bitstream/doc/22006/1/rel_sintetico_bacia_carbonifera_2020.pdf'), artigo('como tratar a drenagem ácida de minas (2006)', '10.1016/j.scitotenv.2005.11.015'), artigo('sulfato na água de beber e o intestino (2000)', '10.1080/10408360091174259')]
  },

  // Outras orgânicas

  'freon-12': {
    origem: 'Não existe na natureza. Foi criado em 1930 para geladeiras e depois encheu sprays, espumas e o ar-condicionado dos carros.',
    ambiente: 'É tão estável que sobe inteiro até a estratosfera. Lá o ultravioleta solta o cloro dele, e um só átomo de cloro destrói milhares de moléculas de ozônio.',
    saude: 'É pouco tóxico e não pega fogo, e foi por isso que pareceu perfeito. O dano vem depois, pelo ultravioleta a mais que chega à pele e aos olhos.',
    acoes: 'Mario Molina e Sherwood Rowland deram o alerta em 1974 e ganharam o Nobel de Química de 1995. O Protocolo de Montreal, de 1987, acabou com a produção. É tido como o acordo ambiental que mais deu certo.',
    usos: 'Substituiu gases tóxicos ou que pegavam fogo nas geladeiras. Hoje os aparelhos novos usam outros, como o isobutano, que também está na lista.',
    lei: 'O Brasil parou de importar CFC em 2010. O gás de geladeira velha tem de ser recolhido por técnico, e não solto no ar.',
    fontes: [wiki('Dichlorodifluoromethane'), wiki('Ozone depletion'), F.ozonioBrasil]
  },
  'tetracloreto-carbono': {
    origem: 'Feito em fábrica. Foi extintor, solvente de lavanderia e matéria-prima dos CFC.',
    ambiente: 'Destrói a camada de ozônio e aquece o planeta. Uma vez solto, fica no ar por décadas.',
    saude: 'Estraga o fígado e os rins e deprime o cérebro. É possível causa de câncer.',
    acoes: 'O Protocolo de Montreal mandou acabar com ele. O Brasil parou de fabricá-lo em 2004 e encerrou os últimos usos em 2008. No mundo, ainda serve de matéria-prima de gases de refrigeração.',
    usos: 'Já limpou roupas e apagou incêndios: veja o Contexto Histórico.',
    fontes: [wiki('Carbon tetrachloride'), F.ozonioBrasil, F.iarc]
  },

  // Óxidos

  'dioxido-enxofre': {
    origem: 'Dos vulcões e da queima de carvão, óleo e minérios que têm enxofre.',
    ambiente: 'No ar, vira ácido sulfúrico e cai como chuva ácida. Nos Estados Unidos, ela acabou com as trutas de lagos inteiros e enfraqueceu florestas. Também corrói mármore e metal.',
    saude: 'Irrita o nariz e os pulmões e é pior para idosos e para quem já tem doença respiratória.',
    acoes: 'Filtros nas chaminés e combustível com menos enxofre. Funciona: nos Estados Unidos, as emissões caíram 33% entre 1983 e 2002.',
    usos: 'Quase todo o que se produz de propósito vira ácido sulfúrico. Também conserva vinho e frutas secas: veja o Contexto Alimentar.',
    lei: 'No Brasil, o padrão final para a média de 24 horas é de 40 microgramas por metro cúbico de ar (Resolução Conama 506, de 2024).',
    fontes: [wiki('Sulfur dioxide'), wiki('Acid rain'), F.arBrasil, F.arPernambuco]
  },
  'dioxido-nitrogenio': {
    origem: 'De escapamentos, termelétricas e fogões a gás sem ventilação. É ele que dá a cor marrom ao ar das cidades grandes.',
    ambiente: 'A luz do sol arranca um oxigênio dele e forma ozônio perto do chão. Com a água, vira ácido nítrico, que cai na chuva ácida.',
    saude: 'Inflama os brônquios e piora a asma. Em casa, o fogão a gás é uma fonte dele: cozinhar com a janela aberta ou o exaustor ligado ajuda, sobretudo onde há criança com asma.',
    acoes: 'Nos carros, o catalisador. Nos caminhões a diesel, o Arla 32, uma solução de ureia que transforma estes gases em nitrogênio e vapor de água. Nas cidades, transporte público, bicicleta e caminhada.',
    usos: 'Etapa da fabricação do ácido nítrico. No laboratório, mostra o equilíbrio com o N₂O₄, que é incolor.',
    lei: 'No Brasil, o padrão final para a média de 1 hora é de 200 microgramas por metro cúbico de ar (Resolução Conama 506, de 2024).',
    fontes: [wiki('Nitrogen dioxide'), F.arBrasil, F.arPernambuco, wiki('Catalytic converter'), F.arla, F.arOms]
  },
  'gas-carbonico': {
    origem: 'Sai da respiração, do solo e dos vulcões, e também de tudo o que queima carvão, petróleo, gás e floresta. A natureza dá conta da parte dela. O que se acumula no ar, ano após ano, é a nossa.',
    ambiente: 'Deixa a luz do sol entrar e segura parte do calor que a Terra devolve. Sem isso o planeta seria um gelo. Em excesso, ele esquenta: antes das fábricas havia cerca de 280 partes por milhão no ar, e em 2025 a média passou de 426.',
    saude: 'Ao ar livre não faz mal. Em lugar fechado toma o espaço do oxigênio. Em 1986, em Camarões, o lago Nyos soltou de repente uma nuvem de CO₂ que sufocou cerca de 1.700 pessoas.',
    acoes: 'Trocar carvão, petróleo e gás por sol e vento, gastar menos energia, desperdiçar menos comida e cuidar das florestas, porque árvore é carbono guardado.',
    usos: 'Refrigerante, extintor, gelo seco e café descafeinado: veja o Contexto Histórico.',
    lei: 'A Lei 15.042, de 2024, criou o mercado brasileiro de carbono: quem emite muito terá limite e precisará comprar cotas de quem emite menos.',
    fontes: [wiki('Carbon dioxide'), F.leiCarbono, fonte('Organização Meteorológica Mundial: gases do efeito estufa (2026)', 'https://wmo.int/media/press-release/greenhouse-gas-levels-once-again-reach-record-high'), fonte('IPCC: relatório de 2023, em português', 'https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_LongerReport_PO.pdf')]
  },
  'monoxido-carbono': {
    origem: 'De tudo o que queima com pouco ar: carro parado na garagem, churrasqueira dentro de casa, aquecedor com defeito, queimada e cigarro.',
    ambiente: 'Fica um ou dois meses no ar e ajuda a formar ozônio perto do chão.',
    saude: 'Não tem cor nem cheiro. Gruda na hemoglobina mais de 200 vezes melhor que o oxigênio, e o corpo sufoca respirando. Começa com dor de cabeça e tontura. Nunca acenda carvão em lugar fechado nem deixe o carro ligado na garagem.',
    acoes: 'No carro, o catalisador o transforma em CO₂. Em casa, aquecedor a gás precisa de saída para fora e chaminé limpa, e um alarme de monóxido avisa a tempo.',
    usos: 'Fazer aço e metanol: veja o Contexto Energético.',
    lei: 'No Brasil, o ar é considerado bom com até 9 partes por milhão, na média de 8 horas.',
    fontes: [wiki('Carbon monoxide'), wiki('Carbon monoxide poisoning'), F.arBrasil, wiki('Catalytic converter')]
  },
  'monoxido-nitrogenio': {
    origem: 'Dentro do motor e do raio, o calor faz o nitrogênio e o oxigênio do próprio ar se juntarem.',
    ambiente: 'Em contato com o ar vira dióxido de nitrogênio, que ajuda a formar a chuva ácida e o ozônio perto do chão. Lá no alto, faz o contrário: destrói a camada de ozônio.',
    saude: 'Irrita os pulmões. O curioso é que o corpo fabrica um pouquinho dele, de propósito: veja o Contexto Medicinal.',
    acoes: 'Nos carros, o catalisador o transforma de novo em nitrogênio. Nos caminhões a diesel, quem ajuda a fazer isso é o Arla 32, uma solução de ureia.',
    usos: 'É uma etapa da fabricação do ácido nítrico e, daí, do adubo.',
    fontes: [wiki('Nitric oxide'), F.arPernambuco, wiki('Catalytic converter'), F.arla]
  },
  'oxido-nitroso': {
    origem: 'Bactérias do solo o fazem a partir do nitrogênio do adubo e do esterco. Os solos respondem por cerca de 70% do que o mundo emite.',
    ambiente: 'Aquece o planeta cerca de 265 vezes mais que a mesma massa de CO₂ e dura mais de cem anos no ar. Lá no alto, ainda ataca a camada de ozônio.',
    saude: 'Na quantidade que há no ar, não faz mal. Respirado de um cilindro, sim: veja o Contexto Medicinal.',
    acoes: 'Adubar na medida, usar as bactérias que fixam nitrogênio, como na soja brasileira, e cuidar do esterco.',
    usos: 'Anestesia leve, chantilly em lata e motor de corrida.',
    fontes: [wiki('Nitrous oxide'), F.oxidoNitrosoSolo, F.fixacaoNitrogenio, F.oxidoNitrosoEpa]
  },
  'trioxido-enxofre': {
    origem: 'Nasce no próprio ar, quando o dióxido de enxofre das chaminés e dos vulcões reage com o oxigênio.',
    ambiente: 'Dura quase nada: junta-se à água das nuvens e vira ácido sulfúrico, o ingrediente mais forte da chuva ácida.',
    saude: 'É muito corrosivo e, com a umidade do ar, vira uma névoa de ácido sulfúrico.',
    acoes: 'Como ele vem do SO₂, a solução é a mesma: tirar o enxofre do combustível e filtrar a fumaça.',
    usos: 'É a etapa do meio na fabricação do ácido sulfúrico: veja o Contexto Histórico.',
    fontes: [wiki('Sulfur trioxide'), wiki('Acid rain'), F.arPernambuco]
  },

  // Polímeros

  teflon: {
    origem: 'O teflon pronto quase não reage. O problema está em um ajudante da fabricação, o PFOA, que pertence aos PFAS, os "químicos eternos".',
    ambiente: 'A ligação entre carbono e flúor é das mais fortes que existem. Por isso os PFAS não se desmancham e já foram achados em rios, peixes, ursos-polares e no sangue de quase todo mundo.',
    saude: 'A agência de câncer da OMS pôs o PFOA no grupo 1 em 2023. A panela em uso normal é segura. Só não a esqueça vazia no fogo: muito quente, a partir de uns 360 graus, ela solta gases tóxicos, que também matam pássaros.',
    acoes: 'O PFOA foi abandonado pelos grandes fabricantes até 2015 e entrou na Convenção de Estocolmo em 2019. Engolir uma lasca da panela não deve fazer mal.',
    usos: 'Panelas, fita de encanador e próteses: veja o Contexto Industrial.',
    fontes: [wiki('Polytetrafluoroethylene'), wiki('Perfluorooctanoic acid'), F.iarc, fonte('Instituto de avaliação de risco da Alemanha (BfR): panelas antiaderentes', 'https://www.bfr.bund.de/en/service/frequently-asked-questions/topic/selected-questions-and-answers-on-cookware-ovenware-and-frying-pans-with-a-non-stick-coating-made-of-ptfe/')]
  },

  // Sais

  'dicromato-potassio': {
    origem: 'De curtumes, de tingimento e de laboratórios. Também havia dicromato no antigo bafômetro.',
    ambiente: 'É cromo VI, a forma que se espalha com a água e envenena peixes e solo.',
    saude: 'Causa alergia e feridas na pele e câncer em quem o respira por anos. A cidade de Hinkley, nos Estados Unidos, teve a água contaminada por cromo VI. O processo dos moradores, em que Erin Brockovich trabalhou, acabou em 1996 com um acordo de 333 milhões de dólares e virou filme.',
    acoes: 'O que sobra se guarda como resíduo perigoso e nunca se joga na pia: os bichos da água são os que mais sofrem.',
    usos: 'Oxidante e corante: veja o Contexto Histórico.',
    lei: 'No Brasil, a água de beber pode ter até 0,05 miligrama de cromo por litro.',
    fontes: [wiki('Potassium dichromate'), wiki('Hexavalent chromium'), wiki('Hinkley groundwater contamination'), F.agua, F.iarc]
  }
};
