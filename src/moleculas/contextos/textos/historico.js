/** Contexto Histórico: substâncias comuns, sem tema próprio. Tópicos e parágrafo final em ../categorias.js. */
import { F, artigo, fonte, wiki, wikiPt } from '../fontes';

export default {
  // Ácidos inorgânicos

  'acido-borico': {
    quem: 'Wilhelm Homberg o preparou a partir do bórax por volta de 1700. Mas os sais dele, os boratos, já serviam aos gregos antigos para limpar e guardar alimentos.',
    historia: 'Em 1948 foi registrado como inseticida nos Estados Unidos. A barata pisa no pó, limpa as patas com a boca e leva o veneno para o ninho.',
    usos: 'A maior parte vai para o vidro: fibra de vidro, tela de TV e o vidro borossilicato, que aguenta o forno. Nas usinas nucleares, dissolvido na água, ele engole nêutrons e freia o reator.',
    cuidados: 'É tóxico se engolido e pode prejudicar a fertilidade e o bebê na gravidez. Isca de barata fica longe de crianças e animais.',
    curiosidade: 'Ele não solta um hidrogênio próprio, como os outros ácidos. O boro, com falta de elétrons, agarra um OH⁻ da água, e é a água que fica ácida.',
    fontes: [wiki('Boric acid'), wiki('Borosilicate glass')]
  },
  'acido-carbonico': {
    historia: 'Está em toda bebida com gás, e quase não está: de cada mil moléculas de CO₂ dissolvidas, só uma ou duas viram ácido carbônico. Por muito tempo se ensinou que ele não existia sozinho. Existe, e é bem estável, desde que não haja água por perto.',
    usos: 'Dá o azedinho da água com gás. No sangue, com o bicarbonato, segura o pH no lugar. No mar, faz o mesmo papel.',
    cuidados: 'É fraco e não faz mal à pele. Bebida ácida todo dia, porém, gasta o esmalte dos dentes.',
    curiosidade: 'Foi ele que abriu as cavernas: a chuva com gás carbônico dissolve o calcário, ano após ano, durante milhares de anos.',
    fontes: [wiki('Carbonic acid'), wiki('Carbonated water'), wiki('Calcium carbonate')]
  },
  'acido-cianidrico': {
    quem: 'A história começa em uma tinta. O azul da Prússia, de 1706, virou o ponto de partida: Pierre Macquer mostrou em 1752 que ele se partia em ferro e em um ácido, e Carl Wilhelm Scheele o preparou em 1782. Daí o nome antigo, ácido prússico.',
    historia: 'Ele derrubou uma ideia de Lavoisier, a de que todo ácido tem oxigênio. Em 1787, Claude Louis Berthollet mostrou que este não tinha.',
    usos: 'É matéria-prima de náilon e de acrílico, e dele se faz o cianeto que separa o ouro nas minas.',
    cuidados: 'É muito venenoso: impede a célula de usar o oxigênio. Só existe em fábricas com sensores e treinamento.',
    curiosidade: 'Muitas plantas o fazem para se defender. É por isso que a mandioca-brava precisa ser ralada, prensada e cozida antes de virar farinha. E algumas pessoas não sentem o cheiro de amêndoa amarga que ele tem, por causa dos genes.',
    fontes: [wiki('Hydrogen cyanide'), wiki('Cyanide'), wikiPt('Mandioca')]
  },
  'acido-clorico': {
    historia: 'Não dá para guardar puro: só existe em água fria, até perto de 30%. Mais forte que isso, ele se desmancha. Quem ficou famoso foi um sal dele, o clorato de potássio, que está na cabeça do palito de fósforo.',
    usos: 'O ácido fica no laboratório. O clorato de sódio, outro sal, é feito em grande quantidade para produzir o dióxido de cloro que branqueia o papel.',
    cuidados: 'É ácido forte e oxidante forte ao mesmo tempo. Seco sobre papel ou tecido, pode pegar fogo.',
    curiosidade: 'A série do cloro ajuda a decorar os nomes: hipocloroso tem 1 oxigênio, cloroso 2, clórico 3 e perclórico 4.',
    fontes: [wiki('Chlorine'), wiki('Chloric acid'), wiki('Sodium chlorate')]
  },
  'acido-cloroso': {
    historia: 'É o ácido do cloro mais difícil de segurar: não dá para isolar nem concentrar sem que ele se desmanche. Quem entrou na história foi o sal dele, o clorito de sódio, que é estável.',
    usos: 'O clorito de sódio branqueia tecidos e papel e serve para gerar dióxido de cloro, usado para desinfetar água e superfícies.',
    cuidados: 'Cuidado com o falso remédio que circula na internet: vendem dióxido de cloro para "curar" autismo e "inativar" vacinas. É mentira. Ele é produto de limpeza, e os sites que o vendiam foram notificados pelo Ministério da Justiça em 2024.',
    curiosidade: 'Nos ácidos do cloro, cada oxigênio a mais deixa o ácido mais forte: hipocloroso, cloroso, clórico e perclórico. Compare os quatro na lista de moléculas.',
    fontes: [wiki('Chlorine'), F.dioxidoCloro]
  },
  'acido-cromico': {
    historia: 'Por décadas, todo laboratório teve um balde de "mistura sulfocrômica", que deixava o vidro brilhando. Também foi ele que levou o cromado aos para-choques e às torneiras.',
    usos: 'Ainda serve para cromar metais, com controle rígido. Nos laboratórios, detergentes próprios tomaram o lugar dele.',
    cuidados: 'Tem cromo VI, que causa câncer, queima a pele e envenena a água. Não se joga na pia.',
    curiosidade: 'A cor conta a história: o laranja é cromo VI e, quando ele gasta a força oxidando alguma coisa, vira o verde do cromo III.',
    fontes: [wiki('Chromic acid'), wiki('Hexavalent chromium')]
  },
  'acido-fosforico': {
    historia: 'Ficou famoso no refrigerante de cola: é ele que dá o azedo e ajuda a conservar. No rótulo, aparece como acidulante ou INS 338.',
    usos: 'Cerca de 90% vira adubo. O resto está em refrigerantes, geleias, removedores de ferrugem e em um tipo de célula a combustível. O dentista passa um gel dele no dente antes da restauração, para a resina grudar.',
    cuidados: 'Não está entre os ácidos mais fortes, mas concentrado queima a pele e os olhos. Refrigerante de cola demais pode gastar o esmalte dos dentes e favorecer pedra nos rins de quem já teve.',
    curiosidade: 'No corpo, o fosfato dá dureza aos ossos e aos dentes: ali ficam de 85% a 90% de todo o fósforo de um adulto.',
    fontes: [wiki('Phosphoric acid'), wiki('Phosphorus')]
  },
  'acido-fosforoso': {
    historia: 'Engana em prova: a fórmula H₃PO₃ tem três hidrogênios, mas só dois saem na água. O terceiro está ligado direto no fósforo, e não no oxigênio, e dali não se solta.',
    usos: 'Os sais dele, os fosfitos, ajudam a proteger videiras: veja o Contexto Agrícola. Na indústria, vira aditivo de PVC e produto que evita crosta em canos e caldeiras.',
    cuidados: 'Queima a pele e os olhos. Aquecido, pode soltar fosfina, um gás muito tóxico.',
    curiosidade: 'Uma letra muda tudo: fosforoso tem três oxigênios, e fosfórico, quatro. O final "oso" é sempre o que tem menos oxigênio.',
    fontes: [wiki('Phosphorus'), wiki('Phosphorous acid')]
  },
  'acido-hipocloroso': {
    quem: 'O francês Antoine Balard, o mesmo que descobriu o bromo, o obteve em 1834.',
    historia: 'É o verdadeiro trabalhador da água clorada: quando se põe cloro ou água sanitária na água, quem mata os micróbios é, sobretudo, o ácido hipocloroso que se forma.',
    usos: 'Está na água da torneira, na piscina e em produtos para lavar feridas e superfícies. Puro não se guarda, porque se desmancha.',
    cuidados: 'Misturar água sanitária com vinagre, limpador de vaso ou outro ácido faz o equilíbrio andar para trás e solta gás cloro, tóxico.',
    curiosidade: 'Seu corpo também o fabrica: glóbulos brancos usam ácido hipocloroso para matar as bactérias que engolem. Veja o Contexto Medicinal.',
    fontes: [wiki('Chlorine'), wiki('Hypochlorous acid'), F.misturas]
  },
  'acido-hipofosforoso': {
    quem: 'O francês Pierre Louis Dulong o preparou em 1816.',
    historia: 'É outra pegadinha de prova: a fórmula H₃PO₂ tem três hidrogênios, e só um sai como ácido. Os outros dois estão presos ao fósforo.',
    usos: 'Um sal dele cobre peças de metal, e até de plástico, com níquel sem usar eletricidade. É assim que se protegem peças de máquina e se prepara plástico para ser cromado.',
    cuidados: 'É corrosivo e, aquecido, solta fosfina, um gás tóxico. A Polícia Federal controla a venda.',
    fontes: [wiki('Phosphorus'), wiki('Hypophosphorous acid'), F.policiaFederal]
  },
  'acido-nitrico': {
    quem: 'Alquimistas europeus já o descreviam por volta de 1300, com o nome de água-forte. No século XVII, Johann Glauber o destilava do salitre. Em 1785, Henry Cavendish o obteve com faíscas elétricas no ar úmido.',
    historia: 'Misturado com ácido clorídrico vira água régia, que dissolve até ouro. Quando os nazistas ocuparam a Dinamarca, na Segunda Guerra, George de Hevesy dissolveu nela duas medalhas do Nobel, para que não fossem levadas. O líquido passou a guerra em uma prateleira, sem que ninguém desconfiasse, e depois as medalhas foram refeitas com o mesmo ouro.',
    usos: 'A maior parte vira adubo. Também faz náilon, limpa aço inoxidável e grava placas de metal, a técnica artística chamada água-forte.',
    cuidados: 'Queima a pele e a deixa amarela, porque reage com a queratina. Se respingar, lave com muita água por pelo menos 15 minutos.',
    curiosidade: 'Ourives pingam uma gota dele para saber se uma joia tem pouco ouro na liga.',
    fontes: [wiki('Nitric acid'), wiki('Aqua regia')]
  },
  'acido-nitroso': {
    quem: 'Carl Wilhelm Scheele o descobriu no século XVIII e lhe deu um nome comprido: "ácido flogisticado do salitre".',
    historia: 'Em 1858, Peter Griess viu que ele transforma aminas em sais que geram cores vivas. Daí nasceram os corantes azo, que tingem roupas e papéis até hoje.',
    usos: 'Ninguém o vende em frasco: ele só existe em solução, fria, e logo se desmancha. Aparece no ar poluído das cidades e no estômago, a partir do nitrito que conserva presunto e salsicha.',
    cuidados: 'Com certas aminas forma nitrosaminas, ligadas ao câncer. Por isso a quantidade de nitrito nos embutidos tem limite.',
    fontes: [wiki('Nitrogen'), wiki('Nitrous acid'), F.aditivosAnvisa]
  },
  'acido-perclorico': {
    quem: 'O químico austríaco Friedrich von Stadion o descobriu por volta de 1815.',
    historia: 'Em 20 de fevereiro de 1947, em Los Angeles, uma oficina que usava uma mistura dele para polir metal explodiu. Morreram 17 pessoas, 150 ficaram feridas e cerca de 250 casas foram danificadas.',
    usos: 'Dele saem os percloratos, que levam o oxigênio dentro dos foguetes de combustível sólido.',
    cuidados: 'É o mais estável dos ácidos do cloro com oxigênio, mas, concentrado, explode em contato com madeira, papel, óleo ou qualquer material orgânico.',
    curiosidade: 'Há percloratos no solo de Marte, o que preocupa quem planeja plantar ou beber água por lá.',
    fontes: [wiki('Chlorine'), wiki('Perchloric acid'), wiki('Perchlorate')]
  },
  'acido-sulfurico': {
    quem: 'Alquimistas árabes e europeus já o conheciam como óleo de vitríolo, porque saía do vitríolo, um sulfato de ferro. Em 1746, John Roebuck passou a fabricá-lo em câmaras de chumbo, em Birmingham, na Inglaterra.',
    historia: 'Virou termômetro da indústria: ainda em 2002, a quantidade de ácido sulfúrico que um país fazia era vista como bom sinal da força das fábricas dele. O processo de hoje é de 1831, de Peregrine Phillips.',
    usos: 'É um dos produtos químicos mais fabricados do mundo, com cerca de 260 milhões de toneladas em 2022. A maior parte vira adubo. Também está na bateria do carro, nos detergentes e em desentupidores.',
    cuidados: 'Queima a pele e pode cegar. Para diluir, é sempre o ácido na água, devagar, e nunca a água no ácido: o calor faz a mistura ferver e espirrar. A Polícia Federal controla a venda.',
    curiosidade: 'As nuvens de Vênus são feitas dele. E, sobre o açúcar, ele arranca a água e deixa crescer uma coluna preta de carvão.',
    fontes: [wiki('Sulfuric acid'), F.policiaFederal]
  },
  'acido-sulfuroso': {
    historia: 'É um ácido de fama ruim com os livros: ninguém consegue guardá-lo na água. Quando o dióxido de enxofre se dissolve, os instrumentos veem o gás dissolvido e o íon bissulfito, e não a molécula H₂SO₃. Ela só foi vista sozinha em 1988, como gás.',
    usos: 'A solução de SO₂ em água, que leva o nome dele, clareia sem cloro e mata micróbios. Os sulfitos, seus sais, conservam o vinho e as frutas secas.',
    cuidados: 'Solta dióxido de enxofre, que irrita os pulmões, sobretudo os de quem tem asma.',
    curiosidade: 'É um passo da chuva ácida: a fumaça com SO₂ encontra a água da nuvem, passa por ele e termina em ácido sulfúrico.',
    fontes: [wiki('Sulfurous acid'), wiki('Sulfur dioxide')]
  },
  'acido-bromidrico': {
    historia: 'É o irmão do meio da família dos ácidos com halogênio: mais forte que o clorídrico e mais fraco que o iodídrico. Quanto maior o átomo, mais comprida a ligação com o hidrogênio, e mais fácil ele escapar.',
    usos: 'Serve para fazer brometos, os sais do bromo, e para pôr bromo em moléculas que viram remédios e outros produtos.',
    cuidados: 'É um dos ácidos mais fortes. Queima a pele e os olhos, e o gás ataca os pulmões.',
    curiosidade: 'No vapor é o gás HBr, sem cor. Na água vira ácido, porque quase toda molécula entrega o hidrogênio.',
    fontes: [wiki('Hydrogen bromide'), wiki('Hydrobromic acid')]
  },
  'cloreto-hidrogenio': {
    quem: 'Por volta do ano 900, o sábio persa Al-Razi aqueceu sais e soltou esse gás, talvez a primeira forma de obtê-lo. No século XVII, Johann Glauber descreveu o método que a indústria usaria depois. O nome "ácido clorídrico" é de Gay-Lussac, de 1814.',
    historia: 'Na Revolução Industrial, as fábricas de soda soltavam HCl pela chaminé, e a fumaça ácida estragava tudo em volta. Em 1863 o Reino Unido aprovou a Lei dos Álcalis, que obrigou a prender o gás em água: uma das primeiras leis contra a poluição do ar.',
    usos: 'Está no seu estômago: mantém o pH entre 1 e 2, ajuda a digerir proteínas e mata micróbios. Na indústria, tira a ferrugem do aço e entra na fabricação do PVC. Em casa, é o ácido muriático da limpeza pesada.',
    cuidados: 'Queima a pele e os olhos, e o vapor irrita a respiração. Misturado com água sanitária, solta gás cloro, que é tóxico. A Polícia Federal controla a venda do ácido concentrado.',
    curiosidade: '"Muriático" vem da palavra latina para salmoura: o ácido era feito com sal de cozinha.',
    fontes: [wiki('Hydrochloric acid'), F.misturas, F.policiaFederal]
  },
  'acido-fluoridrico': {
    quem: 'Andreas Marggraf o caracterizou em 1764, mas os vidreiros já o usavam desde 1720 para gravar desenhos.',
    historia: 'Foi dele que muita gente tentou tirar o flúor no século XIX, e vários se feriram. Só Henri Moissan conseguiu, em 1886.',
    usos: 'Grava vidro, ajuda a fabricar chips de computador e é a porta de entrada do flúor na indústria: dele saem o teflon e os gases de geladeira.',
    cuidados: 'Na tabela ele é um ácido fraco, mas é dos mais perigosos: atravessa a pele e prende o cálcio e o magnésio do sangue. O socorro usa gluconato de cálcio e tem de ser rápido, mesmo quando quase não dói.',
    curiosidade: 'Ataca o vidro, coisa que os outros ácidos não fazem. Por isso é guardado em frasco de plástico.',
    fontes: [wiki('Fluorine'), wiki('Hydrofluoric acid')]
  },
  'acido-iodidrico': {
    historia: 'Na família HF, HCl, HBr e HI, é o ácido mais forte. O iodo é grande, a ligação com o hidrogênio é comprida e fraca, e o hidrogênio sai com facilidade.',
    usos: 'Ajuda a fabricar ácido acético em escala industrial, no processo Cativa, e põe iodo em outras moléculas.',
    cuidados: 'É corrosivo, e o gás ataca os pulmões. A Polícia Federal controla a venda, porque ele é desviado para fazer drogas.',
    curiosidade: 'O frasco esquecido aberto fica marrom: o oxigênio do ar leva o hidrogênio e deixa iodo.',
    fontes: [wiki('Iodine'), wiki('Hydroiodic acid'), F.policiaFederal]
  },
  'sulfeto-hidrogenio': {
    quem: 'Carl Wilhelm Scheele descobriu do que ele é feito, em 1777, na Suécia.',
    historia: 'É o cheiro de ovo podre. Ele escurece a prata, porque forma sulfeto de prata, e estragou pinturas antigas em que o branco era de chumbo.',
    usos: 'O gás tirado do petróleo e do gás natural vira enxofre puro, pelo processo Claus. É dali que sai quase todo o enxofre de hoje. Também serve para separar metais em laboratório.',
    cuidados: 'Muito tóxico: em quantidade grande ele desliga o olfato, e a pessoa acha que o gás foi embora. Fossas, bueiros e tanques só com equipe treinada.',
    curiosidade: 'No fundo do mar, perto de fontes quentes, há bichos que vivem dele, sem luz do sol: bactérias tiram energia do gás e alimentam vermes gigantes, que não têm boca.',
    fontes: [wiki('Hydrogen sulfide'), wiki('Claus process'), wiki('Hydrothermal vent')]
  },

  // Alótropos

  'ciclocarbono-18': {
    quem: 'Equipes da IBM, em Zurique, e da Universidade de Oxford o fizeram e viram em 2019, mexendo em uma molécula de cada vez com a ponta de um microscópio.',
    historia: 'A dúvida era se um anel só de carbono teria todas as ligações iguais ou se alternaria simples e triplas. A imagem respondeu: alterna.',
    usos: 'Só pesquisa. Ele parece se comportar como semicondutor, o que interessa a quem sonha com circuitos do tamanho de uma molécula.',
    curiosidade: 'Só dura muito frio: acima de 151 graus negativos, desmancha-se de repente e vira carbono comum.',
    fontes: [wiki('Cyclo(18)carbon'), artigo('o primeiro ciclocarbono, na revista Science', '10.1126/science.aay1914')]
  },
  diamante: {
    historia: 'No Brasil, garimpeiros que buscavam ouro acharam diamantes no arraial do Tejuco, em Minas Gerais. Em 1729 Portugal reconheceu a descoberta e depois fechou a região para controlar cada pedra. O trabalho era de gente escravizada. O arraial hoje se chama Diamantina.',
    usos: 'Joia, broca e serra: veja o Contexto Industrial.',
    curiosidade: 'Quase todo diamante natural tem de 1 bilhão a 3,5 bilhões de anos: é mais velho que os dinossauros, as árvores e os peixes. Subiu do fundo da Terra em erupções de vulcões.',
    fontes: [wiki('Diamond'), wikiPt('Diamantina')]
  },
  enxofre: {
    quem: 'É um dos elementos conhecidos desde a Antiguidade, porque aparece puro, amarelo, na beira de vulcões. Em 1777, Lavoisier já o usava para estudar a queima.',
    historia: 'Na Odisseia, de Homero, Ulisses manda queimar enxofre para limpar a casa. Na China, ele entrou na pólvora. Em 1839, Charles Goodyear viu que ele deixa a borracha firme e elástica.',
    usos: 'A maior parte vira ácido sulfúrico, que vai para o adubo. O resto está na borracha dos pneus, na pólvora, no palito de fósforo e em sabonetes para a pele.',
    cuidados: 'O pó quase não é tóxico. Queimado, solta dióxido de enxofre, que sufoca.',
    curiosidade: 'Ele é amarelo e sem cheiro. O fedor de ovo podre vem de compostos dele. E a cor da lua Io, de Júpiter, é enxofre de vulcão.',
    fontes: [wiki('Sulfur'), wiki('Vulcanization')]
  },
  'enxofre-s6': {
    quem: 'O químico francês Rodolphe Engel preparou o S₆ em 1891.',
    historia: 'O enxofre gosta de formar anéis. O mais comum é a coroa de oito átomos, o S₈, mas existem anéis de seis, sete, doze e até vinte.',
    usos: 'Aparece em pequena quantidade dentro do enxofre comum. Puro, serve para estudar como um mesmo elemento forma moléculas diferentes.',
    curiosidade: 'Mudou o anel, mudou a cor: o S₈ é amarelo, e o S₆, laranja avermelhado.',
    fontes: [wiki('Sulfur'), wiki('Allotropes of sulfur')]
  },
  'fosforo-branco': {
    quem: 'Hennig Brand, alquimista de Hamburgo, o descobriu em 1669. Procurava a pedra filosofal, que transformaria metais em ouro, e destilou urina até sobrar uma cera que brilhava no escuro.',
    historia: 'Foi o primeiro elemento com descobridor conhecido pelo nome. No século XIX virou a cabeça dos palitos de fósforo, e quem trabalhava nas fábricas adoecia: o osso da mandíbula apodrecia. As operárias de Londres fizeram greve em 1888, e em 1906 um tratado assinado em Berna baniu esses palitos.',
    usos: 'Hoje é matéria-prima da indústria: dele sai o ácido fosfórico puro usado em alimentos.',
    cuidados: 'Pega fogo sozinho no ar, às vezes já perto dos 30 graus, e é muito tóxico. Por isso é guardado debaixo de água.',
    curiosidade: 'Fósforo quer dizer "portador da luz". O brilho vem da reação lenta com o oxigênio do ar.',
    fontes: [wiki('Phosphorus'), wiki('Phosphoric acid'), fonte('Sociedade Americana de Química (ACS): quem achou os elementos', 'https://www.acs.org/content/dam/acsorg/education/outreach/ncw/plan-an-event/educational-resources/who-found-the-elements-am.pdf')]
  },
  'fosforo-preto': {
    quem: 'O físico Percy Bridgman o descobriu em 1914, ao espremer fósforo branco com uma pressão enorme. Em 1946 ganhou o Nobel de Física pelo que descobriu sobre altas pressões.',
    historia: 'Ficou cem anos quase esquecido. Em 2014, cientistas tiraram dele folhas de poucos átomos de espessura, o fosforeno, parente do grafeno, e ele voltou à moda.',
    usos: 'Continua no laboratório, em pesquisas de transistores, baterias e sensores.',
    curiosidade: 'Parece grafite: é escuro, solta lascas e conduz eletricidade. É a forma mais estável do fósforo e a que menos reage.',
    fontes: [wiki('Phosphorus'), wiki('Allotropes of phosphorus'), wiki('Phosphorene')]
  },
  'fosforo-roxo': {
    quem: 'O alemão Johann Wilhelm Hittorf obteve os cristais em 1865, deixando o fósforo se formar de novo dentro de chumbo derretido. Por isso ele também se chama fósforo de Hittorf.',
    historia: 'A estrutura só foi decifrada em 1969, por Thurn e Krebs: os átomos formam tubos compridos, e os tubos se cruzam em 90 graus. O modelo desta página usa as posições que eles mediram.',
    usos: 'Fica no laboratório. Folhas muito finas dele são estudadas para fazer componentes eletrônicos e sensores de luz.',
    curiosidade: 'Branco, vermelho, roxo e preto são o mesmo elemento. Só muda como cada átomo se liga aos vizinhos, e isso decide se ele brilha no escuro, acende o palito ou conduz eletricidade.',
    fontes: [wiki('Phosphorus'), wiki('Allotropes of phosphorus'), artigo('fósforo violeta em sensores de luz', '10.1002/smll.202301463'), fonte('Banco de cristais COD: fósforo de Hittorf (Thurn e Krebs, 1969)', 'https://www.crystallography.net/cod/2107377.html')]
  },
  'fosforo-vermelho': {
    quem: 'Anton von Schrötter, em Viena, mostrou em dezembro de 1847 que o pó vermelho que aparecia no fósforo branco era o mesmo elemento, com os átomos ligados de outro jeito.',
    historia: 'Acabou com o envenenamento nas fábricas de palitos. No fósforo de segurança, criado na Suécia, ele fica na lixa da caixa, e não na cabeça do palito. Por isso o palito quase só acende na própria caixa.',
    usos: 'Está na lixa da caixa de fósforos e em plásticos que resistem ao fogo.',
    cuidados: 'É bem menos perigoso que o branco: não brilha nem pega fogo sozinho. Mas acende com atrito, e a Polícia Federal controla a venda.',
    curiosidade: 'O branco vira vermelho devagar, só com a luz do sol.',
    fontes: [wiki('Phosphorus'), wiki('Allotropes of phosphorus'), wiki('Match'), F.policiaFederal]
  },
  fulereno: {
    quem: 'Harold Kroto, Robert Curl e Richard Smalley o descobriram em 1985, nos Estados Unidos, ao vaporizar grafite com laser. Ganharam o Nobel de 1996.',
    historia: 'Eles imitavam o que acontece em estrelas velhas e viram sempre uma massa de 60 carbonos. Só uma gaiola fechada explicava, com 12 pentágonos e 20 hexágonos, igual a uma bola de futebol. O nome homenageia Buckminster Fuller, arquiteto de cúpulas com esse desenho.',
    usos: 'Muita pesquisa e pouco produto até agora: células solares de plástico, lubrificantes e supercondutores.',
    cuidados: 'Não se conhece efeito grave, mas o pó fino não deve ser respirado.',
    curiosidade: 'Existe em pequena quantidade na fuligem e também no espaço, em volta de estrelas. É preto quando sólido e roxo quando dissolvido.',
    fontes: [wiki('Buckminsterfullerene'), wiki('Fullerene')]
  },
  grafite: {
    quem: 'Antes de 1565 acharam uma jazida enorme em Borrowdale, na Inglaterra. Os pastores usavam os pedaços para marcar ovelhas. O nome, que quer dizer "pedra de escrever", é de 1789, de Abraham Gottlob Werner.',
    historia: 'Pensava-se que fosse um tipo de chumbo, e em inglês a mina do lápis ainda se chama "lead", chumbo. Ela nunca teve chumbo. O grafite inglês também forrou moldes de bala de canhão, que saíam mais redondas.',
    usos: 'Lápis, em que vai misturado com argila, lubrificante seco, eletrodos de fornos de aço e baterias. O Brasil está entre os grandes exportadores.',
    cuidados: 'Não é tóxico. O pó, respirado por anos em minas e fábricas, é que faz mal.',
    curiosidade: 'Ao escrever, você descasca camadas de carbono, que ficam no papel. Uma camada só, com um átomo de espessura, é o grafeno.',
    fontes: [wiki('Graphite'), wiki('Pencil')]
  },

  // Bases inorgânicas

  amonia: {
    quem: 'O nome vem do templo do deus Amon, no oásis de Siwa, no Egito, perto do qual se colhia um sal dela. Joseph Black separou o gás em 1756, e Joseph Priestley, que o obteve em 1773, o chamou de "ar alcalino".',
    historia: 'Na Roma antiga, lavava-se roupa com urina fermentada, que solta amônia. No começo do século XX, Fritz Haber conseguiu fazê-la com o nitrogênio do ar, e Carl Bosch levou a reação para a fábrica, em 1913. Estima-se que quase metade da comida do mundo dependa disso.',
    usos: 'A maior parte vira adubo. Também gela frigoríficos e pistas de patinação, limpa vidros e faz plásticos e náilon.',
    cuidados: 'O gás queima os olhos e os pulmões. Nunca misture limpador com amoníaco e água sanitária.',
    curiosidade: 'Ela era o segredo dos "sais de cheiro" que acordavam quem desmaiava na Inglaterra do século XIX. Atletas ainda os cheiram antes de levantar peso.',
    fontes: [wiki('Ammonia'), wiki('Haber process'), wiki('Smelling salts'), F.misturas]
  },
  'hidroxido-bario': {
    historia: 'É uma das poucas bases fortes que não esconde carbonato: se pegar gás carbônico do ar, o carbonato de bário cai no fundo e a água fica limpa. Por isso virou base de confiança nas análises de laboratório.',
    usos: 'Nas análises, mostra quanto ácido fraco há em uma amostra. Também tira o sulfato de produtos químicos, porque o sulfato de bário não se dissolve.',
    cuidados: 'É corrosivo e venenoso, como todo sal de bário que se dissolve na água. O sulfato de bário, usado como contraste em exames, só é seguro porque não se dissolve.',
    curiosidade: 'Misturado a um sal de amônio, os dois sólidos roubam tanto calor em volta que a mistura congela a água debaixo do frasco.',
    fontes: [wiki('Barium hydroxide'), wiki('Barium')]
  },
  'hidroxido-calcio': {
    historia: 'É a cal hidratada, uma das primeiras químicas da construção: queima-se o calcário, joga-se água, e a massa endurece de novo na parede ao pegar gás carbônico do ar. A pedra volta a ser pedra.',
    usos: 'Está na argamassa e na pintura de cal, clareia o caldo de cana na usina de açúcar e trata água e esgoto. Na América Central e no México, cozinhar o milho com ela é tradição antiga, que amolece a casca e libera a vitamina B3 do grão.',
    cuidados: 'Irrita a pele e pode queimar os olhos. Quem mexe com cal precisa de luvas e óculos.',
    curiosidade: 'Quase tudo se dissolve melhor na água quente. Ela, não: dissolve melhor na fria. E a água de cal fica branca quando se sopra nela com um canudo, por causa do gás carbônico da respiração, um teste clássico de escola.',
    fontes: [wiki('Calcium hydroxide'), wiki('Lime (material)'), wiki('Nixtamalization')]
  },
  'hidroxido-ferro': {
    historia: 'É parente próximo do ocre amarelo, um dos primeiros pigmentos da humanidade: uma das cores das pinturas nas cavernas. O minério da mesma família, a limonita, é explorado para tirar ferro desde pelo menos 400 a.C.',
    usos: 'Dá cor amarela a tintas, cosméticos e tatuagens, com o nome de Pigment Yellow 42. Na água, seus flocos agarram a sujeira, e filtros feitos com ele prendem o fosfato dos aquários.',
    cuidados: 'Tem pouca toxicidade. O pó fino, como qualquer poeira, não deve ser respirado.',
    curiosidade: 'A fórmula Fe(OH)₃ é uma simplificação da escola. O sólido de verdade é uma mistura de óxido e hidróxido com água, e a ferrugem também tem isso.',
    fontes: [wiki('Iron(III) oxide-hydroxide'), wiki('Ochre'), wiki('Limonite'), wiki('Rust')]
  },
  'hidroxido-litio': {
    historia: 'Ele limpa o ar dos astronautas: prende o gás carbônico que a tripulação solta ao respirar. Em 1970, na Apollo 13, os filtros do módulo lunar eram poucos, e os do outro módulo tinham formato diferente. A equipe em terra ensinou a adaptá-los com papelão, plástico e fita, e os três voltaram vivos.',
    usos: 'Hoje a maior parte vai para as baterias de íons de lítio. Também engrossa a graxa que aguenta calor e água, comum em carros.',
    cuidados: 'É base forte e queima a pele e os olhos.',
    curiosidade: 'Foi escolhido para o espaço por ser leve: o lítio é o metal mais leve da tabela, e cada grama conta no foguete.',
    fontes: [wiki('Lithium hydroxide'), wiki('Apollo 13')]
  },
  'hidroxido-potassio': {
    quem: 'Por muito tempo se fez assim: cinza de madeira dava a potassa, a potassa com cal dava o hidróxido. Só no fim do século XIX a eletrólise do cloreto de potássio tomou o lugar da receita.',
    historia: 'O nome do elemento potássio, dado por Humphry Davy em 1807, nasceu dessa cinza. Potassa quer dizer "cinza de panela" (em inglês, "pot ash"): a água da cinza era fervida em panelas até secar.',
    usos: 'É a base dos sabões moles e líquidos, enquanto a soda faz o sabão em barra. Também está nas pilhas alcalinas e na fabricação de biodiesel.',
    cuidados: 'É tão corrosivo quanto a soda cáustica. A sensação escorregadia ao encostar nele é a gordura da pele virando sabão: lave na hora com muita água.',
    curiosidade: 'As pastilhas de KOH ficam meladas em poucos minutos, porque puxam a umidade do ar.',
    fontes: [wiki('Potassium hydroxide'), wiki('Potash'), fonte('Wordorigins: a origem de potassa e potássio', 'https://wordorigins.org/big-list-entries/potassium-potash')]
  },
  'hidroxido-sodio': {
    quem: 'Um livro árabe do fim do século XIII, escrito por um rei do Iêmen, já traz a receita: passar água por uma mistura de soda, tirada da cinza de plantas, com cal. Os fabricantes de sabão a usavam.',
    historia: 'Durante séculos a soda dependeu de cinza e de cal. Hoje ela sai da água com sal: a corrente elétrica separa a salmoura em soda cáustica, cloro e hidrogênio.',
    usos: 'Faz sabão, papel e tecido, separa o alumínio da bauxita, trata a água e desentope pia. No desentupidor, transforma a gordura do cano em sabão, que a água leva. É ela também que dá a casca escura e brilhante ao pretzel.',
    cuidados: 'Queima a pele e pode cegar, e muitas vezes a queimadura começa sem dor. Ao dissolver, ponha a soda na água, aos poucos, porque a mistura esquenta muito. Use luvas e óculos e guarde longe de crianças.',
    curiosidade: 'Ela come alumínio e solta hidrogênio. Em 1986, no Reino Unido, um caminhão com tanque de alumínio foi carregado por engano com soda, e a pressão do gás estragou o tanque.',
    fontes: [wiki('Sodium hydroxide'), wiki('Soap')]
  },

  // Bases nitrogenadas

  adenina: {
    quem: 'Albrecht Kossel a encontrou em 1885, em uma amostra de pâncreas, e tirou o nome da palavra grega para glândula.',
    historia: 'Em 1961, Joan Oró e um colega mostraram que ela se forma em água só com amônia e cianeto de hidrogênio. A conta fecha: C₅H₅N₅ são cinco moléculas de HCN. Foi uma pista importante de como a vida pode ter começado.',
    usos: 'Está no DNA e no RNA de todos os seres vivos, no ATP, que carrega energia, e no NAD e no FAD, que ajudam a célula a respirar.',
    curiosidade: 'Em 2011, a NASA analisou meteoritos e concluiu que peças do DNA e do RNA, como a adenina, podem se formar no espaço.',
    fontes: [wiki('Adenine')]
  },
  citosina: {
    quem: 'Albrecht Kossel e Albert Neumann a descobriram e lhe deram o nome em 1894, trabalhando com o timo de bezerros.',
    historia: 'A estrutura foi proposta em 1903, e no mesmo ano a molécula foi feita em laboratório.',
    usos: 'Está no DNA e no RNA de todos os seres vivos. É a mais instável das letras: às vezes perde a amina e vira uracila, e a célula precisa consertar o erro para não sofrer mutação.',
    curiosidade: 'Em 1998, pesquisadores de Oxford usaram a citosina em um computador quântico de dois qubits, uma das primeiras demonstrações desse tipo. Em 2022, cientistas mostraram que ela também existe em meteoritos.',
    fontes: [wiki('Cytosine'), artigo('as letras do DNA e do RNA em meteoritos (2022)', '10.1038/s41467-022-29612-x')]
  },
  guanina: {
    quem: 'Julius Bodo Unger a isolou em 1844 do guano, o excremento de aves marinhas vendido como adubo. O nome, de 1846, vem daí.',
    historia: 'Ela já era usada sem que ninguém soubesse. Em 1656, em Paris, um artesão chamado Jaquin tirou das escamas de um peixe a "essência de pérola", para fazer pérolas falsas. Só em 1861 se descobriu que o brilho era guanina. Emil Fischer determinou a estrutura entre 1882 e 1906.',
    usos: 'Além de ser letra do DNA e do RNA, dá o brilho perolado de cosméticos, tintas e pérolas artificiais.',
    curiosidade: 'É guanina o espelho que faz a pele dos peixes brilhar e os olhos do crocodilo refletirem a luz no escuro.',
    fontes: [wiki('Guanine')]
  },
  timina: {
    quem: 'Albrecht Kossel e Albert Neumann a isolaram em 1893 do timo de bezerros. É dessa glândula que vem o nome.',
    historia: 'É a letra que diferencia o DNA do RNA: o DNA usa timina, e o RNA, uracila. A diferença entre as duas é um só grupo metila.',
    usos: 'Está no DNA de todos os seres vivos. Quando duas timinas vizinhas recebem luz ultravioleta, podem se grudar e entortar o DNA: é um dos estragos do sol sem proteção.',
    curiosidade: 'Em 2015, a NASA formou timina, uracila e citosina em laboratório, imitando as condições do espaço.',
    fontes: [wiki('Thymine'), wiki('Cytosine')]
  },
  uracila: {
    quem: 'O nome é de 1885, do químico alemão Robert Behrend, que mexia com o ácido úrico. Quem a achou na natureza foi Alberto Ascoli, em 1900, ao quebrar o material do núcleo das leveduras.',
    historia: 'Ela responde a uma pergunta boa: por que o RNA usa uracila e o DNA usa timina, que é uma uracila com um grupo metila? Uma explicação aceita é que a citosina às vezes vira uracila sozinha. Como o DNA usa timina, a célula sabe que uracila ali é erro e pode consertar.',
    usos: 'Está no RNA de todos os seres vivos e serve de ponto de partida para remédios e herbicidas.',
    curiosidade: 'Ela já foi encontrada fora da Terra: no meteorito Murchison e nas amostras do asteroide Ryugu, trazidas por uma sonda japonesa e analisadas em 2023.',
    fontes: [wiki('Uracil')]
  },

  // Biomoléculas

  glicina: {
    quem: 'Henri Braconnot a obteve em 1820, na França, ao tratar gelatina com ácido sulfúrico. Achou que fosse um açúcar, por causa do gosto doce. Só em 1838 Jean-Baptiste Boussingault mostrou que ela tinha nitrogênio.',
    historia: 'Foi um dos primeiros aminoácidos conhecidos. E é o único dos comuns que não tem versão esquerda e direita: o carbono do meio carrega dois hidrogênios iguais.',
    usos: 'Está em quase todas as proteínas e é cerca de 35% do colágeno. Também é aditivo que realça o sabor e matéria-prima da indústria química.',
    curiosidade: 'Ela existe no espaço. Apareceu no meteorito Murchison, em 1970, na poeira do cometa Wild 2 trazida pela sonda Stardust, com confirmação em 2009, e em 2016 a sonda Rosetta a detectou no cometa 67P.',
    fontes: [wiki('Glycine')]
  },
  sacarose: {
    quem: 'A cana saiu da Ásia, passou pela Índia, onde se aprendeu a fazer cristais de açúcar, e chegou ao Mediterrâneo com os árabes. No Brasil, foi plantada em Itamaracá, em Pernambuco, em 1516.',
    historia: 'O açúcar foi a primeira grande riqueza do Brasil colônia e foi feito por gente escravizada, indígena e africana. Cerca de 12,5 milhões de africanos foram embarcados à força para as Américas, e boa parte veio para cá. A doçura da Europa custou isso.',
    usos: 'Adoça, conserva geleias e, fermentada, vira cachaça e etanol. O Brasil colhe cerca de 40% da cana do mundo.',
    cuidados: 'Em excesso, ajuda a causar cárie, obesidade e diabetes: veja o Contexto Medicinal.',
    curiosidade: 'Ela é glicose e frutose de mãos dadas. O caramelo é o que acontece quando o calor solta essas mãos.',
    fontes: [wiki('Sucrose'), wikiPt('Ciclo do açúcar'), wikiPt('Escravidão no Brasil'), wiki('Sugarcane')]
  },

  // Complexos de coordenação

  diaminprata: {
    quem: 'É o coração do reagente do químico alemão Bernhard Tollens, que viveu de 1841 a 1918.',
    historia: 'Ele resolveu uma dúvida de laboratório: como separar um aldeído de uma cetona, que se parecem tanto? O aldeído tira a prata do complexo, e ela se deposita no vidro como um espelho. A cetona, em geral, não faz nada.',
    usos: 'Serve de teste para aldeídos e açúcares e para pratear vidro, como o de dentro das garrafas térmicas.',
    cuidados: 'Prepara-se na hora e joga-se fora logo depois do uso, do jeito certo. Guardado, forma um pó preto que explode.',
    curiosidade: 'Os dois NH₃ ficam em linha reta, um de cada lado da prata. É uma das poucas geometrias lineares em complexos.',
    fontes: [wiki('Tollens\' reagent')]
  },
  ferroceno: {
    quem: 'Foi achado por engano, e duas vezes, por grupos que queriam outra coisa. Em 1951, Peter Pauson e Thomas Kealy publicaram o pó laranja que ninguém esperava.',
    historia: 'Ninguém entendia como o ferro se prendia ali. A resposta parecia maluca: ele está no meio de dois anéis de carbono, como o recheio de um sanduíche. A ideia abriu um campo novo da química e deu o Nobel de 1973 a Ernst Otto Fischer e Geoffrey Wilkinson.',
    usos: 'Aditivo de combustível, para o motor não bater pino, e peça de catalisadores e sensores. Também é estudado em remédios contra câncer e malária.',
    cuidados: 'É nocivo se engolido e pega fogo.',
    curiosidade: 'Ele tem cheiro de cânfora e aguenta 400 graus sem se desmanchar.',
    fontes: [wiki('Ferrocene')]
  },
  'cobalto-aqua': {
    historia: 'O cobalto com seis águas em volta é rosa. Tire a água, com calor ou com muito cloreto, e ele fica azul. É uma das trocas de cor mais usadas para mostrar que uma reação química anda para os dois lados.',
    usos: 'É a cor da solução de sais de cobalto no laboratório. Também é a cor dos saquinhos antigos de sílica gel quando já estão cheios de umidade.',
    cuidados: 'Sais de cobalto são tóxicos, dão alergia na pele e são suspeitos de causar câncer. Hoje muitos indicadores de umidade usam outra substância.',
    curiosidade: 'Dá para escrever com ele uma carta invisível: a tinta rosada, bem fraca, some no papel e aparece azul quando se aquece.',
    fontes: [wiki('Cobalt(II) chloride')]
  },
  hexaamincobalto: {
    quem: 'O suíço Alfred Werner explicou este complexo em 1893, com 26 anos: seis amônias em volta do cobalto, nos cantos de um octaedro.',
    historia: 'Antes dele, ninguém entendia por que o cobalto, de carga +3, segurava mais seis moléculas inteiras. A ideia deu a Werner o Nobel de Química de 1913.',
    usos: 'Quase só pesquisa: ajuda a estudar a estrutura do DNA e do RNA, porque se encaixa neles.',
    cuidados: 'Como outros compostos de cobalto, é nocivo e pode dar alergia.',
    curiosidade: 'Na época os complexos tinham nome de cor. Este era "luteo", amarelo em latim. O parente com um cloro era "purpureo", roxo.',
    fontes: [wiki('Hexamminecobalt(III) chloride'), wiki('Alfred Werner')]
  },
  ferrocianeto: {
    quem: 'Tudo começou com um erro. Por volta de 1706, em Berlim, o fabricante de tintas Johann Diesbach queria fazer vermelho, usou uma potassa contaminada e obteve um azul: o azul da Prússia. Em 1752, Pierre Macquer partiu esse azul e chegou ao ferrocianeto.',
    historia: 'O novo azul era barato e forte. No Japão, Hokusai pintou com ele "A Grande Onda", por volta de 1831. Em 1842, John Herschel o usou para copiar desenhos com a luz do sol, e a cópia azul virou a planta de engenheiros e arquitetos.',
    usos: 'Ainda faz pigmento azul. Em quantidade mínima, com os códigos E535, E536 e E538, impede o sal de cozinha de empedrar. Na escola, denuncia ferro na água: aparece o azul.',
    cuidados: 'Apesar do nome, tem baixa toxicidade, porque os seis cianetos estão bem presos ao ferro. Só não se deve aquecê-lo nem misturá-lo com ácidos, porque aí solta gases tóxicos.',
    curiosidade: 'A botânica inglesa Anna Atkins fez com essa técnica, a partir de 1843, um livro de algas ilustrado com fotografias azuis, tido como o primeiro livro do mundo com fotos.',
    fontes: [wiki('Potassium ferrocyanide'), wiki('Prussian blue'), wiki('The Great Wave off Kanagawa'), wiki('Cyanotype'), wiki('Anna Atkins'), fonte('Museu Nacional Suíço: o inventor de um novo azul (2026)', 'https://blog.nationalmuseum.ch/en/2026/03/the-swiss-alchemist-who-invented-a-new-shade-of-blue/'), artigo('ferrocianetos como aditivos, parecer da agência europeia EFSA (2018)', '10.2903/j.efsa.2018.5374')]
  },
  tetraamincobre: {
    quem: 'O suíço Matthias Eduard Schweizer descobriu que uma solução de cobre com amônia, azul bem escura, dissolve a celulose, coisa que a água não faz.',
    historia: 'Dissolvida e depois espremida por furinhos, a celulose volta a ser fio. Assim nasceu um dos primeiros tecidos de seda artificial, o raiom.',
    usos: 'No laboratório, é o teste do cobre: junte amônia a uma solução azul-clara e, se ela virar azul-escura, há cobre ali.',
    cuidados: 'Solta amônia, que irrita os olhos e a respiração. O cobre faz mal aos peixes.',
    curiosidade: 'Ele também quebra metal. Cartuchos de latão guardados perto de estábulos rachavam sozinhos: a amônia da urina dos animais atacava o cobre.',
    fontes: [wiki('Schweizer\'s reagent'), wiki('Tetraamminecopper(II) sulfate')]
  },
  tetracarbonilniquel: {
    quem: 'Em 1890, Ludwig Mond e sua equipe passaram monóxido de carbono sobre níquel e obtiveram um metal que vira vapor.',
    historia: 'A descoberta virou fábrica. O gás leva só o níquel e deixa as impurezas para trás. Aquecido, ele se desmancha e entrega o níquel quase puro.',
    usos: 'Purificar níquel e cobrir peças com uma camada fina dele. O processo perdeu espaço por causa do perigo.',
    cuidados: 'É um dos compostos de níquel mais perigosos que existem. O vapor é muito tóxico, entra pela pele e pelos pulmões, e o cheiro não avisa a tempo.',
    curiosidade: 'Nele o níquel tem carga zero. É um metal em um líquido sem cor, que ferve a 43 graus.',
    fontes: [wiki('Nickel tetracarbonyl'), wiki('Mond process')]
  },
  'cobalto-cloro': {
    historia: 'É o par azul do cobalto rosa. Quando há muito cloreto, quatro deles expulsam as seis águas, e o arranjo muda de octaedro para tetraedro. A nova forma absorve outra parte da luz, e o olho vê azul.',
    usos: 'Mostra equilíbrio químico nas aulas: calor e cloreto puxam para o azul, água e gelo puxam para o rosa.',
    cuidados: 'Em 1966, no Canadá, cervejarias puseram sais de cobalto na bebida para firmar a espuma. Quem bebia muito teve uma doença grave do coração, e o aditivo foi abandonado.',
    curiosidade: 'É o segredo do galinho do tempo, aquele enfeite português: azul no ar seco, rosa no ar úmido, quando pode chover.',
    fontes: [wiki('Cobalt(II) chloride'), fonte('Prepara Enem: o equilíbrio químico do galinho do tempo', 'https://www.preparaenem.com/quimica/equilibrio-quimico-na-previsao-tempo.htm')]
  },
  trioxalatoferrato: {
    historia: 'É um cristal verde-limão que não gosta de luz. No escuro fica estável por muito tempo. No claro, a luz quebra um dos oxalatos em gás carbônico, e o ferro muda de carga.',
    usos: 'Essa quebra tem conta certa: medindo quanto se desmanchou, mede-se quanta luz passou. Também já serviu para copiar desenhos em azul e para fotografia.',
    cuidados: 'Tem oxalato, que é tóxico se engolido e faz mal aos rins.',
    curiosidade: 'Os três oxalatos abraçam o ferro como as pás de uma hélice, que pode girar para a direita ou para a esquerda. As duas formas são imagens no espelho uma da outra.',
    fontes: [wiki('Potassium ferrioxalate')]
  },

  // Geometria molecular

  'cloreto-berilio': {
    quem: 'O berílio foi achado em 1798 por Louis-Nicolas Vauquelin, dentro da esmeralda e do berilo. Em 1828, Friedrich Wöhler e Antoine Bussy, cada um por si, tiraram o metal deste cloreto, usando potássio.',
    historia: 'Virou exemplo de livro. No vapor, o berílio tem só duas ligações e nenhum par sobrando, e as duas ficam de lados opostos: uma linha reta, com 180 graus.',
    usos: 'Serve para obter o berílio puro, metal leve e firme.',
    cuidados: 'É tóxico. Respirar pó de berílio pode causar a beriliose, doença grave do pulmão que não vai embora.',
    curiosidade: 'Compostos de berílio têm gosto doce, e o elemento já se chamou "glucínio". Descobriram isso provando, o que ninguém deve repetir.',
    fontes: [wiki('Beryllium chloride'), wiki('Beryllium')]
  },
  'difluoreto-xenonio': {
    quem: 'Surgiu em 1962, o mesmo ano em que Neil Bartlett mostrou que o xenônio reage. O químico alemão Rudolf Hoppe foi um dos primeiros a obtê-lo.',
    historia: 'Derrubou uma certeza dos livros, a de que gás nobre não forma composto. A molécula é reta: o xenônio fica no meio e tem três pares de elétrons sobrando em volta.',
    usos: 'É um dos poucos compostos de gás nobre à venda. Serve para pôr flúor em outras moléculas e para corroer silício com precisão na fabricação de peças microscópicas.',
    cuidados: 'Com a umidade, solta ácido fluorídrico, que é muito perigoso. O cheiro é forte e irritante.',
    fontes: [wiki('Noble gas'), wiki('Xenon difluoride')]
  },
  'heptafluoreto-iodo': {
    quem: 'O químico alemão Otto Ruff e o colega Rudolf Keim o descreveram em 1930, em um artigo chamado "O 7-fluoreto de iodo".',
    historia: 'É raro ver um átomo com sete vizinhos. Nos livros, ele é o exemplo da bipirâmide pentagonal: cinco flúores em volta, um em cima e um embaixo.',
    usos: 'Fica no laboratório, como fonte de flúor e exemplo de geometria.',
    cuidados: 'Irrita os pulmões, os olhos e a pele, e é oxidante forte: pode pôr fogo em material orgânico.',
    curiosidade: 'Entre os halogênios, só o iodo segura sete flúores: ele é grande o bastante para caberem todos em volta.',
    fontes: [wiki('Fluorine'), wiki('Iodine heptafluoride')]
  },
  'pentacloreto-fosforo': {
    quem: 'Humphry Davy o preparou em 1808. Em 1816, Pierre Louis Dulong acertou a composição.',
    historia: 'É o exemplo das aulas para a bipirâmide trigonal: três cloros em volta do fósforo, um em cima e um embaixo. No sólido, as moléculas trocam um cloro entre si e viram dois íons, PCl₄⁺ e PCl₆⁻.',
    usos: 'Na indústria química, serve para pôr cloro em outras moléculas.',
    cuidados: 'Com a água, até a do ar, solta ácido clorídrico, que ataca os olhos e os pulmões. A Polícia Federal controla a venda.',
    fontes: [wiki('Phosphorus'), wiki('Phosphorus pentachloride'), F.policiaFederal]
  },
  'pentafluoreto-bromo': {
    quem: 'Foi feito pela primeira vez em 1931, juntando bromo e flúor.',
    historia: 'Chegou a ser estudado como oxidante para foguetes. Nas aulas, mostra a geometria de pirâmide de base quadrada: cinco flúores e um par de elétrons em volta do bromo.',
    usos: 'Tira o oxigênio de dentro das rochas, para os geólogos medirem os tipos de átomos e descobrirem de onde elas vieram.',
    cuidados: 'É corrosivo, e reage com violência com água e com quase tudo o que é orgânico.',
    fontes: [wiki('Bromine pentafluoride')]
  },
  'tetrafluoreto-enxofre': {
    historia: 'É o exemplo da geometria de gangorra: quatro flúores e um par de elétrons em volta do enxofre. O par empurra os flúores e deixa a molécula torta.',
    usos: 'Troca oxigênio por flúor em moléculas orgânicas. Assim se fazem partes de remédios e de agrotóxicos.',
    cuidados: 'É um gás tóxico e corrosivo. Com a água, até a do ar, solta ácido fluorídrico.',
    curiosidade: 'Compare com o SF₆: com dois flúores a mais, o enxofre fica todo cercado, e o gás vira um dos mais parados que existem.',
    fontes: [wiki('Sulfur'), wiki('Sulfur tetrafluoride')]
  },
  'tetrafluoreto-xenonio': {
    quem: 'Howard Claassen, Henry Selig e John Malm o fizeram em 1962, no Laboratório Argonne, nos Estados Unidos, aquecendo xenônio com flúor.',
    historia: 'Foi o primeiro composto de um gás nobre com um só outro elemento. A geometria é o exemplo clássico das aulas: quatro flúores nos cantos de um quadrado e dois pares de elétrons, um em cima e outro embaixo do xenônio.',
    usos: 'Quase só em laboratório, em análises e para mostrar geometria molecular.',
    cuidados: 'Reage com a água e forma um composto de xenônio e oxigênio que explode. Só se trabalha com ele bem seco.',
    fontes: [wiki('Xenon tetrafluoride'), fonte('Patente americana 3.183.061, dos três químicos (1965)', 'https://patentimages.storage.googleapis.com/fa/a8/49/edc78532d5c0af/US3183061.pdf')]
  },
  'trifluoreto-boro': {
    quem: 'Joseph Gay-Lussac e Louis Jacques Thénard o descobriram em 1808, quando tentavam obter o ácido fluorídrico.',
    historia: 'Virou o exemplo dos livros para ácido de Lewis. O boro fica com só seis elétrons em volta e aceita o par de quem tiver sobrando, como a amônia.',
    usos: 'É catalisador na indústria química, para juntar moléculas pequenas em plásticos e resinas, e serve para colocar boro nos chips de silício.',
    cuidados: 'É um gás tóxico e corrosivo, que solta fumaça branca no ar úmido.',
    curiosidade: 'A molécula é plana, com os três flúores a 120 graus um do outro. Quando a amônia chega, ela se dobra e vira quase uma pirâmide.',
    fontes: [wiki('Fluorine'), wiki('Boron trifluoride')]
  },

  // Hidrocarbonetos

  antraceno: {
    historia: 'São três anéis de benzeno em fila, tirados do alcatrão de carvão. Dele se faz a alizarina, o vermelho que antes se tirava da raiz de uma planta, a ruiva.',
    usos: 'Corantes, sobretudo, e proteção de madeira. Um cristal dele pisca quando atravessado por radiação, e por isso já foi usado em detectores.',
    cuidados: 'Irrita a pele, mais ainda ao sol. Faz parte da família de moléculas da fumaça e do alcatrão, e várias delas causam câncer. Em 2023, a agência de câncer da OMS pôs o antraceno entre as causas possíveis (grupo 2B), com base em estudos com animais.',
    curiosidade: 'Sob luz ultravioleta, o cristal sem cor brilha azul. E, com essa luz, duas moléculas se grudam uma na outra e depois se soltam com calor.',
    fontes: [wiki('Anthracene'), fonte('IARC: antraceno e outras três substâncias (2023)', 'https://www.iarc.who.int/faq/iarc-monographs-evaluate-the-carcinogenicity-of-anthracene-2-bromopropane-butyl-methacrylate-and-dimethyl-hydrogen-phosphite')]
  },
  azuleno: {
    quem: 'O azul já era visto no século XV, no óleo destilado da camomila. O nome é de 1863, de Septimus Piesse. A estrutura veio com Lavoslav Ružička, e em 1937 Placidus Plattner fez a molécula em laboratório.',
    historia: 'Ele tem a mesma fórmula da naftalina, C₁₀H₈. A naftalina, com dois anéis de seis, é branca. O azuleno, com um de sete e um de cinco, é azul-escuro.',
    usos: 'Derivados dele dão cor a cosméticos e cremes de camomila.',
    curiosidade: 'Um cogumelo comestível, o Lactarius indigo, é azul por causa de um parente dele. E o próprio anel é torto na carga: o lado de cinco fica negativo, e o de sete, positivo.',
    fontes: [wiki('Azulene'), wiki('Lactarius indigo')]
  },
  benzeno: {
    quem: 'Michael Faraday o isolou em 1825, na Inglaterra, do resto oleoso do gás que iluminava as ruas.',
    historia: 'Seis carbonos e só seis hidrogênios: a conta não fechava com nenhuma cadeia conhecida. Em 1865, August Kekulé propôs um anel. Mais tarde contou que a ideia veio de um cochilo, em que viu uma cobra mordendo o próprio rabo. Em 1929, Kathleen Lonsdale mostrou com raios X que o anel é plano e que as seis ligações são iguais.',
    usos: 'É ponto de partida de plásticos, náilon, borracha e detergentes. No passado foi até loção pós-barba e, em 1903, serviu para tirar cafeína do café.',
    cuidados: 'Causa leucemia. Hoje se trabalha com ele em sistema fechado: veja o Contexto Ambiental.',
    curiosidade: 'O círculo que se desenha dentro do hexágono quer dizer isto: seis elétrons que não têm dono e giram pelo anel inteiro.',
    fontes: [wiki('Benzene'), wiki('August Kekulé'), wiki('Kathleen Lonsdale')]
  },
  fenantreno: {
    historia: 'Tem a mesma fórmula do antraceno, C₁₄H₁₀, e os mesmos três anéis, só que o terceiro faz uma curva. Essa curva o deixa mais estável, um bom exemplo de como a forma muda a energia.',
    usos: 'Entra em corantes, plásticos e remédios. O desenho dos seus anéis aparece dentro da morfina.',
    cuidados: 'Está na fumaça do cigarro e da queima de carvão. A agência de câncer da OMS não o classifica como causador de câncer em pessoas, mas ele costuma vir com outros que são.',
    curiosidade: 'Existe na natureza como mineral, a ravatita, que é fenantreno quase puro.',
    fontes: [wiki('Phenanthrene'), wiki('Morphine')]
  },
  naftaleno: {
    quem: 'No começo da década de 1820, dois químicos acharam no alcatrão de carvão um sólido branco de cheiro forte. O nome é de John Kidd, de 1821, e a fórmula, de Michael Faraday, de 1826.',
    historia: 'São dois anéis de benzeno colados por um lado. É a molécula da naftalina, a bolinha que por gerações ficou no armário contra traças.',
    usos: 'O maior uso é fazer anidrido ftálico, que vai para plásticos e tintas. Também dá corantes e aditivos de concreto.',
    cuidados: 'Não é inofensiva: respirada ou engolida, pode destruir glóbulos vermelhos, sobretudo em bebês e em quem tem deficiência da enzima G6PD. A União Europeia proibiu as bolinhas em 2008.',
    curiosidade: 'A bolinha some sem molhar nada: o naftaleno passa direto de sólido a vapor.',
    fontes: [wiki('Naphthalene'), wiki('Mothball')]
  },

  // Outras inorgânicas

  agua: {
    quem: 'Por mais de 2 mil anos ela foi tida como um elemento, ao lado da terra, do fogo e do ar. Em 1781, Henry Cavendish queimou hidrogênio e obteve água, e Lavoisier concluiu que ela era um composto.',
    historia: 'A água deu a régua da ciência. Em 1795, a França definiu o grama como o peso de um centímetro cúbico de água, e a escala Celsius nasceu do gelo que derrete e da água que ferve.',
    usos: 'Dissolve, lava, esfria, gera energia e é o meio em que acontece quase toda a química da vida.',
    cuidados: 'Não dá para saber se a água é limpa só de olhar: micróbio e veneno podem não ter cor nem cheiro. Beba água tratada, filtrada ou fervida.',
    curiosidade: 'O ângulo de 104,5 graus entre os hidrogênios deixa a molécula com um lado positivo e outro negativo. Sem isso, ela ferveria muito abaixo de zero, e não haveria rio nem gente.',
    fontes: [wiki('Water'), wiki('Properties of water'), wiki('Kilogram'), wiki('Celsius')]
  },
  argonio: {
    quem: 'Lord Rayleigh notou que o nitrogênio tirado do ar era um pouco mais denso que o feito em laboratório: havia outro gás escondido ali. Com William Ramsay, isolou o argônio em 1894. Os dois ganharam o Nobel de 1904, Rayleigh o de Física e Ramsay o de Química.',
    historia: 'Mais de cem anos antes, em 1785, Henry Cavendish já tinha percebido que sobrava no ar um gás que não reagia com nada, mas não soube dizer o que era.',
    usos: 'Protege a solda do oxigênio do ar e enche lâmpadas, para o filamento não queimar. Está em cada respiração sua: é 0,93% do ar.',
    curiosidade: 'O nome vem do grego para "preguiçoso". Quase todo o argônio do ar nasceu do potássio-40, um átomo radioativo que existe nas rochas.',
    fontes: [wiki('Noble gas'), fonte('Royal Society of Chemistry: argônio', 'https://periodic-table.rsc.org/element/18'), fonte('Agência de oceanos dos Estados Unidos (NOAA): a atmosfera', 'https://www.noaa.gov/jetstream/atmosphere')]
  },
  bromo: {
    quem: 'Dois químicos o acharam quase juntos: Carl Löwig, em 1825, na água de uma fonte da Alemanha, e Antoine Balard, em 1826, na cinza de algas da França. Balard publicou primeiro.',
    historia: 'O nome quer dizer "fedor", em grego. No século XIX seus sais eram muito usados como calmante, e o brometo de prata entrou nos filmes de fotografia. Em meados do século XX, a maior parte ia para a gasolina com chumbo, que foi proibida.',
    usos: 'Retarda o fogo em plásticos e tecidos, entra em líquidos de perfurar poços e em remédios, e desinfeta banheiras e piscinas.',
    cuidados: 'O líquido queima a pele fundo, e o vapor é tóxico.',
    curiosidade: 'Só dois elementos são líquidos na temperatura da sala: ele e o mercúrio. O Mar Morto é um dos lugares mais ricos em bromo do mundo.',
    fontes: [wiki('Bromine'), wiki('Dead Sea')]
  },
  carbonato: {
    historia: 'É o íon das pedras claras: calcário, mármore, giz e os corais são carbonatos. O gás carbônico do ar se dissolve no mar, os bichos fazem conchas com ele, e as conchas viram rocha.',
    usos: 'Vidro, cimento, sabão em pó, antiácido e cal começam em algum carbonato.',
    curiosidade: 'Pingue vinagre em uma casca de ovo ou em um pedaço de mármore: as bolhas são gás carbônico saindo do carbonato. É assim que o geólogo reconhece o calcário no campo, com uma gota de ácido.',
    fontes: [wiki('Carbonate'), wiki('Calcium carbonate')]
  },
  cianeto: {
    quem: 'O nome vem de "azul", em grego, porque ele foi conhecido pelo azul da Prússia, feito por acaso por volta de 1706.',
    historia: 'Scheele já sabia, em 1783, que ele dissolve ouro. Em 1887, na Escócia, John Stewart MacArthur transformou isso em processo de mina, que tira ouro até de rocha pobre, com grãos que nem se veem. O custo aparece quando o tanque vaza: o rio pode perder todos os peixes por quilômetros.',
    usos: 'A maior parte vai para as minas de ouro e prata. O resto faz plásticos, banha metais e vira pigmento.',
    cuidados: 'Veneno forte: prende-se ao ferro de uma enzima da respiração, e a célula para de usar o oxigênio. Existe antídoto, dado no hospital.',
    curiosidade: 'Preso firme a um metal, ele fica quase inofensivo: há um cianeto no centro da vitamina B12 vendida em farmácia, a cianocobalamina.',
    fontes: [wiki('Cyanide'), wiki('Gold cyanidation'), wiki('Vitamin B12')]
  },
  criptonio: {
    quem: 'William Ramsay e Morris Travers o descobriram em 1898, no que sobrava do ar líquido depois de evaporar quase tudo. O nome vem do grego para "escondido".',
    historia: 'De 1960 a 1983, o metro foi definido por ele: valia 1.650.763,73 comprimentos de onda de uma luz alaranjada do criptônio-86. Depois a medida passou a usar a velocidade da luz.',
    usos: 'Enche lâmpadas, porque o filamento se gasta mais devagar, e o vão entre os vidros duplos de janelas que isolam o frio.',
    curiosidade: 'Os primeiros satélites de internet Starlink usavam criptônio nos motores elétricos. Desde 2023, os novos usam argônio, que é mais barato e mais comum.',
    fontes: [wiki('Noble gas'), wiki('Krypton'), fonte('TechCrunch: os motores novos da Starlink (2023)', 'https://techcrunch.com/2023/03/03/spacexs-acquisition-of-swarm-is-paying-off-with-new-starlink-thrusters')]
  },
  fosfina: {
    quem: 'Philippe Gengembre, aluno de Lavoisier, obteve o gás em 1783.',
    historia: 'Em 2020, astrônomos anunciaram sinais de fosfina nas nuvens de Vênus, e muita gente pensou em vida. Outros grupos refizeram as contas e não acharam nada. O debate continua.',
    usos: 'Protege os grãos guardados em silos: veja o Contexto Agrícola. Também põe fósforo dentro do silício dos chips.',
    cuidados: 'É muito tóxica, e a que tem impurezas pega fogo sozinha no ar. O cheiro lembra alho ou peixe podre.',
    curiosidade: 'Tem a forma da amônia, uma pirâmide com três hidrogênios, mas mais fechada: 93,5 graus entre as ligações, contra 107 da amônia.',
    fontes: [wiki('Phosphine')]
  },
  cloro: {
    quem: 'Carl Wilhelm Scheele o obteve em 1774, mas achou que era um composto com oxigênio. Humphry Davy mostrou em 1810 que era um elemento e tirou o nome do grego para verde-pálido, a cor do gás.',
    historia: 'Antes de ser arma, já salvava vidas. Em 1847, em Viena, Ignaz Semmelweis fez os médicos lavarem as mãos com água clorada antes dos partos. Em 1908, Jersey City foi a primeira cidade dos Estados Unidos a clorar a água sem parar.',
    usos: 'Desinfeta a água da torneira e da piscina e vira água sanitária. De 35% a 40% do cloro do mundo acaba no PVC, o plástico dos canos. No Brasil, a água da torneira deve ter de 0,2 a 5 miligramas de cloro por litro.',
    cuidados: 'O gás é tóxico e ataca os olhos e os pulmões. Em casa, o perigo é misturar produtos: água sanitária com ácido solta cloro, e com amônia solta outros gases irritantes.',
    curiosidade: 'O "cheiro de cloro" da piscina quase não é cloro: são as cloraminas, que se formam quando ele reage com suor e urina.',
    fontes: [wiki('Chlorine'), F.agua, F.misturas]
  },
  fluor: {
    quem: 'Henri Moissan o isolou em 26 de junho de 1886, com eletricidade e muito frio. Ganhou o Nobel de Química de 1906 e morreu dois meses depois.',
    historia: 'Antes dele, vários químicos se feriram tentando, e pelo menos dois morreram, Paulin Louyet e Jérôme Nicklès. Ficaram conhecidos como os mártires do flúor.',
    usos: 'A maior parte do gás vira hexafluoreto de urânio, uma etapa da fabricação do combustível das usinas nucleares.',
    cuidados: 'O gás puro ataca quase tudo, do vidro à pele. Não confunda com o fluoreto da pasta de dente, que é um sal, estável e em quantidade pequena.',
    curiosidade: 'O nome foi ideia de André-Marie Ampère, em uma carta de 1812. Moissan foi elogiado por domar "a fera selvagem entre os elementos".',
    fontes: [wiki('Fluorine')]
  },
  hidrogenio: {
    quem: 'Robert Boyle já o tinha soltado em 1671, ao pôr ferro em ácido. Em 1766, Henry Cavendish viu que era um gás diferente dos outros e, em 1781, que ele vira água ao queimar. Lavoisier deu o nome em 1783: "gerador de água".',
    historia: 'É 14 vezes mais leve que o ar, e no mesmo ano de 1783 Jacques Charles subiu com ele em um balão, em Paris. A era dos dirigíveis acabou em 6 de maio de 1937, quando o Hindenburg pegou fogo ao pousar nos Estados Unidos.',
    usos: 'A maior parte vira amônia, para adubo, ou limpa combustíveis nas refinarias. Também endurece óleos vegetais e leva foguetes.',
    cuidados: 'Pega fogo com uma faísca, e a chama quase não se vê de dia. Vaza por frestas em que outros gases não passam.',
    curiosidade: 'É cerca de 75% da matéria comum do Universo. O Sol brilha porque junta núcleos de hidrogênio e forma hélio.',
    fontes: [wiki('Hydrogen'), wiki('Hindenburg disaster')]
  },
  nitrogenio: {
    quem: 'O médico escocês Daniel Rutherford o separou em 1772 e o chamou de "ar nocivo", porque nada respirava nem queimava nele. Lavoisier preferiu azoto, "sem vida". O nome nitrogênio é de Jean-Antoine Chaptal, de 1790.',
    historia: 'No começo do século XX, aprendeu-se a prendê-lo na amônia para fazer adubo, e isso mudou a quantidade de comida do mundo. Veja o Contexto Agrícola da amônia.',
    usos: 'É 78% do ar. Enche pacotes de salgadinho, para a comida não ficar rançosa, e pneus de avião e de carro de corrida. Líquido, guarda congelados sangue, óvulos e espermatozoides.',
    cuidados: 'Não é veneno, mas toma o lugar do oxigênio do ar: onde há muito dele, só se entra com medidor e equipe treinada. Em 1981, um acidente assim matou dois técnicos na preparação do ônibus espacial. O líquido queima de tão frio e nunca deve ser bebido.',
    curiosidade: 'Quem sobe rápido demais de um mergulho fundo fica com bolhas de nitrogênio no sangue: é a doença da descompressão.',
    fontes: [wiki('Nitrogen')]
  },
  oxigenio: {
    quem: 'Carl Wilhelm Scheele o obteve na Suécia por volta de 1772, e Joseph Priestley, na Inglaterra, em 1º de agosto de 1774. Priestley publicou primeiro, em 1775. Bem antes deles, Michael Sendivogius já falava em um "alimento da vida" escondido no ar.',
    historia: 'Quem entendeu o achado foi Antoine Lavoisier, que em 1777 mostrou que era um elemento e que é ele que alimenta o fogo. O nome quer dizer "gerador de ácidos", porque Lavoisier pensava que todo ácido tinha oxigênio. Nisso errou: o HCl não tem.',
    usos: 'É 21% do ar e quase metade do peso da crosta da Terra, preso nas rochas. Mais da metade do que se vende vai para as usinas de aço. O resto solda e corta metal, leva foguetes e abastece hospitais.',
    cuidados: 'Não queima, mas faz queimar: em oxigênio puro o fogo corre. Foi o que matou os três astronautas da Apollo 1, em 1967, dentro da cápsula, ainda em terra.',
    curiosidade: 'Líquido, ele é azul e fica preso entre os polos de um ímã.',
    fontes: [wiki('Oxygen')]
  },
  helio: {
    quem: 'Foi descoberto no Sol antes de ser achado na Terra. Em 18 de agosto de 1868, em um eclipse visto da Índia, Pierre Janssen notou na luz do Sol uma linha amarela. Dois meses depois, Norman Lockyer a viu da Inglaterra, sem eclipse, e concluiu que era de um elemento desconhecido. Em 1895, William Ramsay obteve o gás de um mineral de urânio.',
    historia: 'Tomou o lugar do hidrogênio nos dirigíveis depois do incêndio do Hindenburg, em 1937, porque não pega fogo.',
    usos: 'Enche balões, entra na mistura que os mergulhadores de grande profundidade respiram e, líquido, a 269 graus abaixo de zero, esfria os ímãs das máquinas de ressonância magnética.',
    cuidados: 'Respirar hélio para afinar a voz é perigoso: ele toma o lugar do oxigênio do ar e, direto do cilindro, a pressão pode romper o pulmão. Balão é para encher, e não para respirar.',
    curiosidade: 'O nome vem de Hélios, o Sol para os gregos.',
    fontes: [wiki('Noble gas'), wiki('Helium'), fonte('Smithsonian: como o hélio foi descoberto', 'https://www.smithsonianmag.com/history/how-scientists-discovered-helium-first-alien-element-1868-180970057/')]
  },
  'hidreto-litio': {
    historia: 'Nele o hidrogênio troca de lado: em vez de dar o elétron, como nos ácidos, ele recebe um e fica negativo, H⁻. É o composto iônico mais leve que existe.',
    usos: 'Serve para fazer outros reagentes, como o hidreto de lítio e alumínio, muito usado em laboratório para reduzir moléculas. Também foi estudado como escudo contra nêutrons em reatores.',
    cuidados: 'Reage com água e com a umidade do ar, solta hidrogênio e pode pegar fogo. O pó queima a pele e os pulmões.',
    curiosidade: 'Para o próprio peso, guarda mais hidrogênio que qualquer outro hidreto iônico. O problema é que ele não quer devolver: só solta com muito calor.',
    fontes: [wiki('Lithium hydride')]
  },
  hidronio: {
    historia: 'O H⁺ é só um próton, pequeno demais para ficar solto na água: ele se agarra a uma molécula e vira H₃O⁺. É esse íon que se conta para dar o pH. Quanto mais H₃O⁺, menor o pH e mais ácida a água.',
    usos: 'Está em tudo o que é ácido, do limão ao suco do estômago, e até na água pura, em quantidade mínima.',
    curiosidade: 'Ele existe entre as estrelas: astrônomos o encontraram em 1986 em nuvens do espaço. E, na água de verdade, vive cercado de outras moléculas, em grupos que os químicos ainda estudam.',
    fontes: [wiki('Hydronium')]
  },
  hidroxido: {
    historia: 'É ele que faz de uma base uma base: na conta de Arrhenius, a soda, a cal e a potassa são básicas porque soltam OH⁻ na água. A água pura também tem hidróxido, só que pouquíssimo, e na mesma quantidade que H₃O⁺. Por isso é neutra.',
    usos: 'Está em tudo o que é básico: sabão, água de cal, desentupidor, leite de magnésia. Forma os flocos brancos do hidróxido de alumínio, que ajudam a limpar a água que bebemos.',
    curiosidade: 'Ele atravessa a água muito mais depressa que os outros íons, porque não precisa nadar: os hidrogênios pulam de uma molécula para outra, e o lugar do OH⁻ muda. Por um século se achou que era o salto do H₃O⁺ ao contrário. Em 2002, simulações em computador mostraram que o caminho é outro.',
    fontes: [wiki('Hydroxide'), wiki('Sodium hydroxide'), F.hidroxidoNaAgua]
  },
  iodo: {
    quem: 'Bernard Courtois o encontrou por acaso em 1811, na França. Ele fazia salitre para a pólvora com cinza de algas e, ao juntar ácido sulfúrico, viu subir uma nuvem violeta.',
    historia: 'O nome veio em 1813, de Gay-Lussac, e quer dizer "violeta" em grego. Em 1908 a tintura de iodo começou a ser usada para limpar a pele antes de cirurgias.',
    usos: 'Está no sal de cozinha, no antisséptico, no contraste de exames de raio X e na caneta que denuncia nota falsa: ela escurece no papel comum, que tem amido, e não na cédula verdadeira.',
    cuidados: 'O vapor irrita os olhos e os pulmões, e o sólido mancha e queima a pele.',
    curiosidade: 'Muita gente aprende que ele não derrete, só vira vapor. Derrete, sim: a 113,7 graus, e o líquido é violeta bem escuro.',
    fontes: [wiki('Iodine'), F.salIodado]
  },
  neonio: {
    quem: 'William Ramsay o descobriu em 1898, ao separar os gases do ar líquido. O nome vem do grego para "novo".',
    usos: 'Dá a luz vermelha alaranjada dos letreiros. As outras cores de "neon" quase sempre vêm de outros gases ou de um pó que brilha por dentro do vidro. Líquido, também serve para resfriar.',
    curiosidade: 'Litro por litro, o neônio líquido resfria mais de 40 vezes mais que o hélio líquido. Mesmo assim, o hélio é mais usado, porque chega a temperaturas mais baixas.',
    fontes: [wiki('Noble gas')]
  },
  radonio: {
    quem: 'Ernest Rutherford e Robert Owens o encontraram em 1899, no Canadá. Em 1900, Friedrich Ernst Dorn viu que ele saía do rádio, como uma "emanação".',
    historia: 'Já em 1530 se falava de uma doença dos mineiros. Em 1879 ela ganhou nome: câncer de pulmão, nas minas de Schneeberg, na Alemanha. O culpado era o radônio que eles respiravam.',
    usos: 'Quase não tem uso: hoje é mais vigiado do que aproveitado. Mesmo assim, algumas estações de águas ainda oferecem banhos com radônio.',
    curiosidade: 'Não existe radônio estável: os 39 tipos conhecidos são todos radioativos. O mais comum, o radônio-222, perde metade dos átomos em menos de 4 dias.',
    fontes: [wiki('Noble gas'), wiki('Radon')]
  },
  xenonio: {
    quem: 'William Ramsay o descobriu em 1898, também no ar líquido. O nome vem do grego para "estranho" ou "estrangeiro".',
    historia: 'Em 1962, Neil Bartlett fez reagir o xenônio e criou o primeiro composto de um gás nobre. Até ali os livros diziam que esses gases não se ligavam a nada.',
    usos: 'Dá a luz branca e forte dos projetores de cinema e empurra satélites e sondas nos motores de íons. Também é anestésico: veja o Contexto Medicinal.',
    curiosidade: 'Com o flúor, ele forma moléculas que você pode abrir aqui na lista: o XeF₂ e o XeF₄.',
    fontes: [wiki('Noble gas')]
  },

  // Outras orgânicas

  dimetilquinoxalina: {
    historia: 'É a quinoxalina com dois grupos metila, em lugares vizinhos. Os químicos a fazem juntando a diacetila, que dá cheiro de manteiga, com uma diamina.',
    usos: 'Serve em pesquisa e em aulas de laboratório, como ponto de partida para outras moléculas.',
    curiosidade: 'Compare com a quinoxalina: os anéis são os mesmos, mas com os dois metilas o ponto de fusão sobe de cerca de 30 para 107 graus.',
    fontes: [wiki('Quinoxaline'), fonte('TCI: ponto de fusão da 2,3-dimetilquinoxalina', 'https://www.tcichemicals.com/US/en/p/D0795')]
  },
  'acido-acetico': {
    quem: 'O vinagre é quase tão velho quanto o vinho: há registro na Babilônia por volta de 3000 a.C. Em 1845, Hermann Kolbe fez o ácido em laboratório a partir de matéria mineral.',
    historia: 'Os romanos ferviam vinho azedo em panelas de chumbo e obtinham um xarope doce, a sapa. O doce era acetato de chumbo, que envenenou muita gente rica.',
    usos: 'Vira cola branca, tecido de acetato e filme fotográfico. Em casa, é tempero e limpeza.',
    cuidados: 'O vinagre tem de 4% a 8% dele. Puro, queima a pele. Com água sanitária, solta gás cloro.',
    curiosidade: 'Puro, ele congela a 16,6 graus, com cara de gelo, e por isso se chama ácido acético glacial. Durante séculos se achou que ele e o ácido do vinagre fossem coisas diferentes.',
    fontes: [wiki('Acetic acid'), wiki('Vinegar'), F.misturas]
  },
  'acido-formico': {
    quem: 'O naturalista inglês John Ray o descreveu em 1671, depois de destilar um monte de formigas. O nome vem daí: formiga, em latim, é "formica".',
    historia: 'É o ácido de um carbono só, o menor de todos os carboxílicos. Os alquimistas do século XV já notavam que o formigueiro solta um vapor azedo.',
    usos: 'Curte couro, conserva a silagem do gado e tira a crosta de calcário de chaleiras e encanamentos.',
    cuidados: 'Concentrado, queima a pele e pode cegar.',
    curiosidade: 'Certas formigas esguicham o ácido em quem mexe no ninho. Ele também está nos pelos da urtiga. E é nele que o corpo transforma o metanol, o que explica a cegueira de quem bebe bebida falsificada.',
    fontes: [wiki('Formic acid'), wiki('Methanol toxicity')]
  },
  'acido-oxalico': {
    quem: 'O nome vem da Oxalis, a azedinha. François Savary o tirou da planta em 1773. Em 1776, Carl Wilhelm Scheele e Torbern Bergman o fizeram a partir do açúcar.',
    historia: 'Em 1824, quatro anos antes da ureia, Friedrich Wöhler já o tinha obtido sem planta nenhuma, só com substâncias de laboratório. Talvez tenha sido a primeira vez que alguém fabricou um produto da natureza.',
    usos: 'Tira ferrugem, clareia madeira e papel e limpa pedra. Apicultores o usam contra um ácaro das abelhas.',
    cuidados: 'Tóxico: prende o cálcio do sangue e forma cristais nos rins. Use luva ao limpar com ele.',
    curiosidade: 'A maioria das pedras nos rins é de oxalato de cálcio. E a carambola, rica nele e em outra toxina, é perigosa para quem tem doença renal.',
    fontes: [wiki('Oxalic acid'), wiki('Kidney stone disease')]
  },
  'acido-tartarico': {
    quem: 'Os vinhateiros conheciam seus cristais nos barris havia séculos. Carl Wilhelm Scheele achou como separar o ácido em 1769.',
    historia: 'Em 1848, Louis Pasteur, com 25 anos, olhou cristais de um sal dele ao microscópio e viu dois tipos, um imagem do outro no espelho. Separou-os à mão, um por um. Assim nasceu a ideia de que moléculas podem ser direita e esquerda.',
    usos: 'Vinho, fermento, refrigerante e cimento, em que atrasa o endurecimento.',
    cuidados: 'É seguro na comida. Para cachorros, uvas e passas são tóxicas, e a suspeita recai sobre ele.',
    curiosidade: 'Compare os dois lados aqui no site: as duas moléculas têm as mesmas ligações e não se encaixam uma na outra, como a mão direita e a esquerda.',
    fontes: [wiki('Tartaric acid'), wiki('Louis Pasteur'), wiki('Chirality (chemistry)')]
  },
  anilina: {
    quem: 'Otto Unverdorben a obteve em 1826, destilando índigo. Outros a acharam de novo, com outros nomes, até que August Wilhelm von Hofmann mostrou, em 1843, que era tudo a mesma coisa.',
    historia: 'Em 1856, William Henry Perkin, de 18 anos, tentava fazer quinina contra a malária no laboratório de casa. Saiu um borrão que tingia de roxo. Ele abriu uma fábrica, e a moda da mauveína criou a indústria dos corantes.',
    usos: 'Hoje a maior parte vira espuma de poliuretano, de colchão e geladeira. O resto dá borracha, o índigo do jeans e o paracetamol.',
    cuidados: 'Muito tóxica: entra pela pele e impede o sangue de levar oxigênio.',
    curiosidade: 'O nome vem de anil, a planta do azul. No Brasil, "anilina" virou nome popular de corante em pó, que não tem de ser anilina.',
    fontes: [wiki('Aniline'), wiki('William Henry Perkin')]
  },
  benzamida: {
    historia: 'É a amida mais simples do ácido benzoico, com um anel de benzeno ligado a um grupo CONH₂. Esse grupo é o mesmo tipo de ligação que prende um aminoácido ao outro nas proteínas.',
    usos: 'Ela mesma tem pouco uso. Os derivados são uma família grande de remédios.',
    cuidados: 'Faz mal se engolida, como a maioria dos reagentes.',
    curiosidade: 'Forma cristais sem cor que se dissolvem pouco em água, embora a molécula tenha uma ponta que gosta dela: o anel, que não gosta, ganha a disputa.',
    fontes: [wiki('Benzamide')]
  },
  canfora: {
    quem: 'Sai da madeira da canforeira, árvore do leste da Ásia. O vapor da madeira aquecida, ao esfriar, deixa cristais brancos.',
    historia: 'No século XIX, Taiwan tinha as últimas grandes florestas de canforeira, e a cânfora valia tanto que a marinha britânica foi até lá em 1868 exigir o fim do monopólio chinês. O motivo do apetite cresceria: em 1870, John Wesley Hyatt misturou cânfora com nitrocelulose e fez o celuloide, o plástico dos pentes, dos filmes de cinema e das bolas de bilhar.',
    usos: 'Pomadas, incenso em cerimônias hindus e proteção de roupas contra traças.',
    cuidados: 'Engolida, pode causar convulsão, sobretudo em crianças: veja o Contexto Medicinal.',
    curiosidade: 'Hoje quase toda a cânfora é feita do pineno, que vem da resina do pinheiro.',
    fontes: [wiki('Camphor'), wiki('Celluloid'), wiki('John Wesley Hyatt')]
  },
  etanol: {
    quem: 'Restos em potes de 9 mil anos, achados na China, mostram que já se bebia álcool na Idade da Pedra. Destilar o vinho aparece em textos árabes do século IX. Em 1807, Nicolas-Théodore de Saussure achou a fórmula.',
    historia: 'No Brasil, a cachaça nasceu nos engenhos entre 1516 e 1532, dos restos da cana, e foi o primeiro destilado da América Latina. Antes do querosene, o álcool também iluminou casas nos Estados Unidos.',
    usos: 'Solvente de perfumes, tintas e remédios, desinfetante, bebida e combustível.',
    cuidados: 'Pega fogo com chama quase invisível: nunca acenda churrasqueira com álcool líquido. É proibido vender ou dar bebida alcoólica a menores de 18 anos.',
    curiosidade: 'Existe álcool no espaço, congelado em grãos de poeira das nuvens onde nascem estrelas.',
    fontes: [wiki('Ethanol'), wiki('Distillation'), wikiPt('Cachaça'), F.leiAlcoolMenores]
  },
  fenolftaleina: {
    quem: 'O químico alemão Adolf von Baeyer a fez em 1871, quando juntava anidrido ftálico com fenóis à procura de corantes.',
    historia: 'Virou o indicador mais conhecido das aulas de química: sem cor no ácido e na água, rosa forte na base. Por décadas também foi laxante, até sair das farmácias pela suspeita de causar câncer.',
    usos: 'Mostra o ponto final das titulações. Na construção, pingada no concreto, ela conta se ele ainda protege o aço: rosa, sim; sem cor, não. Também faz tinta mágica que desaparece.',
    cuidados: 'É usada dissolvida em álcool, que pega fogo. Não se prova nem se engole.',
    curiosidade: 'A mancha rosa some sozinha, porque o gás carbônico do ar deixa a base mais fraca. E, em base muito forte, ela perde a cor outra vez.',
    fontes: [wiki('Phenolphthalein')]
  },
  fluoresceina: {
    quem: 'Adolf von Baeyer a fez em 1871, na mesma família de reações da fenolftaleína.',
    historia: 'Ela já contou segredos de rios: pouca quantidade pinta de verde uma água que some no chão, e quem espera na outra ponta descobre por onde ela saiu. Em Chicago, encanadores a usavam para achar esgoto clandestino. Daí veio a festa de tingir o rio de verde no dia de São Patrício. Depois a agência ambiental proibiu a fluoresceína ali, por fazer mal ao rio, e o corante passou a ser vegetal.',
    usos: 'Acha vazamentos em tubos e barragens, dá a cor do líquido da bolha do nível de pedreiro e marca células no microscópio.',
    cuidados: 'Tem baixa toxicidade, mas mancha tudo e pode causar alergia.',
    curiosidade: 'Ela engole luz azul e devolve luz verde. Por isso parece acesa: é a fluorescência, que lhe deu o nome.',
    fontes: [wiki('Fluorescein'), wiki('Chicago River')]
  },
  'macrociclo-pirrol-catecol': {
    historia: 'É uma roda grande, feita de pirróis e catecóis alternados. Não achamos artigo que conte quem fez esta molécula exata nem para que ela serve, e preferimos dizer isso a inventar.',
    usos: 'Moléculas parecidas, os macrociclos, interessam porque o buraco do meio pode prender um metal ou outra molécula. A natureza faz isso no sangue, com o ferro do heme, e na folha, com o magnésio da clorofila.',
    curiosidade: 'Vale ver em 3D: o anel é tão grande que o meio fica vazio. Se você conhece um artigo sobre ela, conte para a equipe do projeto.',
    fontes: [wiki('Macrocycle'), wiki('Porphyrin'), wiki('Heme')]
  },
  piridina: {
    quem: 'O escocês Thomas Anderson a separou por volta de 1850 de um óleo fedorento, obtido ao aquecer ossos de animais. Ela pegava fogo fácil, e ele tirou o nome da palavra grega para fogo.',
    historia: 'É um anel de benzeno em que um carbono deu lugar ao nitrogênio. O nitrogênio tem um par de elétrons sobrando, e por isso ela é base.',
    usos: 'Faz herbicidas e remédios e é solvente. O anel dela está na vitamina B3 e na nicotina.',
    cuidados: 'Tóxica e inflamável, com cheiro forte de peixe.',
    curiosidade: 'Os alquimistas já deviam obtê-la sem saber, ao aquecer ossos.',
    fontes: [wiki('Pyridine')]
  },
  pirrol: {
    quem: 'F. F. Runge o percebeu em 1834, no alcatrão de carvão. O nome vem do grego para "avermelhado", porque o vapor dele deixa vermelha uma lasca de madeira molhada com ácido clorídrico.',
    historia: 'Sozinho ele é um anel pequeno. Quatro deles, em roda, seguram um metal no meio, e assim a vida fez duas das suas maiores peças: o heme do sangue, com ferro, e a clorofila das folhas, com magnésio.',
    usos: 'Pouco se usa puro. Serve para fazer remédios, corantes e o polipirrol, um plástico que conduz eletricidade.',
    cuidados: 'Inflamável e tóxico se engolido ou respirado.',
    curiosidade: 'Sem cor quando é fresco, ele escurece no frasco, em contato com o ar.',
    fontes: [wiki('Pyrrole'), wiki('Heme'), wiki('Chlorophyll'), wiki('Conductive polymer')]
  },
  quinoxalina: {
    historia: 'É um anel de benzeno colado a outro com dois nitrogênios. Sozinha, interessa mais a quem estuda: derrete um pouco acima da temperatura da sala e vira um óleo sem cor.',
    usos: 'Os derivados é que trabalham: corantes, antibióticos e a vareniclina, remédio para parar de fumar.',
    curiosidade: 'Faz-se juntando duas moléculas pequenas que se encaixam e soltam água. É uma reação comum nos cursos de química.',
    fontes: [wiki('Quinoxaline')]
  },
  'tetracloreto-carbono': {
    quem: 'Michael Faraday o fez em 1820.',
    historia: 'Parecia perfeito: não pega fogo e dissolve gordura. Em 1911, a empresa Pyrene pôs o líquido em extintores de latão para carros e casas. Também lavou roupa a seco. Depois se viu o preço: no fogo ele vira fosgênio, um gás de guerra, e respirado ele destrói o fígado.',
    usos: 'Quase nenhum hoje. Colecionadores de selos já o usaram para ver a marca-d\'água do papel sem estragar o selo.',
    cuidados: 'Tóxico para o fígado e os rins e possível causa de câncer. Extintor antigo achado em casa não deve ser aberto nem usado.',
    curiosidade: 'As quatro ligações C–Cl são polares, mas puxam para lados opostos e se anulam: a molécula inteira é apolar.',
    fontes: [wiki('Carbon tetrachloride'), wiki('Fire extinguisher')]
  },
  tiazol: {
    historia: 'É um anel pequeno com enxofre e nitrogênio. Quase não aparece solto na natureza, mas está dentro da vitamina B1, sem a qual o corpo não tira energia do açúcar.',
    usos: 'O anel é peça de muitos remédios, como o anti-inflamatório meloxicam, e de fungicidas.',
    cuidados: 'O tiazol puro é inflamável e irrita os olhos e a pele.',
    curiosidade: 'O pisca-pisca do vaga-lume tem tiazol: a luciferina, que brilha quando reage com oxigênio, traz esse anel.',
    fontes: [wiki('Thiazole'), wiki('Firefly luciferin'), wiki('Thiamine')]
  },
  ureia: {
    quem: 'Herman Boerhaave a tirou da urina em 1727, na Holanda.',
    historia: 'Em 1828, Friedrich Wöhler a fez no laboratório com substâncias minerais. Escreveu, contente, que conseguia fazer ureia sem precisar de rim, nem de homem nem de cachorro. Os livros contam que isso derrubou de uma vez a ideia de que só a vida faria compostos orgânicos. Historiadores dizem que a mudança foi mais lenta.',
    usos: 'Mais de 90% vira adubo. O resto está em cremes para pele seca, na cola de madeira aglomerada e no Arla 32, que limpa a fumaça de caminhões.',
    cuidados: 'Pouco tóxica. Jogada na lavoura sem cuidado, solta amônia e se perde.',
    curiosidade: 'Seu corpo a fabrica todo dia, no fígado, para se livrar do nitrogênio das proteínas, e a joga fora pela urina.',
    fontes: [wiki('Urea'), wiki('Wöhler synthesis'), wiki('Friedrich Wöhler')]
  },
  vanilina: {
    quem: 'O povo totonaca, do México, cultiva a baunilha há mais de 800 anos. A vanilina foi separada em 1858 por Nicolas Gobley, e em 1874 Ferdinand Tiemann e Wilhelm Haarmann a fizeram a partir da casca do pinheiro.',
    historia: 'Fora do México, a flor abria e não dava fruto, porque faltava o inseto certo. Em 1841, na ilha da Reunião, Edmond Albius, um menino escravizado de 12 anos, descobriu como polinizar a flor à mão. O mundo planta baunilha assim até hoje, e ele morreu pobre.',
    usos: 'Sorvete, chocolate, bolo e perfume. Quase toda a vanilina vendida é feita em fábrica, do guaiacol, tirado do petróleo, ou da lignina da madeira.',
    cuidados: 'É segura nas quantidades da comida. Em pó, irrita os olhos.',
    curiosidade: 'Livro velho tem um leve cheiro de baunilha: a lignina do papel, parente da vanilina, se quebra com os anos.',
    fontes: [wiki('Vanillin'), wiki('Vanilla'), wiki('Edmond Albius'), F.livroVelho]
  },

  // Óxidos

  'gas-carbonico': {
    quem: 'Por volta de 1640, o flamengo Jan Baptist van Helmont queimou carvão e viu que as cinzas pesavam bem menos: o resto tinha virado um "gás". Na década de 1750, o escocês Joseph Black o estudou de verdade e o chamou de "ar fixo".',
    historia: 'Priestley morava ao lado de uma cervejaria e usou o gás dela para inventar a água com gás, avó do refrigerante. Em 1835, Thilorier abriu um cilindro de CO₂ líquido e viu aparecer uma neve: o gelo seco.',
    usos: 'Refrigerante, cerveja, extintor de incêndio, solda, gelo seco e café descafeinado, em que o CO₂ sob pressão leva a cafeína embora.',
    cuidados: 'Gelo seco está a 78 graus abaixo de zero e queima a pele. Em lugar fechado, o gás que sai dele sufoca: em 2020, três pessoas morreram em uma festa em Moscou, quando o jogaram em uma piscina.',
    curiosidade: 'Uma vela se apaga em um copo com CO₂ invisível, porque ele é mais pesado que o ar e fica no fundo.',
    fontes: [wiki('Carbon dioxide'), wiki('Joseph Priestley'), wiki('Dry ice')]
  },
  'heptoxido-dicloro': {
    historia: 'É o anidrido do ácido perclórico: com água, vira o ácido. Nele o cloro tem o maior número de oxidação que consegue ter, +7.',
    usos: 'Não tem uso no dia a dia. Interessa a quem estuda os óxidos e os ácidos do cloro.',
    cuidados: 'É um líquido oleoso e sem cor, sensível a pancadas, que explode quando esquenta. Só se trabalha com ele em quantidade mínima e em laboratório preparado.',
    curiosidade: 'Parece perigoso, e é, mas os outros óxidos de cloro são ainda mais reativos.',
    fontes: [wiki('Chlorine')]
  },
  'oxido-calcio': {
    quem: 'É a cal viva, feita queimando calcário em fornos desde antes da escrita, na Europa, na Ásia e nas Américas.',
    historia: 'No século XIX ela iluminou o teatro. Um cilindro de cal, aquecido por uma chama de hidrogênio e oxigênio, brilhava branco e forte sobre o ator principal. Em inglês, estar "in the limelight", na luz da cal, até hoje quer dizer estar no centro das atenções.',
    usos: 'O maior uso é na usina de aço, onde carrega as impurezas do ferro. Também entra no cimento, no vidro e no tratamento de água e esgoto.',
    cuidados: 'Encosta na água e ferve: a reação solta calor bastante para queimar a pele e pôr fogo em papel e madeira. Nos olhos, pode cegar. Só se usa com luvas e óculos.',
    curiosidade: 'Esse calor tem serviço: há latas de comida e de café que se esquentam sozinhas, com cal e água em um fundo separado.',
    fontes: [wiki('Calcium oxide'), wiki('Lime (material)'), wiki('Limelight'), wiki('Self-heating food packaging')]
  },
  'oxido-ferro': {
    quem: 'É o vermelho do ocre, uma das primeiras tintas da humanidade. Na África, há sinais de uso de ocre vermelho de cerca de 300 mil anos, e pedaços riscados com desenhos, de 75 mil anos, foram achados na caverna de Blombos.',
    historia: 'Com ele se pintaram cavernas na França e na Espanha, corpos e enterros em vários continentes. Também é o principal minério de ferro, com o nome de hematita, que vem de "sangue", em grego.',
    usos: 'Vira aço no alto-forno. Dá cor a tinta, tijolo, piso e maquiagem. Em pó finíssimo, dá o último polimento a joias e lentes, e já guardou música em fita cassete.',
    cuidados: 'Não é tóxico para quem toca. O pó de minério, respirado por anos, é que irrita os pulmões.',
    curiosidade: 'Ferrugem e hematita são da mesma família. É óxido de ferro também que deixa Marte vermelho.',
    fontes: [wiki('Iron(III) oxide'), wiki('Ochre'), wiki('Hematite'), wiki('Mars')]
  },
  'oxido-magnesio': {
    quem: 'O nome vem da Magnésia, região da Grécia. Os alquimistas chamavam este pó de "magnésia branca", para não confundir com a "magnésia negra", um minério de manganês.',
    historia: 'Seu dom é aguentar calor. O maior consumo dele no mundo é em tijolos que forram por dentro os fornos de aço, cimento e vidro.',
    usos: 'Isola a resistência do chuveiro e do forno elétrico: conduz calor, mas não eletricidade. Também é antiácido, laxante leve e suplemento de magnésio, e protege livros antigos da acidez do papel.',
    cuidados: 'É pouco tóxico. A fumaça branca de magnésio queimado, que é este óxido, pode dar febre em quem a respira no trabalho.',
    curiosidade: 'A luz branca e forte dos antigos flashes de fotografia era magnésio virando óxido de magnésio.',
    fontes: [wiki('Magnesium oxide'), wiki('Magnesium')]
  },
  'oxido-sodio': {
    historia: 'Quase ninguém vê este pó branco: com a umidade do ar ele já vira soda cáustica. Onde ele aparece é na conta do vidreiro. O vidro comum é descrito como tendo cerca de 15% de óxido de sódio, 70% de sílica e 9% de óxido de cálcio.',
    usos: 'Na prática, quem entra no forno é o carbonato de sódio, a barrilha. O calor tira dele o gás carbônico, e o que sobra se junta à areia e a faz derreter mais cedo.',
    cuidados: 'Reage com força com a água e com a umidade da pele e queima como a soda cáustica.',
    curiosidade: 'Em rótulos, ele pode ser só um jeito de contar: dizem quanto "Na₂O" há em um vidro ou adubo sem que o óxido esteja lá de verdade.',
    fontes: [wiki('Sodium oxide')]
  },
  'decaoxido-tetrafosforo': {
    historia: 'Por muito tempo foi chamado de pentóxido de fósforo, pela fórmula mais simples, P₂O₅. O nome continua nos rótulos, mas a molécula é o dobro: uma gaiola com quatro fósforos e dez oxigênios.',
    usos: 'É uma das substâncias com mais sede de água que existem. Seca gases e líquidos no laboratório e é uma etapa da fabricação do ácido fosfórico puro.',
    cuidados: 'Reage com a água com violência e solta muito calor. O pó queima a pele, os olhos e os pulmões.',
    curiosidade: 'É a fumaça branca que sai quando o fósforo queima.',
    fontes: [wiki('Phosphorus'), wiki('Phosphorus pentoxide'), wiki('Phosphoric acid')]
  },
  'peroxido-sodio': {
    historia: 'É o que sobra quando o sódio queima com ar de sobra: um pó amarelado, com dois oxigênios ligados um ao outro, como na água oxigenada. Na água, ele vira soda cáustica e água oxigenada.',
    usos: 'Já clareou a massa de papel e tecidos. Hoje fica mais no laboratório e na extração de minérios.',
    cuidados: 'É oxidante e corrosivo ao mesmo tempo: com papel, madeira ou óleo pode pegar fogo.',
    curiosidade: 'Ele faz uma troca útil: pega gás carbônico e devolve oxigênio. Por isso já serviu para renovar o ar em submarinos e equipamentos de mergulho.',
    fontes: [wiki('Sodium peroxide')]
  },
  'trioxido-enxofre': {
    quem: 'Em 1831, um comerciante de vinagre inglês, Peregrine Phillips, patenteou o jeito de fazê-lo em escala: passar dióxido de enxofre e ar sobre platina quente.',
    historia: 'A platina custava caro e se estragava com arsênio. Em 1901, Eugen de Haën patenteou o uso de óxidos de vanádio no lugar dela, e é assim que se faz até hoje.',
    usos: 'Quase todo vira ácido sulfúrico na mesma fábrica. Uma parte faz detergentes.',
    cuidados: 'No ar úmido vira uma névoa de ácido sulfúrico que queima tudo por onde passa, os pulmões primeiro.',
    curiosidade: 'Não se joga SO₃ direto na água, porque a névoa que sobe não assenta mais. A fábrica o dissolve em ácido sulfúrico já pronto e só depois acrescenta água.',
    fontes: [wiki('Sulfur trioxide'), wiki('Contact process')]
  },

  // Polímeros

  'borracha-natural': {
    quem: 'Na Segunda Guerra, entre 1943 e 1945, mais de 55 mil brasileiros, quase todos nordestinos, foram mandados à floresta para tirar látex para os Estados Unidos: os soldados da borracha.',
    historia: 'Entre 1879 e 1912, a Amazônia vendia borracha para o mundo, e Manaus ergueu o Teatro Amazonas. Quem cortava a seringueira vivia preso a dívidas com o patrão. Em 1876, o inglês Henry Wickham levou de Santarém cerca de 70 mil sementes, e as plantações da Ásia tiraram o mercado do Brasil.',
    usos: 'Pneu de avião, luva, balão e preservativo: veja o Contexto Industrial.',
    curiosidade: 'Chico Mendes, seringueiro do Acre, juntou trabalhadores para impedir a derrubada da floresta. Foi morto em 22 de dezembro de 1988, e a luta dele deu origem às reservas extrativistas.',
    fontes: [wikiPt('Ciclo da borracha'), wikiPt('Soldados da borracha'), wikiPt('Chico Mendes')]
  },

  // Sais

  'carbonato-calcio': {
    historia: 'É a pedra que a vida constrói. Conchas, corais, pérolas e cascas de ovo são carbonato de cálcio, e o calcário é, em boa parte, conchas antigas prensadas no fundo do mar.',
    usos: 'Vira cal e cimento no forno, mármore na escultura, carga em papel, tinta e plástico, e antiácido na farmácia.',
    cuidados: 'Não é tóxico. O pó de obra e de marmoraria, que costuma vir com sílica, é que faz mal ao pulmão.',
    curiosidade: 'Nas cavernas, a água com gás carbônico dissolve o calcário e, gota a gota, o deposita de novo: assim crescem as estalactites. A chuva ácida faz o caminho contrário e come estátuas de mármore.',
    fontes: [wiki('Calcium carbonate'), wiki('Stalactite'), wiki('Acid rain')]
  },
  'carbonato-sodio': {
    quem: 'Antes das fábricas, a soda vinha da cinza de plantas da beira do mar e, no Egito, do natrão, um sal colhido em lagos secos. No fim do século XVIII, Nicolas Leblanc achou como fazê-la do sal de cozinha.',
    historia: 'O processo Leblanc sujava o ar com ácido clorídrico. Na década de 1860, o belga Ernest Solvay criou outro, com sal, calcário e amônia, que em 1900 já respondia por 90% da produção. Em 1938 acharam uma grande jazida natural no estado de Wyoming, nos Estados Unidos.',
    usos: 'O maior destino é o vidro, que nos Estados Unidos leva quase metade, porque ele faz a areia derreter com menos calor. Também tira a dureza da água, entra no sabão em pó e corrige o pH da piscina.',
    cuidados: 'Irrita os olhos e a pele. Não é o mesmo que bicarbonato: é bem mais básico e não serve para a cozinha do dia a dia.',
    curiosidade: 'Os egípcios secavam as múmias com natrão, que tem carbonato e bicarbonato de sódio.',
    fontes: [wiki('Sodium carbonate'), wiki('Natron'), wiki('Leblanc process'), wiki('Solvay process'), fonte('Serviço Geológico dos Estados Unidos: carbonato de sódio (2026)', 'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-soda-ash.pdf')]
  },
  'cloreto-aluminio': {
    quem: 'O francês Charles Friedel e o americano James Crafts descobriram em 1877 que ele consegue pendurar cadeias de carbono no benzeno. A reação leva o nome dos dois.',
    historia: 'Foi dele que saiu o primeiro alumínio metálico: em 1825, o dinamarquês Hans Christian Ørsted o fez reagir com uma liga de potássio. O metal era tão difícil de obter que custava mais que ouro.',
    usos: 'É catalisador na fabricação de detergentes, plásticos e perfumes. Um parente dele, com água e hidróxido, é o que fecha os poros no antitranspirante.',
    cuidados: 'O pó seco chia na água e solta HCl, que queima os pulmões.',
    curiosidade: 'O alumínio desta molécula tem só seis elétrons em volta, e não oito. Falta um par, e é essa fome que faz dele um bom ácido de Lewis. No vapor, duas moléculas se juntam e uma resolve a falta da outra.',
    fontes: [wiki('Aluminium chloride'), wiki('Friedel–Crafts reaction'), wiki('History of aluminium'), wiki('Deodorant')]
  },
  'cloreto-calcio': {
    historia: 'Foi por muito tempo sobra de fábrica: o processo Solvay, que faz barrilha, gasta sal e calcário e deixa cloreto de cálcio no fim. A indústria foi achando serviço para ele.',
    usos: 'Tira a umidade de armários e galpões, assenta a poeira de estrada de terra e derrete neve. Também dá firmeza a legumes em lata, ajuda a coalhar o queijo e entra em bebida de esportista.',
    cuidados: 'Ao se dissolver, esquenta de verdade. Puro na boca ou na pele molhada, pode queimar. O potinho antimofo do armário deve ficar longe de crianças e animais.',
    curiosidade: 'Ele puxa tanta água do ar que se dissolve nela sozinho: a água que junta no potinho antimofo é isso.',
    fontes: [wiki('Calcium chloride'), wiki('Solvay process')]
  },
  'cloreto-ferro': {
    historia: 'É velho conhecido de quem monta circuitos eletrônicos em casa: a solução, vendida como percloreto de ferro, come o cobre da placa e deixa só as trilhas protegidas pela tinta.',
    usos: 'O maior uso é tratar água e esgoto: ele forma flocos que juntam a sujeira e afundam. Também grava metais e, no laboratório, denuncia fenóis, que ficam coloridos com ele.',
    cuidados: 'Queima a pele e os olhos, solta HCl com a umidade e deixa mancha marrom que não sai. O líquido usado na placa tem cobre e não deve ir para a pia.',
    curiosidade: 'O nome popular "percloreto" engana: percloreto não é perclorato. Ele não tem oxigênio nenhum.',
    fontes: [wiki('Iron(III) chloride')]
  },
  'cloreto-magnesio': {
    historia: 'É a parte amarga da água do mar. Quando a água evapora e o sal de cozinha cai, o que sobra no fundo da salina é rico nele. Os japoneses o chamam de nigari e coalham com ele o tofu.',
    usos: 'Dele se tira o metal magnésio, leve, que vai para carros, aviões e notebooks. Também derrete gelo de estrada e assenta poeira.',
    cuidados: 'O sal de derreter gelo e o da indústria não são para consumo. E cuidado com promessas de cura: veja o Contexto Medicinal.',
    curiosidade: 'O Mar Morto é tão rico nele que a água parece oleosa ao toque.',
    fontes: [wiki('Magnesium chloride'), wiki('Dead Sea'), wiki('Tofu')]
  },
  'cloreto-prata': {
    historia: 'É o sal que fez a fotografia: branco, escurece quando a luz bate, porque a luz solta a prata do cloro. No papel fotográfico, esse escurecimento desenha a imagem.',
    usos: 'Está em curativos contra micróbios, no vidro amarelo dos vitrais e em lentes que escurecem ao sol e clareiam na sombra. Em laboratório, o pó branco que aparece ao pingar nitrato de prata denuncia o sal na água.',
    cuidados: 'Tem baixa toxicidade, mas a prata que vai para o esgoto faz mal à vida da água.',
    curiosidade: 'Quase todo cloreto se dissolve na água, e este não. A amônia o dissolve, porque forma o íon diaminprata, que também está na lista de moléculas.',
    fontes: [wiki('Silver chloride'), wiki('Photochromic lens')]
  },
  'cloreto-sodio': {
    historia: 'Antes da geladeira, o sal era o que guardava a comida, e por isso valia impostos e guerras. A gabela, o odiado imposto francês do sal, foi criada em 1286, caiu em 1790, com a Revolução, voltou em 1806 e só acabou de vez em 1945. Em 1930, Mahatma Gandhi caminhou até o mar para fazer sal e desafiar o imposto inglês na Índia.',
    usos: 'A cozinha gasta pouco: a maior parte vira cloro, soda cáustica e barrilha ou derrete gelo de estrada. No Brasil, o sal vem sobretudo do litoral do Rio Grande do Norte, da região de Areia Branca, Macau e Mossoró.',
    cuidados: 'Sal demais na comida aumenta a pressão: veja o Contexto Alimentar.',
    curiosidade: 'Em Maceió, a retirada de sal-gema do subsolo fez bairros inteiros afundarem a partir de 2018. Cerca de 60 mil pessoas tiveram de sair de casa.',
    fontes: [wiki('Sodium chloride'), wiki('History of salt'), wiki('Salt March'), wikiPt('Sal de cozinha'), wikiPt('Mossoró'), wikiPt('Macau (Rio Grande do Norte)'), wikiPt('Braskem'), wiki('Sinking of Maceió'), fonte('Ministério da Economia da França: a gabela (2023)', 'https://www.economie.gouv.fr/saef/le-document-du-mois-de-novembre-2023')]
  },
  'dicromato-potassio': {
    quem: 'Em 1839, o escocês Mungo Ponton descobriu que papel com dicromato escurecia no sol e ficava insolúvel onde a luz batia.',
    historia: 'Era um jeito barato de copiar imagens, sem prata. A ideia abriu caminho para a impressão de fotografias em livros e jornais.',
    usos: 'Vira sais de cromo para curtir couro e já serviu para fixar corante em tecido. Foi o reagente dos bafômetros antigos: o álcool do sopro o fazia passar de laranja a verde.',
    cuidados: 'Tem cromo VI: causa câncer, alergia forte na pele e faz mal à vida na água. Por isso as escolas o abandonaram.',
    curiosidade: 'O nome cromo vem de "cor", em grego. O mesmo elemento dá o vermelho do rubi e o verde da esmeralda.',
    fontes: [wiki('Potassium dichromate'), wiki('Chromium'), wiki('Breathalyzer')]
  },
  'estearato-sodio': {
    quem: 'Algo parecido com sabão já era feito na Babilônia por volta de 2800 a.C., fervendo gordura com cinza. No século I, Plínio, o Velho, escreveu que o sabão era invenção dos gauleses, que avermelhavam o cabelo com ele.',
    historia: 'Por milênios a receita dependeu de cinza e rendia pouco. No fim do século XVIII vieram a soda feita do sal e o sabão em barra de fábrica, e a propaganda passou a dizer que limpeza era saúde.',
    usos: 'É o sabão em barra mais comum. Também está em desodorantes em bastão, tintas e borracha.',
    cuidados: 'Arde nos olhos e resseca a pele. Em água dura, com cálcio, forma aquela nata que gruda no banheiro.',
    curiosidade: 'Uma ponta da molécula gosta de água, e a cauda comprida, de gordura. Elas cercam a sujeira em bolinhas, com as caudas para dentro, e a água leva. É assim também que o sabão rasga a capa de gordura de alguns vírus.',
    fontes: [wiki('Sodium stearate'), wiki('Soap')]
  },
  'hipoclorito-sodio': {
    quem: 'Em 1789, no cais de Javel, em Paris, Claude Louis Berthollet passou cloro por uma solução de potassa e fez a "água de Javel", para clarear tecidos. O farmacêutico Antoine Labarraque trocou a potassa pela soda, mais barata: nasceu a água sanitária.',
    historia: 'Antes dela, clarear um tecido podia levar até seis meses, com o pano estendido ao sol no campo. Com o cloro, passou a levar horas.',
    usos: 'Tira manchas e mata micróbios na casa, no hospital e na água de beber.',
    cuidados: 'Nunca misture com nada além de água. Com vinagre, limpador de vaso ou outro ácido, solta gás cloro. Com amoníaco, solta cloraminas. Os dois machucam os pulmões e podem matar.',
    curiosidade: 'Ela perde força com o tempo, o calor e a luz. Por isso o frasco é opaco e tem data de validade.',
    fontes: [wiki('Sodium hypochlorite'), wiki('Bleach'), F.misturas]
  },
  'nitrato-prata': {
    quem: 'Alberto Magno, no século XIII, já contava que o ácido nítrico separa a prata do ouro. Os alquimistas o chamavam de "cáustico lunar", porque a prata era o metal da Lua.',
    historia: 'Em 1833, em Campinas, Hércules Florence soube por um jovem boticário que este sal escurece na luz e começou a gravar imagens com ele. Em 1834 já escrevia a palavra "photographie", anos antes de a fotografia ser anunciada na Europa.',
    usos: 'Dele saem os sais de prata dos filmes fotográficos e o espelho de prata. No laboratório, denuncia cloreto na água com um pó branco. Alguns países o usam na tinta que marca o dedo de quem já votou.',
    cuidados: 'Queima os olhos e deixa na pele manchas pretas que só somem quando a pele troca.',
    curiosidade: 'A mancha aparece depois, com a luz: é prata metálica se formando na pele.',
    fontes: [wiki('Silver nitrate'), wikiPt('Hércules Florence')]
  },
  'permanganato-potassio': {
    quem: 'Em 1659, Johann Glauber já fazia uma solução verde que mudava de cor, apelidada de "camaleão mineral". No século XIX, o inglês Henry Condy vendia cristais e líquidos dele como desinfetante.',
    historia: 'A troca de cor tem explicação: o manganês muda de carga. Roxo quando tem carga +7, verde quando tem +6, marrom quando chega a +4.',
    usos: 'Tira ferro e cheiro de ovo podre da água de poço, mata micróbios e é reagente de toda aula de química. Também segura o amadurecimento de bananas no transporte, porque destrói o etileno que elas soltam.',
    cuidados: 'Mancha tudo de marrom, queima em concentração alta e pode pegar fogo com glicerina, álcool ou papel. Guarde separado.',
    curiosidade: 'Pouquíssimo já pinta muita água de roxo: um cristal tinge uma jarra.',
    fontes: [wiki('Potassium permanganate')]
  },
  'sulfato-calcio': {
    quem: 'O gesso já revestia paredes no Egito antigo. O nome "gesso de Paris" vem das pedreiras de Montmartre, o morro da capital francesa.',
    historia: 'A mágica é a água: aquecido, o mineral gipsita perde água e vira pó; molhado, o pó pega a água de volta e endurece em minutos.',
    usos: 'Forro, parede de drywall, molde de dentista, giz de quadro e tofu. No Brasil, a maior parte sai do polo do Araripe, no sertão de Pernambuco.',
    cuidados: 'Ao endurecer, o gesso esquenta. Nunca envolva a mão em uma massa grossa de gesso: ela pode queimar.',
    curiosidade: 'Ele existe em Marte: satélites viram dunas de gipsita perto do polo norte de lá, e o robô Opportunity achou o mineral no chão.',
    fontes: [wiki('Gypsum'), wiki('Plaster'), wikiPt('Gipsita')]
  },
  'sulfato-cobre': {
    quem: 'É o vitríolo azul dos alquimistas, conhecido muito antes de alguém saber que tinha cobre, enxofre e água.',
    historia: 'Em 2008, o artista Roger Hiorns encheu um apartamento abandonado de Londres com 75 mil litros da solução dele. Quando o líquido foi retirado, paredes, chão e banheira estavam cobertos de cristais azuis.',
    usos: 'Na escola, é a estrela das feiras de ciências: a solução quente, ao esfriar, deixa crescer cristais azuis. Com outros sais, vira os reagentes que acham açúcar e proteína nos alimentos.',
    cuidados: 'É tóxico se engolido, irrita os olhos e mata peixes. Lave as mãos depois da experiência e não jogue a sobra na pia.',
    curiosidade: 'O azul vem da água. Aquecido, o cristal perde as cinco moléculas de água e fica branco; uma gota de água, e o azul volta. Serve até de teste para saber se há água em um líquido.',
    fontes: [wiki('Copper(II) sulfate')]
  }
};
