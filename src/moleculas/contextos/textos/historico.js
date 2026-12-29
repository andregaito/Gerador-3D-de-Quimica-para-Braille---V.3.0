import { F, artigo, fonte, wiki } from '../fontes';

export default {
  uracila: {
    quem: 'O nome é de 1885, do químico alemão Robert Behrend, que mexia com o ácido úrico. Quem a achou na natureza foi Alberto Ascoli, em 1900, ao quebrar o material do núcleo das leveduras.',
    historia: 'Ela responde a uma pergunta boa: por que o RNA usa uracila e o DNA usa timina, que é uma uracila com um grupo metila? Uma explicação aceita é que a citosina às vezes vira uracila sozinha. Como o DNA usa timina, a célula sabe que uracila ali é erro e pode consertar.',
    usos: 'Está no RNA de todos os seres vivos e serve de ponto de partida para remédios e herbicidas.',
    curiosidade: 'Ela já foi encontrada fora da Terra: no meteorito Murchison e nas amostras do asteroide Ryugu, trazidas por uma sonda japonesa e analisadas em 2023.',
    fontes: [wiki('Uracil')]
  },

  glicina: {
    quem: 'Henri Braconnot a obteve em 1820, na França, ao tratar gelatina com ácido sulfúrico. Achou que fosse um açúcar, por causa do gosto doce. Só em 1838 Jean-Baptiste Boussingault mostrou que ela tinha nitrogênio.',
    historia: 'Foi um dos primeiros aminoácidos conhecidos. E é o único dos comuns que não tem versão esquerda e direita: o carbono do meio carrega dois hidrogênios iguais.',
    usos: 'Está em quase todas as proteínas e é cerca de 35% do colágeno. Também é aditivo que realça o sabor e matéria-prima da indústria química.',
    curiosidade: 'Ela existe no espaço. Apareceu no meteorito Murchison, em 1970, na poeira do cometa Wild 2 trazida pela sonda Stardust, com confirmação em 2009, e em 2016 a sonda Rosetta a detectou no cometa 67P.',
    fontes: [wiki('Glycine')]
  },

  adenina: {
    quem: 'Albrecht Kossel a encontrou em 1885, em uma amostra de pâncreas, e tirou o nome da palavra grega para glândula.',
    historia: 'Em 1961, Joan Oró e Aubrey Kimball mostraram que ela se forma em água só com amônia e cianeto de hidrogênio. A conta fecha: C₅H₅N₅ são cinco moléculas de HCN. Foi uma pista importante de como a vida pode ter começado.',
    usos: 'Está no DNA e no RNA de todos os seres vivos, no ATP, que carrega energia, e no NAD e no FAD, que ajudam a célula a respirar.',
    curiosidade: 'Em 2011, a NASA analisou meteoritos e concluiu que peças do DNA e do RNA, como a adenina, podem se formar no espaço.',
    fontes: [wiki('Adenine')]
  },

  citosina: {
    quem: 'Albrecht Kossel e Albert Neumann a descobriram e lhe deram o nome em 1894, trabalhando com o timo de bezerros.',
    historia: 'A estrutura foi proposta em 1903, e no mesmo ano a molécula foi feita em laboratório.',
    usos: 'Está no DNA e no RNA de todos os seres vivos. É a mais instável das letras: às vezes perde a amina e vira uracila, e a célula precisa consertar o erro para não sofrer mutação.',
    curiosidade: 'Em 1998, pesquisadores de Oxford usaram a citosina em um computador quântico de dois qubits, uma das primeiras demonstrações desse tipo. Em 2021, ela foi anunciada em meteoritos.',
    fontes: [wiki('Cytosine')]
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

  'cloreto-hidrogenio': {
    quem: 'Por volta do ano 900, o sábio persa Al-Razi aqueceu sais e soltou esse gás, talvez a primeira forma de obtê-lo. No século XVII, Johann Glauber descreveu o método que a indústria usaria depois. O nome "ácido clorídrico" é de Gay-Lussac, de 1814.',
    historia: 'Na Revolução Industrial, as fábricas de soda soltavam HCl pela chaminé, e a fumaça ácida estragava tudo em volta. Em 1863 o Reino Unido aprovou a Lei dos Álcalis, que obrigou a prender o gás em água: uma das primeiras leis contra a poluição do ar.',
    usos: 'Está no seu estômago: mantém o pH entre 1 e 2, ajuda a digerir proteínas e mata micróbios. Na indústria, tira a ferrugem do aço e entra na fabricação do PVC. Em casa, é o ácido muriático da limpeza pesada.',
    cuidados: 'Queima a pele e os olhos, e o vapor irrita a respiração. Misturado com água sanitária, solta gás cloro, que é tóxico. A Polícia Federal controla a venda do ácido concentrado.',
    curiosidade: '"Muriático" vem da palavra latina para salmoura: o ácido era feito com sal de cozinha.',
    fontes: [wiki('Hydrochloric acid'), F.misturas, F.policiaFederal]
  },

  cloro: {
    quem: 'Carl Wilhelm Scheele o obteve em 1774, mas achou que era um composto com oxigênio. Humphry Davy mostrou em 1810 que era um elemento e tirou o nome do grego para verde-pálido, a cor do gás.',
    historia: 'Antes de ser arma, já salvava vidas. Em 1847, em Viena, Ignaz Semmelweis fez os médicos lavarem as mãos com água clorada antes dos partos. Em 1908, Jersey City foi a primeira cidade dos Estados Unidos a clorar a água sem parar.',
    usos: 'Desinfeta a água da torneira e da piscina e vira água sanitária. De 35% a 40% do cloro do mundo acaba no PVC, o plástico dos canos. No Brasil, a água da torneira deve ter de 0,2 a 5 miligramas de cloro por litro.',
    cuidados: 'O gás é tóxico e ataca os olhos e os pulmões. Em casa, o perigo é misturar produtos: água sanitária com ácido solta cloro, e com amônia solta outros gases irritantes.',
    curiosidade: 'O "cheiro de cloro" da piscina quase não é cloro: são as cloraminas, que se formam quando ele reage com suor e urina.',
    fontes: [wiki('Chlorine'), F.agua, F.misturas]
  },

  'acido-cloroso': {
    historia: 'É o ácido do cloro mais difícil de segurar: não dá para isolar nem concentrar sem que ele se desmanche. Quem entrou na história foi o sal dele, o clorito de sódio, que é estável.',
    usos: 'O clorito de sódio branqueia tecidos e papel e serve para gerar dióxido de cloro, usado para desinfetar água e superfícies.',
    cuidados: 'Cuidado com o falso remédio que circula na internet: vendem dióxido de cloro para "curar" autismo e "inativar" vacinas. É mentira. Ele é produto de limpeza, e os sites que o vendiam foram notificados pelo Ministério da Justiça em 2024.',
    curiosidade: 'Nos ácidos do cloro, cada oxigênio a mais deixa o ácido mais forte: hipocloroso, cloroso, clórico e perclórico. Compare os quatro na lista de moléculas.',
    fontes: [wiki('Chlorine'), F.dioxidoCloro]
  },

  'heptoxido-dicloro': {
    historia: 'É o anidrido do ácido perclórico: com água, vira o ácido. Nele o cloro tem o maior número de oxidação que consegue ter, +7.',
    usos: 'Não tem uso no dia a dia. Interessa a quem estuda os óxidos e os ácidos do cloro.',
    cuidados: 'É um líquido oleoso e sem cor, sensível a pancadas, que explode quando esquenta. Só se trabalha com ele em quantidade mínima e em laboratório preparado.',
    curiosidade: 'Parece perigoso, e é, mas os outros óxidos de cloro são ainda mais reativos.',
    fontes: [wiki('Chlorine')]
  },

  helio: {
    quem: 'Foi descoberto no Sol antes de ser achado na Terra. Em 18 de agosto de 1868, Pierre Janssen e Norman Lockyer viram na luz solar uma linha de cor que nenhum elemento conhecido tinha. Anos depois, William Ramsay o obteve de um mineral de urânio.',
    historia: 'Tomou o lugar do hidrogênio nos dirigíveis depois do incêndio do Hindenburg, em 1937, porque não pega fogo.',
    usos: 'Enche balões, entra na mistura que os mergulhadores de grande profundidade respiram e, líquido, a 269 graus abaixo de zero, esfria os ímãs das máquinas de ressonância magnética.',
    cuidados: 'Respirar hélio para afinar a voz é perigoso: ele toma o lugar do oxigênio, e a pessoa pode desmaiar sem perceber. Direto do cilindro, a pressão pode romper o pulmão.',
    curiosidade: 'O nome vem de Hélios, o Sol para os gregos.',
    fontes: [wiki('Noble gas'), wiki('Helium')]
  },

  neonio: {
    quem: 'William Ramsay o descobriu em 1898, ao separar os gases do ar líquido. O nome vem do grego para "novo".',
    usos: 'Dá a luz vermelha alaranjada dos letreiros. As outras cores de "neon" quase sempre vêm de outros gases ou de um pó que brilha por dentro do vidro. Líquido, também serve para resfriar.',
    curiosidade: 'Neônio líquido tem mais de 40 vezes a capacidade de resfriar do hélio líquido. Mesmo assim, o hélio é mais usado, porque chega a temperaturas mais baixas.',
    fontes: [wiki('Noble gas')]
  },

  argonio: {
    quem: 'Lord Rayleigh notou que o nitrogênio tirado do ar era um pouco mais denso que o feito em laboratório: havia outro gás escondido ali. Com William Ramsay, isolou o argônio em 1895. Os dois ganharam o Nobel de 1904, Rayleigh o de Física e Ramsay o de Química.',
    historia: 'Cem anos antes, em 1784, Henry Cavendish já tinha percebido que sobrava no ar um gás que não reagia com nada, mas não soube dizer o que era.',
    usos: 'Protege a solda do oxigênio do ar e enche lâmpadas, para o filamento não queimar. Está em cada respiração sua: é 0,94% do ar.',
    curiosidade: 'O nome vem do grego para "preguiçoso". Quase todo o argônio do ar nasceu do potássio-40, um átomo radioativo que existe nas rochas.',
    fontes: [wiki('Noble gas')]
  },

  criptonio: {
    quem: 'William Ramsay e Morris Travers o descobriram em 1898, no que sobrava do ar líquido depois de evaporar quase tudo. O nome vem do grego para "escondido".',
    historia: 'De 1960 a 1983, o metro foi definido por ele: valia 1.650.763,73 comprimentos de onda de uma luz alaranjada do criptônio-86. Depois a medida passou a usar a velocidade da luz.',
    usos: 'Enche lâmpadas, porque o filamento se gasta mais devagar, e o vão entre os vidros duplos de janelas que isolam o frio.',
    curiosidade: 'Os satélites de internet Starlink usam criptônio nos motores elétricos que os mantêm em órbita.',
    fontes: [wiki('Noble gas'), wiki('Krypton')]
  },

  xenonio: {
    quem: 'William Ramsay o descobriu em 1898, também no ar líquido. O nome vem do grego para "estranho" ou "estrangeiro".',
    historia: 'Em 1962, Neil Bartlett fez reagir o xenônio e criou o primeiro composto de um gás nobre. Até ali os livros diziam que esses gases não se ligavam a nada.',
    usos: 'Dá a luz branca e forte dos projetores de cinema e empurra satélites e sondas nos motores de íons. Também é anestésico: veja o Contexto Medicinal.',
    curiosidade: 'Com o flúor, ele forma moléculas que você pode abrir aqui na lista: o XeF₂ e o XeF₄.',
    fontes: [wiki('Noble gas')]
  },

  radonio: {
    quem: 'Ernest Rutherford e Robert Owens o encontraram em 1899, no Canadá. Em 1900, Friedrich Ernst Dorn viu que ele saía do rádio, como uma "emanação".',
    historia: 'Já em 1530 se falava de uma doença dos mineiros. Em 1879 ela ganhou nome: câncer de pulmão, nas minas de Schneeberg, na Alemanha. O culpado era o radônio que eles respiravam.',
    usos: 'Quase não tem uso: hoje é mais vigiado do que aproveitado. Mesmo assim, algumas estações de águas ainda oferecem banhos com radônio.',
    curiosidade: 'Não existe radônio estável: os 39 tipos conhecidos são todos radioativos. O mais comum, o radônio-222, perde metade dos átomos em menos de 4 dias.',
    fontes: [wiki('Noble gas'), wiki('Radon')]
  },

  'difluoreto-xenonio': {
    quem: 'Surgiu em 1962, meses depois de Neil Bartlett mostrar que o xenônio reage. O químico alemão Rudolf Hoppe foi um dos primeiros a obtê-lo.',
    historia: 'Derrubou uma certeza dos livros, a de que gás nobre não forma composto. A molécula é reta: o xenônio fica no meio e tem três pares de elétrons sobrando em volta.',
    usos: 'É um dos poucos compostos de gás nobre à venda. Serve para pôr flúor em outras moléculas e para corroer silício com precisão na fabricação de peças microscópicas.',
    cuidados: 'Com a umidade, solta ácido fluorídrico, que é muito perigoso. O cheiro é forte e irritante.',
    fontes: [wiki('Noble gas'), wiki('Xenon difluoride')]
  },

  'tetrafluoreto-xenonio': {
    quem: 'Howard Claassen, Henry Selig e John Malm o fizeram em 1962, no Laboratório Argonne, nos Estados Unidos, aquecendo xenônio com flúor.',
    historia: 'Foi o primeiro composto de um gás nobre com um só outro elemento. A geometria é o exemplo clássico das aulas: quatro flúores nos cantos de um quadrado e dois pares de elétrons, um em cima e outro embaixo do xenônio.',
    usos: 'Quase só em laboratório, em análises e para mostrar geometria molecular.',
    cuidados: 'Reage com a água e forma um composto de xenônio e oxigênio que explode. Só se trabalha com ele bem seco.',
    fontes: [wiki('Noble gas'), wiki('Xenon tetrafluoride')]
  },

  fluor: {
    quem: 'Henri Moissan o isolou em 26 de junho de 1886, com eletricidade e muito frio. Ganhou o Nobel de Química de 1906 e morreu dois meses depois.',
    historia: 'Antes dele, vários químicos se feriram tentando, e pelo menos dois morreram, Paulin Louyet e Jérôme Nicklès. Ficaram conhecidos como os mártires do flúor.',
    usos: 'A maior parte do gás vira hexafluoreto de urânio, uma etapa da fabricação do combustível das usinas nucleares.',
    cuidados: 'O gás puro ataca quase tudo, do vidro à pele. Não confunda com o fluoreto da pasta de dente, que é um sal, estável e em quantidade pequena.',
    curiosidade: 'O nome foi ideia de André-Marie Ampère, em uma carta de 1812. Moissan foi elogiado por domar "a fera selvagem entre os elementos".',
    fontes: [wiki('Fluorine')]
  },

  'acido-fluoridrico': {
    quem: 'Andreas Marggraf o caracterizou em 1764, mas os vidreiros já o usavam desde 1720 para gravar desenhos.',
    historia: 'Foi dele que muita gente tentou tirar o flúor no século XIX, e vários se feriram. Só Henri Moissan conseguiu, em 1886.',
    usos: 'Grava vidro, ajuda a fabricar chips de computador e é a porta de entrada do flúor na indústria: dele saem o teflon e os gases de geladeira.',
    cuidados: 'Na tabela ele é um ácido fraco, mas é dos mais perigosos: atravessa a pele e prende o cálcio e o magnésio do sangue. O socorro usa gluconato de cálcio e tem de ser rápido, mesmo quando quase não dói.',
    curiosidade: 'Ataca o vidro, coisa que os outros ácidos não fazem. Por isso é guardado em frasco de plástico.',
    fontes: [wiki('Fluorine'), wiki('Hydrofluoric acid')]
  },

  'trifluoreto-boro': {
    quem: 'Joseph Gay-Lussac e Louis Jacques Thénard o descobriram em 1808, quando tentavam obter o ácido fluorídrico.',
    historia: 'Virou o exemplo dos livros para ácido de Lewis. O boro fica com só seis elétrons em volta e aceita o par de quem tiver sobrando, como a amônia.',
    usos: 'É catalisador na indústria química, para juntar moléculas pequenas em plásticos e resinas, e serve para colocar boro nos chips de silício.',
    cuidados: 'É um gás tóxico e corrosivo, que solta fumaça branca no ar úmido.',
    curiosidade: 'A molécula é plana, com os três flúores a 120 graus um do outro. Quando a amônia chega, ela se dobra e vira quase uma pirâmide.',
    fontes: [wiki('Fluorine'), wiki('Boron trifluoride')]
  },

  'pentafluoreto-bromo': {
    quem: 'Foi feito pela primeira vez em 1931, juntando bromo e flúor.',
    historia: 'Chegou a ser estudado como oxidante para foguetes. Nas aulas, mostra a geometria de pirâmide de base quadrada: cinco flúores e um par de elétrons em volta do bromo.',
    usos: 'Tira o oxigênio de dentro das rochas, para os geólogos medirem os tipos de átomos e descobrirem de onde elas vieram.',
    cuidados: 'É corrosivo, e reage com violência com água e com quase tudo o que é orgânico.',
    fontes: [wiki('Bromine pentafluoride')]
  },

  'heptafluoreto-iodo': {
    quem: 'O grupo do químico alemão Otto Ruff o obteve em 1930, fazendo o flúor reagir com iodo.',
    historia: 'É raro ver um átomo com sete vizinhos. Nos livros, ele é o exemplo da bipirâmide pentagonal: cinco flúores em volta, um em cima e um embaixo.',
    usos: 'Fica no laboratório, como fonte de flúor e exemplo de geometria.',
    cuidados: 'Irrita os pulmões, os olhos e a pele, e é oxidante forte: pode pôr fogo em material orgânico.',
    curiosidade: 'Entre os halogênios, só o iodo consegue segurar sete flúores: é o maior deles que forma esses compostos.',
    fontes: [wiki('Fluorine'), wiki('Iodine heptafluoride')]
  },

  'tetrafluoreto-enxofre': {
    historia: 'É o exemplo da geometria de gangorra: quatro flúores e um par de elétrons em volta do enxofre. O par empurra os flúores e deixa a molécula torta.',
    usos: 'Troca oxigênio por flúor em moléculas orgânicas. Assim se fazem partes de remédios e de agrotóxicos.',
    cuidados: 'É um gás tóxico e corrosivo. Com a água, até a do ar, solta ácido fluorídrico.',
    curiosidade: 'Compare com o SF₆: com dois flúores a mais, o enxofre fica todo cercado, e o gás vira um dos mais parados que existem.',
    fontes: [wiki('Sulfur'), wiki('Sulfur tetrafluoride')]
  },

  'enxofre-s6': {
    quem: 'O químico francês Rodolphe Engel preparou o S₆ em 1891.',
    historia: 'O enxofre gosta de formar anéis. O mais comum é a coroa de oito átomos, o S₈, mas existem anéis de seis, sete, doze e até vinte.',
    usos: 'Aparece em pequena quantidade dentro do enxofre comum. Puro, serve para estudar como um mesmo elemento forma moléculas diferentes.',
    curiosidade: 'Mudou o anel, mudou a cor: o S₈ é amarelo, e o S₆, laranja avermelhado.',
    fontes: [wiki('Sulfur'), wiki('Allotropes of sulfur')]
  },

  nitrogenio: {
    quem: 'O médico escocês Daniel Rutherford o separou em 1772 e o chamou de "ar nocivo", porque nada respirava nem queimava nele. Lavoisier preferiu azoto, "sem vida". O nome nitrogênio é de Jean-Antoine Chaptal, de 1790.',
    historia: 'No começo do século XX, aprendeu-se a prendê-lo na amônia para fazer adubo, e isso mudou a quantidade de comida do mundo. Veja o Contexto Agrícola da amônia.',
    usos: 'É 78% do ar. Enche pacotes de salgadinho, para a comida não ficar rançosa, e pneus de avião e de carro de corrida. Líquido, guarda congelados sangue, óvulos e espermatozoides.',
    cuidados: 'Não é veneno, mas toma o lugar do oxigênio: em lugar fechado, a pessoa desmaia sem aviso. Em 1981 dois técnicos morreram assim na preparação do ônibus espacial. O líquido queima de tão frio e nunca deve ser bebido.',
    curiosidade: 'Quem sobe rápido demais de um mergulho fundo fica com bolhas de nitrogênio no sangue: é a doença da descompressão.',
    fontes: [wiki('Nitrogen')]
  },

  'acido-nitrico': {
    quem: 'Alquimistas europeus já o descreviam por volta de 1300, com o nome de água-forte. No século XVII, Johann Glauber o destilava do salitre. Em 1785, Henry Cavendish o obteve com faíscas elétricas no ar úmido.',
    historia: 'Misturado com ácido clorídrico vira água régia, que dissolve até ouro. Quando os nazistas ocuparam a Dinamarca, na Segunda Guerra, George de Hevesy dissolveu nela duas medalhas do Nobel, para que não fossem levadas. O líquido ficou esquecido em uma prateleira, e depois da guerra as medalhas foram refeitas com o mesmo ouro.',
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

  'fosforo-branco': {
    quem: 'Hennig Brand, alquimista de Hamburgo, o descobriu em 1669. Procurava a pedra filosofal, que transformaria metais em ouro, e destilou urina até sobrar uma cera que brilhava no escuro.',
    historia: 'Foi o primeiro elemento descoberto desde a Antiguidade. No século XIX virou a cabeça dos palitos de fósforo, e quem trabalhava nas fábricas adoecia: o osso da mandíbula apodrecia. As operárias de Londres fizeram greve em 1888, e em 1906 um tratado assinado em Berna baniu esses palitos.',
    usos: 'Hoje é matéria-prima da indústria: dele sai o ácido fosfórico puro usado em alimentos.',
    cuidados: 'Pega fogo sozinho no ar, às vezes já perto dos 30 graus, e é muito tóxico. Por isso é guardado debaixo de água.',
    curiosidade: 'Fósforo quer dizer "portador da luz". O brilho vem da reação lenta com o oxigênio do ar.',
    fontes: [wiki('Phosphorus'), wiki('Phosphoric acid')]
  },

  'fosforo-vermelho': {
    quem: 'Anton von Schrötter, em Viena, mostrou em dezembro de 1847 que o pó vermelho que aparecia no fósforo branco era o mesmo elemento, com os átomos ligados de outro jeito.',
    historia: 'Acabou com o envenenamento nas fábricas de palitos. No fósforo de segurança, criado na Suécia, ele fica na lixa da caixa, e não na cabeça do palito. Por isso o palito quase só acende na própria caixa.',
    usos: 'Está na lixa da caixa de fósforos e em plásticos que resistem ao fogo.',
    cuidados: 'É bem menos perigoso que o branco: não brilha nem pega fogo sozinho. Mas acende com atrito, e a Polícia Federal controla a venda.',
    curiosidade: 'O branco vira vermelho devagar, só com a luz do sol.',
    fontes: [wiki('Phosphorus'), wiki('Allotropes of phosphorus'), wiki('Match'), F.policiaFederal]
  },

  'fosforo-roxo': {
    quem: 'O alemão Johann Wilhelm Hittorf obteve os cristais em 1865, deixando o fósforo se formar de novo dentro de chumbo derretido. Por isso ele também se chama fósforo de Hittorf.',
    historia: 'A estrutura só foi decifrada em 1969, por Thurn e Krebs: os átomos formam tubos compridos, e os tubos se cruzam em 90 graus. O modelo desta página usa as posições que eles mediram.',
    usos: 'Fica no laboratório. Folhas muito finas dele são estudadas para fazer componentes eletrônicos e sensores de luz.',
    curiosidade: 'Branco, vermelho, roxo e preto são o mesmo elemento. Só muda como cada átomo se liga aos vizinhos, e isso decide se ele brilha no escuro, acende o palito ou conduz eletricidade.',
    fontes: [wiki('Phosphorus'), wiki('Allotropes of phosphorus'), artigo('fósforo violeta em sensores de luz', '10.1002/smll.202301463'), fonte('Banco de cristais COD: fósforo de Hittorf (Thurn e Krebs, 1969)', 'https://www.crystallography.net/cod/2107377.html')]
  },

  'fosforo-preto': {
    quem: 'O físico Percy Bridgman o descobriu em 1914, ao espremer fósforo branco com uma pressão enorme. Em 1946 ganhou o Nobel de Física pelo que descobriu sobre altas pressões.',
    historia: 'Ficou cem anos quase esquecido. Em 2014, cientistas tiraram dele folhas de poucos átomos de espessura, o fosforeno, parente do grafeno, e ele voltou à moda.',
    usos: 'Continua no laboratório, em pesquisas de transistores, baterias e sensores.',
    curiosidade: 'Parece grafite: é escuro, solta lascas e conduz eletricidade. É a forma mais estável do fósforo e a que menos reage.',
    fontes: [wiki('Phosphorus'), wiki('Allotropes of phosphorus'), wiki('Phosphorene')]
  },

  'decaoxido-tetrafosforo': {
    historia: 'Por muito tempo foi chamado de pentóxido de fósforo, pela fórmula mais simples, P₂O₅. O nome continua nos rótulos, mas a molécula é o dobro: uma gaiola com quatro fósforos e dez oxigênios.',
    usos: 'É uma das substâncias com mais sede de água que existem. Seca gases e líquidos no laboratório e é uma etapa da fabricação do ácido fosfórico puro.',
    cuidados: 'Reage com a água com violência e solta muito calor. O pó queima a pele, os olhos e os pulmões.',
    curiosidade: 'É a fumaça branca que sai quando o fósforo queima.',
    fontes: [wiki('Phosphorus'), wiki('Phosphorus pentoxide'), wiki('Phosphoric acid')]
  },

  'pentacloreto-fosforo': {
    quem: 'Humphry Davy o preparou em 1808. Em 1816, Pierre Louis Dulong acertou a composição.',
    historia: 'É o exemplo das aulas para a bipirâmide trigonal: três cloros em volta do fósforo, um em cima e um embaixo. No sólido, as moléculas trocam um cloro entre si e viram dois íons, PCl₄⁺ e PCl₆⁻.',
    usos: 'Na indústria química, serve para pôr cloro em outras moléculas.',
    cuidados: 'Com a água, até a do ar, solta ácido clorídrico, que ataca os olhos e os pulmões. A Polícia Federal controla a venda.',
    fontes: [wiki('Phosphorus'), wiki('Phosphorus pentachloride'), F.policiaFederal]
  },

  fosfina: {
    quem: 'Philippe Gengembre, aluno de Lavoisier, obteve o gás em 1783.',
    historia: 'Em 2020, astrônomos anunciaram sinais de fosfina nas nuvens de Vênus, e muita gente pensou em vida. Outros grupos refizeram as contas e não acharam nada. O debate continua.',
    usos: 'Protege os grãos guardados em silos: veja o Contexto Agrícola. Também põe fósforo dentro do silício dos chips.',
    cuidados: 'É muito tóxica, e a que tem impurezas pega fogo sozinha no ar. O cheiro lembra alho ou peixe podre.',
    curiosidade: 'Tem a forma da amônia, uma pirâmide com três hidrogênios, mas mais fechada: 93,5 graus entre as ligações, contra 107 da amônia.',
    fontes: [wiki('Phosphine')]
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

  'acido-hipofosforoso': {
    quem: 'O francês Pierre Louis Dulong o preparou em 1816.',
    historia: 'É outra pegadinha de prova: a fórmula H₃PO₂ tem três hidrogênios, e só um sai como ácido. Os outros dois estão presos ao fósforo.',
    usos: 'Um sal dele cobre peças de metal, e até de plástico, com níquel sem usar eletricidade. É assim que se protegem peças de máquina e se prepara plástico para ser cromado.',
    cuidados: 'É corrosivo e, aquecido, solta fosfina, um gás tóxico. A Polícia Federal controla a venda.',
    fontes: [wiki('Phosphorus'), wiki('Hypophosphorous acid'), F.policiaFederal]
  },

  oxigenio: {
    quem: 'Carl Wilhelm Scheele o obteve na Suécia por volta de 1772, e Joseph Priestley, na Inglaterra, em 1º de agosto de 1774. Priestley publicou primeiro, em 1775. Bem antes deles, Michael Sendivogius já falava em um "alimento da vida" escondido no ar.',
    historia: 'Quem entendeu o achado foi Antoine Lavoisier, que em 1777 mostrou que era um elemento e que é ele que alimenta o fogo. O nome quer dizer "gerador de ácidos", porque Lavoisier pensava que todo ácido tinha oxigênio. Nisso errou: o HCl não tem.',
    usos: 'É 21% do ar e quase metade do peso da crosta da Terra, preso nas rochas. Mais da metade do que se vende vai para as usinas de aço. O resto solda e corta metal, leva foguetes e abastece hospitais.',
    cuidados: 'Não queima, mas faz queimar: em oxigênio puro o fogo corre. Foi o que matou os três astronautas da Apollo 1, em 1967, dentro da cápsula, ainda em terra.',
    curiosidade: 'Líquido, ele é azul e fica preso entre os polos de um ímã.',
    fontes: [wiki('Oxygen')]
  },

  iodo: {
    quem: 'Bernard Courtois o encontrou por acaso em 1811, na França. Ele fazia salitre para a pólvora com cinza de algas e, ao juntar ácido sulfúrico, viu subir uma nuvem violeta.',
    historia: 'O nome veio em 1813, de Gay-Lussac, e quer dizer "violeta" em grego. Em 1908 a tintura de iodo começou a ser usada para limpar a pele antes de cirurgias.',
    usos: 'Está no sal de cozinha, no antisséptico, no contraste de exames de raio X e na caneta que denuncia nota falsa: ela escurece no papel comum, que tem amido, e não na cédula verdadeira.',
    cuidados: 'O vapor irrita os olhos e os pulmões, e o sólido mancha e queima a pele.',
    curiosidade: 'Muita gente aprende que ele não derrete, só vira vapor. Derrete, sim: a 113,7 graus, e o líquido é violeta bem escuro.',
    fontes: [wiki('Iodine'), F.salIodado]
  },

  'acido-iodidrico': {
    historia: 'Na família HF, HCl, HBr e HI, é o ácido mais forte. O iodo é grande, a ligação com o hidrogênio é comprida e fraca, e o hidrogênio sai com facilidade.',
    usos: 'Ajuda a fabricar ácido acético em escala industrial, no processo Cativa, e põe iodo em outras moléculas.',
    cuidados: 'É corrosivo, e o gás ataca os pulmões. A Polícia Federal controla a venda, porque ele é desviado para fazer drogas.',
    curiosidade: 'O frasco esquecido aberto fica marrom: o oxigênio do ar leva o hidrogênio e deixa iodo.',
    fontes: [wiki('Iodine'), wiki('Hydroiodic acid'), F.policiaFederal]
  },

  'acido-sulfurico': {
    quem: 'Alquimistas árabes e europeus já o conheciam como óleo de vitríolo, porque saía do vitríolo, um sulfato de ferro. Em 1746, John Roebuck passou a fabricá-lo em câmaras de chumbo, em Birmingham, na Inglaterra.',
    historia: 'Virou termômetro da indústria: ainda em 2002, a quantidade de ácido sulfúrico que um país fazia era vista como bom sinal da força das fábricas dele. O processo de hoje é de 1831, de Peregrine Phillips.',
    usos: 'É um dos produtos químicos mais fabricados do mundo, com cerca de 260 milhões de toneladas em 2022. A maior parte vira adubo. Também está na bateria do carro, nos detergentes e em desentupidores.',
    cuidados: 'Queima a pele e pode cegar. Para diluir, é sempre o ácido na água, devagar, e nunca a água no ácido: o calor faz a mistura ferver e espirrar. A Polícia Federal controla a venda.',
    curiosidade: 'As nuvens de Vênus são feitas dele. E, sobre o açúcar, ele arranca a água e deixa crescer uma coluna preta de carvão.',
    fontes: [wiki('Sulfuric acid'), F.policiaFederal]
  },

  'acido-perclorico': {
    quem: 'O químico austríaco Friedrich von Stadion o descobriu por volta de 1815.',
    historia: 'Em 20 de fevereiro de 1947, em Los Angeles, uma oficina que usava uma mistura dele para polir metal explodiu. Morreram 17 pessoas, 150 ficaram feridas e cerca de 250 casas foram danificadas.',
    usos: 'Dele saem os percloratos, que levam o oxigênio dentro dos foguetes de combustível sólido.',
    cuidados: 'É o mais estável dos ácidos do cloro com oxigênio, mas, concentrado, explode em contato com madeira, papel, óleo ou qualquer material orgânico.',
    curiosidade: 'Há percloratos no solo de Marte, o que preocupa quem planeja plantar ou beber água por lá.',
    fontes: [wiki('Chlorine'), wiki('Perchloric acid'), wiki('Perchlorate')]
  },

  'acido-clorico': {
    historia: 'Não dá para guardar puro: só existe em água fria, até perto de 30%. Mais forte que isso, ele se desmancha. Quem ficou famoso foi um sal dele, o clorato de potássio, que está na cabeça do palito de fósforo.',
    usos: 'O ácido fica no laboratório. O clorato de sódio, outro sal, é feito em grande quantidade para produzir o dióxido de cloro que branqueia o papel.',
    cuidados: 'É ácido forte e oxidante forte ao mesmo tempo. Seco sobre papel ou tecido, pode pegar fogo.',
    curiosidade: 'A série do cloro ajuda a decorar os nomes: hipocloroso tem 1 oxigênio, cloroso 2, clórico 3 e perclórico 4.',
    fontes: [wiki('Chlorine'), wiki('Chloric acid'), wiki('Sodium chlorate')]
  },

  'acido-hipocloroso': {
    quem: 'O francês Antoine Balard, o mesmo que descobriu o bromo, o obteve em 1834.',
    historia: 'É o verdadeiro trabalhador da água clorada: quando se põe cloro ou água sanitária na água, quem mata os micróbios é, sobretudo, o ácido hipocloroso que se forma.',
    usos: 'Está na água da torneira, na piscina e em produtos para lavar feridas e superfícies. Puro não se guarda, porque se desmancha.',
    cuidados: 'Misturar água sanitária com vinagre, limpador de vaso ou outro ácido faz o equilíbrio andar para trás e solta gás cloro, tóxico.',
    curiosidade: 'Seu corpo também o fabrica: glóbulos brancos usam ácido hipocloroso para matar as bactérias que engolem. Veja o Contexto Medicinal.',
    fontes: [wiki('Chlorine'), wiki('Hypochlorous acid'), F.misturas]
  }
};
