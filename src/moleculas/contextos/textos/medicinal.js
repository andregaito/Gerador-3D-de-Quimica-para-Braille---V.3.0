/** Contexto Medicinal: fármacos, hormônios, biomoléculas e outras substâncias usadas na medicina.
 *
 * Sem dose e sem recomendação de uso. Tópicos e parágrafo final em ../categorias.js. */
import { F, artigo, fonte, wiki } from '../fontes';

export default {
  // Ácidos inorgânicos

  'acido-borico': {
    serve: 'Já foi usado, bem diluído, para lavar os olhos e em cortes e queimaduras leves: é a água boricada. Hoje o uso médico é restrito, como em certos tratamentos de candidíase que não responde a outros remédios.',
    age: 'Freia o crescimento do fungo: atrapalha o jeito como a célula dele usa o oxigênio. Em concentração alta, chega a matá-lo.',
    quem: 'O químico Wilhelm Homberg (1652 a 1715) foi o primeiro a prepará-lo e o chamou de "sal sedativo".',
    riscos: 'É tóxico se engolido, e a pele machucada o absorve. Um estudo de 1983 conta de sete bebês que tiveram convulsões: a chupeta era molhada em uma mistura de mel com bórax, um sal dele. A Sociedade Brasileira de Pediatria alerta contra o slime caseiro feito com bórax.',
    usos: 'Inseticida para baratas, vidro que aguenta calor e usinas nucleares: veja o Contexto Histórico.',
    lei: 'A Polícia Federal controla a venda do ácido concentrado, em quantidade.',
    fontes: [wiki('Boric acid'), artigo('diretriz sobre candidíase', '10.1111/j.1439-0507.2012.02185.x'), F.policiaFederal, artigo('como o ácido bórico age no fungo (2009)', '10.1093/jac/dkn486'), artigo('mel com bórax na chupeta de bebês (1983)', '10.1136/adc.58.9.737'), fonte('Sociedade Brasileira de Pediatria: riscos do slime caseiro', 'https://www.sbp.com.br/imprensa/detalhe/nid/sociedade-brasileira-de-pediatria-alerta-para-riscos-de-intoxicacao-de-criancas-devido-a-fabricacao-de-slime')]
  },
  'acido-hipocloroso': {
    serve: 'É usado, em solução fraca, para lavar feridas e limpar pálpebras e superfícies.',
    age: 'Oxida de uma vez várias partes da bactéria: proteínas, gorduras e DNA. É o mesmo ataque que ela sofre dentro de um glóbulo branco.',
    quem: 'O corpo chegou antes da indústria: um tipo de glóbulo branco, o neutrófilo, produz ácido hipocloroso com a enzima mieloperoxidase para matar o que engoliu.',
    riscos: 'A solução dura pouco, porque a luz a estraga. Água sanitária é produto de limpeza, e não remédio: não se passa em ferida.',
    usos: 'É o que desinfeta a água clorada: veja o Contexto Histórico.',
    fontes: [wiki('Hypochlorous acid'), artigo('a enzima do neutrófilo que faz ácido hipocloroso (2005)', '10.1189/jlb.1204697'), artigo('ácido hipocloroso em feridas (2020)', '10.12968/jowc.2020.29.Sup10a.S4')]
  },

  // Bases inorgânicas

  'hidroxido-aluminio': {
    serve: 'É antiácido, quase sempre junto com o hidróxido de magnésio. Também prende o excesso de fosfato em quem tem doença nos rins e entra na fórmula de várias vacinas.',
    age: 'No estômago, neutraliza o ácido. Na vacina, as proteínas grudam nele, e ele atrai células de defesa, que levam o antígeno para o sistema imune aprender.',
    quem: 'O efeito do alumínio nas vacinas foi descoberto em 1926, por Alexander Glenny.',
    riscos: 'Prende o intestino, e é por isso que vem com o magnésio, que solta. Em quem tem doença nos rins, o alumínio dos antiácidos pode se acumular e fazer mal: só com médico.',
    usos: 'Vem da bauxita e é a matéria-prima do alumínio metálico. Também entra em plásticos, porque solta água quando esquenta e atrapalha o fogo.',
    lei: 'No Brasil, o antiácido com hidróxido de alumínio é vendido sem receita.',
    fontes: [wiki('Aluminium hydroxide'), F.mip, artigo('os primeiros usos do alumínio em vacinas (2006)', '10.1016/j.vaccine.2005.01.107'), artigo('antiácidos e os rins (revisão)', '10.2165/00002018-199207040-00004')]
  },
  'hidroxido-magnesio': {
    serve: 'É o leite de magnésia: alivia a azia e solta o intestino preso.',
    age: 'No estômago, a base neutraliza o ácido clorídrico. No intestino, o magnésio puxa água para dentro por osmose, e as fezes amolecem.',
    quem: 'Em 1829, o médico James Murray usou uma magnésia líquida para tratar a dor de estômago do governador da Irlanda. Em 1872, Charles Henry Phillips criou o nome leite de magnésia para a sua suspensão.',
    riscos: 'Em excesso, dá diarreia, tira potássio do corpo e causa cãibras. Quem tem doença nos rins pode acumular magnésio no sangue.',
    usos: 'Neutraliza esgoto ácido de indústria e segura o fogo em fios e telhas: aquecido, solta água e esfria a chama. Na natureza, é o mineral brucita.',
    fontes: [wiki('Magnesium hydroxide'), artigo('magnésio contra o intestino preso (2021)', '10.3390/nu13020421')]
  },

  // Bases nitrogenadas

  adenina: {
    serve: 'É uma das quatro letras do DNA e do RNA. Também faz parte do ATP, a molécula que leva energia pela célula.',
    age: 'No DNA ela se prende à timina por duas ligações de hidrogênio, e no RNA, à uracila. Remédios a imitam para enganar vírus: o remdesivir, usado contra coronavírus, é parente da adenosina, a unidade que leva a adenina, e trava a enzima que copia o vírus.',
    quem: 'Albrecht Kossel lhe deu o nome em 1885. Vem do grego "aden", glândula, porque a amostra saiu do pâncreas.',
    usos: 'Livros antigos a chamam de vitamina B4, mas ela não é vitamina: o nosso corpo a fabrica.',
    fontes: [wiki('Adenine'), wiki('Nucleoside analogue'), artigo('como o remdesivir trava a cópia do coronavírus (2020)', '10.1126/science.abc1560')]
  },
  citosina: {
    serve: 'É uma das quatro letras do DNA e do RNA, e forma par com a guanina.',
    age: 'O remédio citarabina, usado contra a leucemia, imita a citidina, a unidade que leva a citosina. Ele entra no DNA da célula que está se copiando e o danifica.',
    quem: 'Albrecht Kossel e Albert Neumann a encontraram em 1894 no timo de bezerros. A citarabina nasceu de substâncias achadas em uma esponja do mar do Caribe, foi sintetizada em 1959 e liberada nos Estados Unidos em 1969.',
    riscos: 'A citarabina também atinge células sadias que se dividem depressa: derruba a medula óssea, onde o sangue é feito, e dá vômito e diarreia.',
    usos: 'A célula põe um grupo metila em algumas citosinas. Essas marcas ajudam a ligar e desligar genes sem mudar as letras do DNA.',
    fontes: [wiki('Cytosine'), wiki('Cytarabine'), artigo('remédios do mar contra o câncer (2020)', '10.3390/md18120619')]
  },
  guanina: {
    serve: 'É uma das quatro letras do DNA e do RNA, e no DNA forma par com a citosina.',
    age: 'O aciclovir, remédio contra herpes e catapora, imita a guanosina, a unidade que leva a guanina. Quem ativa o remédio é uma enzima do próprio vírus: ele trava a cópia do vírus e quase não mexe com a célula sadia.',
    quem: 'Julius Bodo Unger a isolou em 1844 do guano, o excremento de aves marinhas usado como adubo. O aciclovir é dos anos 1970, de Howard Schaeffer. Gertrude Elion, que trabalhou nele, ganhou o Nobel de Medicina de 1988.',
    riscos: 'O aciclovir pode dar enjoo e diarreia e, na veia, prejudicar os rins. Em quem tem as defesas baixas, o vírus pode ficar resistente.',
    usos: 'Cristais de guanina dão o brilho perolado de xampus, sombras e esmaltes.',
    fontes: [wiki('Guanine'), wiki('Aciclovir'), artigo('como o aciclovir age, por Gertrude Elion (1982)', '10.1016/0002-9343(82)90055-9')]
  },
  timina: {
    serve: 'É uma das quatro letras do DNA, e forma par com a adenina. No RNA, quem fica no lugar dela é a uracila.',
    age: 'O AZT (zidovudina), o primeiro remédio contra o HIV, imita a timidina, a unidade que leva a timina. A enzima do vírus o usa por engano ao copiar o material genético, e a cópia para no meio.',
    quem: 'Albrecht Kossel e Albert Neumann a isolaram em 1893 do timo de bezerros, e daí vem o nome. Jerome Horwitz fez o AZT em 1964, e os Estados Unidos o aprovaram contra a aids em 20 de março de 1987.',
    riscos: 'A luz ultravioleta do sol pode grudar duas timinas vizinhas, o que entorta o DNA e atrapalha a célula. O AZT pode causar anemia e fraqueza nos músculos.',
    usos: 'Em 1994, um estudo mostrou que o AZT cortava em dois terços a passagem do HIV da mãe para o bebê, e até 1999 ele foi o principal jeito de evitar isso.',
    fontes: [wiki('Thymine'), wiki('Zidovudine'), artigo('AZT para a mãe e o bebê (1994)', '10.1056/NEJM199411033311801'), artigo('os primeiros remédios contra o HIV (2010)', '10.1126/scitranslmed.3000749')]
  },
  uracila: {
    serve: 'É uma das quatro letras do RNA, a molécula que leva as instruções do DNA para a célula fabricar proteínas. No DNA, quem ocupa o lugar dela é a timina.',
    age: 'O remédio fluoruracila, usado contra o câncer, é uma uracila com um átomo de flúor. Dentro da célula, ele trava a enzima que fabrica a timina, e sem timina o tumor não copia o DNA. Ele também entra no RNA e o estraga.',
    quem: 'O químico alemão Robert Behrend criou o nome em 1885, ao tentar fazer derivados do ácido úrico. Alberto Ascoli a encontrou em 1900, em leveduras.',
    usos: 'Derivados da uracila também são herbicidas, usados em lavouras como algodão, beterraba e soja.',
    fontes: [wiki('Uracil'), artigo('como a fluoruracila age (1988)', '10.1200/JCO.1988.6.10.1653')]
  },

  // Biomoléculas

  'acido-glutamico': {
    serve: 'É uma das peças mais comuns das proteínas e o principal mensageiro que acorda os neurônios.',
    age: 'O neurônio solta glutamato, o vizinho recebe e fica mais ativo. A memória e o aprendizado dependem disso. Uma enzima tira dele um pedaço e faz o GABA, que acalma o cérebro.',
    quem: 'O químico alemão Karl Heinrich Ritthausen o separou do glúten do trigo em 1866. Daí vem o nome.',
    riscos: 'Depois de um AVC, o glutamato sobra em volta dos neurônios e pode matá-los por excesso de estímulo.',
    usos: 'Dá o gosto umami da comida: veja o Contexto Alimentar.',
    fontes: [wiki('Glutamic acid'), wiki('Glutamate (neurotransmitter)'), artigo('o glutamato no AVC (1999)', '10.1016/s0033-0620(99)70002-2')]
  },
  adrenalina: {
    serve: 'É o hormônio do susto: prepara o corpo para lutar ou fugir. Como remédio, salva vidas na reação alérgica grave (anafilaxia) e na parada cardíaca.',
    age: 'Liga-se aos receptores alfa e beta. O coração bate mais forte, os brônquios se abrem, as pupilas dilatam, o sangue vai para os músculos e o fígado solta glicose.',
    quem: 'George Oliver e Edward Schäfer mostraram o efeito do extrato da glândula adrenal em 1895. O japonês Jokichi Takamine a purificou em 1900, e foi o primeiro hormônio isolado no século XX. Friedrich Stolz a fabricou em laboratório em 1904.',
    riscos: 'Dá tremor, ansiedade e coração acelerado; em excesso, arritmia e pressão muito alta.',
    usos: 'Junto com a anestesia do dentista, fecha os vasos: sangra menos e a anestesia dura mais.',
    lei: 'A injeção é de uso profissional ou com prescrição.',
    fontes: [wiki('Adrenaline'), artigo('Takamine e a adrenalina (2003)', '10.1177/096777200301100211'), wiki('Epinephrine (medication)')]
  },
  alanina: {
    serve: 'É um dos aminoácidos que montam as proteínas. O corpo a fabrica, então não é preciso buscá-la na comida.',
    age: 'Leva o nitrogênio dos músculos até o fígado. Lá, a parte do carbono vira glicose, e o músculo ganha energia de volta: é o ciclo da alanina.',
    quem: 'O alemão Adolph Strecker a fez no laboratório em 1850. Hoje se sabe que ela é um dos aminoácidos mais comuns das proteínas.',
    riscos: 'Um exame de sangue comum, o ALT ou TGP, mede a enzima que mexe com a alanina. Se ela sobe, pode ser sinal de que o fígado está machucado.',
    usos: 'É ótima para ver a quiralidade: a L-alanina e a D-alanina têm os mesmos átomos, mas uma é o espelho da outra, e o corpo só usa a L nas proteínas.',
    fontes: [wiki('Alanine'), artigo('a alanina entre o músculo e o fígado (2019)', '10.1172/JCI131931')]
  },
  cafeina: {
    serve: 'Tira o sono e aumenta a atenção. Na medicina, ajuda bebês prematuros a respirar e entra em comprimidos para dor de cabeça.',
    age: 'Ocupa os receptores da adenosina, a molécula que se acumula ao longo do dia e dá sono. Com o lugar tomado, o cérebro não recebe o recado de cansaço.',
    quem: 'Friedlieb Ferdinand Runge a isolou do café em 1819. Emil Fischer a sintetizou em 1895 e recebeu o Nobel de Química em 1902.',
    riscos: 'Em excesso dá ansiedade, insônia e coração acelerado. Quem toma todo dia e para de repente costuma ter dor de cabeça. Misturar energético com álcool está ligado a beber mais e a correr mais riscos; se a mistura esconde a embriaguez, os estudos discordam.',
    usos: 'Para o cafeeiro é inseticida natural, e atrapalha a germinação das sementes vizinhas.',
    lei: 'Em remédio sem receita, no Brasil, aparece só junto com analgésicos.',
    fontes: [wiki('Caffeine'), F.mip, artigo('energético com álcool: os riscos (revisão, 2014)', '10.1111/nure.12127'), artigo('energético com álcool esconde a embriaguez? (análise de estudos, 2014)', '10.1016/j.neubiorev.2014.07.008')]
  },
  capsaicina: {
    serve: 'É o que arde na pimenta. Em creme ou adesivo, alivia alguns tipos de dor de nervo, como a que pode ficar depois do herpes-zóster.',
    age: 'Ela liga o TRPV1, o sensor da pele e da boca que avisa quando algo queima. O cérebro recebe o aviso de calor sem haver calor. A descoberta desse sensor rendeu a David Julius o Nobel de Medicina de 2021.',
    quem: 'Christian Bucholz a extraiu em 1816, ainda impura. John Clough Thresh a obteve quase pura em 1876 e lhe deu o nome.',
    riscos: 'Irrita os olhos, a pele e a respiração. Água quase não resolve, porque a capsaicina não se dissolve bem nela. O leite ajuda, por causa da caseína.',
    usos: 'Está no spray de pimenta. As aves não sentem o ardor, porque o sensor delas não reage a ela.',
    fontes: [wiki('Capsaicin'), F.nobelMedicina2021]
  },
  cisteina: {
    serve: 'É um aminoácido com enxofre. O corpo o usa para montar proteínas e a glutationa, uma das defesas da célula. A acetilcisteína, uma cisteína com um grupo a mais, é o antídoto da intoxicação por paracetamol.',
    age: 'Duas cisteínas se ligam pelos átomos de enxofre e formam uma ponte, a ligação dissulfeto, que segura a proteína no formato certo. É o que dá firmeza à queratina do cabelo.',
    quem: 'O químico alemão Eugen Baumann a obteve em 1884, a partir da cistina, que é feita de duas cisteínas. O nome vem do grego para bexiga, porque a cistina foi achada, em 1810, em uma pedra da bexiga.',
    usos: 'Entra na massa de pão como aditivo, o E920, e ajuda a dar cheiro de carne a alimentos. A maior parte vem de penas de aves e pelos de porco; uma parte já é feita por bactérias.',
    fontes: [wiki('Cysteine'), artigo('usos da acetilcisteína (2021)', '10.2174/1570159X19666201230144109'), fonte('Chemtymology: a origem dos nomes cisteína e cistina', 'https://chemtymology.co.uk/2020/11/27/cysteine-and-cystine/')]
  },
  colesterol: {
    serve: 'Dá firmeza às membranas das células e é matéria-prima da vitamina D, da bile e de hormônios como o cortisol, a testosterona e o estradiol. O corpo fabrica a maior parte do que usa.',
    age: 'Viaja no sangue dentro de partículas. A LDL o leva do fígado às células e, em excesso, deixa gordura na parede das artérias. A HDL traz parte de volta.',
    quem: 'François Poulletier de la Salle o achou em pedras da vesícula em 1769, e Michel Eugène Chevreul lhe deu nome em 1815. O estudo dele rendeu o Nobel a Konrad Bloch e Feodor Lynen (1964) e a Michael Brown e Joseph Goldstein (1985).',
    riscos: 'LDL alta por muito tempo aumenta o risco de infarto e AVC. Alimentação, exercício e, quando o médico indica, as estatinas baixam esse número.',
    usos: 'Derivados dele foram os primeiros cristais líquidos conhecidos, em 1888.',
    fontes: [wiki('Cholesterol'), wiki('Liquid crystal'), artigo('a LDL causa aterosclerose (2017)', '10.1093/eurheartj/ehx144')]
  },
  desoxirribose: {
    serve: 'É o açúcar do DNA: com o fosfato, forma os dois corrimões da escada em que a informação da vida está escrita.',
    age: 'O nome diz tudo: é a ribose sem um oxigênio. Sem ele, o DNA fica muito mais estável que o RNA e aguenta guardar a informação por anos, e até por milhares de anos em fósseis.',
    quem: 'Phoebus Levene a identificou em 1929, nos Estados Unidos.',
    usos: 'Remédios contra vírus imitam a desoxirribose com um defeito: falta o ponto de encaixe do próximo pedaço. O vírus usa a peça errada, e a cópia do DNA para.',
    fontes: [wiki('Deoxyribose'), wiki('Nucleoside analogue'), artigo('remédios contra o HIV que imitam peças do DNA (2016)', '10.2174/1389200217666151210141903'), wiki('RNA'), wiki('Ancient DNA')]
  },
  dopamina: {
    serve: 'É mensageira do cérebro: participa do movimento, da atenção, da motivação e do aprendizado. Na UTI, aplicada na veia, ajuda a tratar pressão muito baixa.',
    age: 'Uma célula nervosa a solta e a vizinha a recebe em receptores próprios. Mais do que "prazer", ela sinaliza o que vale a pena buscar.',
    quem: 'George Barger e James Ewens a sintetizaram em 1910. Arvid Carlsson e Nils-Åke Hillarp mostraram em 1958 que era mensageira do cérebro, e Carlsson dividiu o Nobel de 2000.',
    riscos: 'No Parkinson morrem as células que a produzem, e o movimento fica lento e trêmulo. Ela não passa do sangue para o cérebro; quem passa é a L-DOPA, que lá dentro vira dopamina. Drogas como a cocaína a acumulam entre as células e causam dependência.',
    usos: 'Oxidada, vira polidopamina, uma cola parecida com a dos mexilhões, que reveste quase qualquer superfície. A casca da banana escurece por reação parecida.',
    lei: 'A injeção é de uso hospitalar.',
    fontes: [wiki('Dopamine'), artigo('a L-DOPA no Parkinson (2015)', '10.1002/mds.26120')]
  },
  estradiol: {
    serve: 'É o principal hormônio feminino: comanda o ciclo menstrual, a ovulação e as mudanças da puberdade, e protege os ossos. Homens também o produzem, em menor quantidade. Como remédio, é usado na menopausa.',
    age: 'Entra na célula, liga-se ao receptor de estrogênio e liga genes no útero, nas mamas, nos ossos e no cérebro.',
    quem: 'Edward Doisy isolou o estradiol em 1935, a partir de cerca de 4 toneladas de ovários de porca. Antes, em 1929, a estrona, parente dele, já tinha sido isolada.',
    riscos: 'Como remédio, aumenta o risco de trombose e, conforme o caso, de câncer de mama e do endométrio. Por isso precisa de acompanhamento.',
    usos: 'O corpo o fabrica a partir da testosterona: a diferença entre as duas moléculas é pequena, e o efeito é enorme.',
    lei: 'No Brasil, os remédios com estradiol são vendidos com receita médica.',
    fontes: [wiki('Estradiol'), artigo('hormônios na menopausa, posição da sociedade norte-americana (2022)', '10.1097/GME.0000000000002028')]
  },
  fenilalanina: {
    serve: 'É um aminoácido essencial: o corpo não o fabrica e precisa dele para montar proteínas. Uma enzima o transforma em tirosina, de onde saem a dopamina e a adrenalina.',
    age: 'Quem nasce com fenilcetonúria não tem essa enzima funcionando. A fenilalanina se acumula no sangue e prejudica o cérebro que está se formando.',
    quem: 'O médico norueguês Ivar Asbjørn Følling descobriu a fenilcetonúria em 1934. A dieta que a controla foi descrita em 1954, e no começo dos anos 1960 Robert Guthrie criou o teste com o sangue do recém-nascido. No Brasil, é o teste do pezinho.',
    riscos: 'Sem tratamento, a fenilcetonúria causa deficiência intelectual e convulsões. Com dieta pobre em fenilalanina desde os primeiros dias, e para a vida toda, a criança se desenvolve bem. No mundo, a doença atinge cerca de 1 em cada 24 mil bebês, e o número muda muito de um país para outro: 1 em 4.500 na Itália e 1 em 125 mil no Japão.',
    usos: 'Faz parte do adoçante aspartame, e por isso quem tem fenilcetonúria não pode usá-lo.',
    fontes: [wiki('Phenylketonuria'), artigo('a fenilcetonúria no mundo (2020)', '10.1016/j.ajhg.2020.06.006'), F.triagemNeonatal]
  },
  frutose: {
    serve: 'É o açúcar das frutas e do mel e serve de energia. Está também no açúcar de mesa, ligada à glicose.',
    age: 'O fígado faz quase todo o trabalho: transforma a frutose em glicose ou a guarda como glicogênio. Quando essa reserva está cheia, a sobra segue para a fabricação de gordura.',
    quem: 'O químico francês Augustin-Pierre Dubrunfaut a descobriu em 1847, e o inglês William Allen Miller lhe deu o nome em 1857.',
    riscos: 'Açúcar acrescentado em excesso está ligado a obesidade e a gordura alta no sangue, como apontou a agência europeia EFSA em 2022, e metade do açúcar de mesa é frutose. Há também quem absorva mal a frutose: ela fermenta no intestino e dá gases e diarreia.',
    usos: 'É o mais doce dos açúcares naturais e adoça refrigerantes na forma de xarope de milho. Quente, parece menos doce.',
    fontes: [wiki('Fructose'), artigo('açúcares na comida, parecer da agência europeia EFSA (2022)', '10.2903/j.efsa.2022.7074')]
  },
  glicina: {
    serve: 'É o menor dos aminoácidos e forma cerca de um terço do colágeno, a proteína da pele, dos ossos e dos tendões. No sistema nervoso, funciona como freio.',
    age: 'Na medula espinhal e na base do cérebro, ela avisa o neurônio vizinho para não disparar: é um neurotransmissor inibitório.',
    quem: 'Henri Braconnot a obteve em 1820, tratando gelatina com ácido sulfúrico, e a chamou de "açúcar de gelatina". O nome de hoje foi sugerido por Berzelius, do grego para doce.',
    usos: 'Realça o sabor dos alimentos, como aditivo E640, e entra na fabricação do herbicida glifosato.',
    fontes: [wiki('Glycine'), artigo('o papel da glicina no corpo (2013)', '10.1007/s00726-013-1493-1')]
  },
  glicose: {
    serve: 'É o combustível principal das células, e o cérebro depende dela. No hospital, o soro glicosado repõe água e energia pela veia, e o soro de reidratação, com glicose e sais, salva quem perde água com diarreia.',
    age: 'No intestino, a glicose entra na célula junto com o sódio, e a água vai atrás: por isso o soro leva açúcar e sal. No sangue, a insulina ajuda a guardar a sobra como glicogênio, e o glucagon solta essa reserva quando falta.',
    quem: 'Andreas Marggraf a isolou de uvas-passas em 1747. Jean-Baptiste Dumas criou o nome em 1838, do grego para o mosto do vinho. Emil Fischer descobriu como os átomos se arrumam nela e ganhou o Nobel de Química de 1902.',
    riscos: 'No diabetes falta insulina, ou o corpo não a aproveita, e a glicose sobra no sangue. Com o tempo, isso prejudica o coração, as artérias, os olhos, os rins e os nervos. Glicose de menos também é perigoso, porque o cérebro fica sem combustível.',
    usos: 'O amido do pão e a celulose do papel são feitos da mesma glicose, ligada de jeitos diferentes. Com leveduras, ela fermenta e vira o álcool do vinho, da cerveja e do combustível.',
    lei: 'O soro glicosado está na lista de medicamentos essenciais da OMS, e os remédios para diabetes são gratuitos no programa Farmácia Popular.',
    fontes: [wiki('Glucose'), wiki('Oral rehydration therapy'), F.diabetes, F.farmaciaPopular]
  },
  'glicose-aberta': {
    serve: 'É a glicose com a corrente esticada. No corpo ela quase não aparece assim: mais de 99% das moléculas estão fechadas em anel.',
    age: 'A ponta aberta tem um grupo aldeído, que reage. Ela gruda devagar na hemoglobina, e quanto mais açúcar no sangue, mais gruda. É isso que mede o exame da hemoglobina glicada, usado no diabetes.',
    quem: 'Emil Fischer descobriu como os átomos se arrumam na glicose e ganhou o Nobel de Química de 1902.',
    riscos: 'O mesmo grude, em outras proteínas, ajuda a explicar por que o açúcar alto por muitos anos machuca os olhos, os rins e os nervos.',
    usos: 'Compare com a glicose em anel, que também está na lista: são a mesma fórmula, C₆H₁₂O₆, e uma vira a outra na água.',
    fontes: [wiki('Glucose'), F.diabetes]
  },
  lactose: {
    serve: 'É o açúcar do leite e dá energia ao bebê: vai de 2% a 8% do leite dos mamíferos, e perto de 5% no da vaca. Na farmácia, é um dos pós que dão corpo a comprimidos e cápsulas.',
    age: 'No intestino, a enzima lactase corta a lactose em glicose e galactose, que o corpo absorve. Depois do desmame, a produção de lactase costuma cair.',
    quem: 'O médico italiano Fabrizio Bartoletti publicou o primeiro isolamento em 1633, e Carl Wilhelm Scheele mostrou em 1780 que era um açúcar. O nome vem do latim "lac", leite.',
    riscos: 'Quem tem pouca lactase não digere a lactose: as bactérias do intestino a fermentam, e vêm gases, inchaço e diarreia. Mais de 70% dos europeus do oeste a digerem na vida adulta; em partes da África e da Ásia, menos de 30%.',
    usos: 'A levedura comum não a fermenta. Os cervejeiros aproveitam isso na "milk stout", uma cerveja escura que fica adocicada.',
    lei: 'No Brasil, o rótulo tem de avisar em destaque: "contém lactose". Intolerância à lactose não é alergia ao leite: a alergia envolve o sistema de defesa do corpo e tem um aviso próprio no rótulo.',
    fontes: [wiki('Lactose'), F.lactose]
  },
  nicotina: {
    serve: 'Em adesivos, gomas e pastilhas, ajuda quem quer parar de fumar: aumenta a chance de conseguir em cerca de 50% a 60%.',
    age: 'Imita a acetilcolina e liga receptores que soltam dopamina no cérebro. O efeito chega em segundos quando fumada e passa logo, e é isso que prende.',
    quem: 'Posselt e Reimann a isolaram do tabaco em 1828. O nome lembra Jean Nicot, embaixador francês em Portugal, que mandou tabaco para Paris em 1560.',
    riscos: 'Causa dependência forte. O que mais mata no cigarro é a fumaça, com alcatrão e monóxido de carbono, mas a nicotina sozinha também acelera o coração e, em excesso, intoxica.',
    usos: 'Serviu de inseticida: veja o Contexto Agrícola.',
    lei: 'O adesivo e a goma são vendidos sem receita. A venda, a importação e a propaganda de cigarro eletrônico são proibidas no Brasil (RDC 855, de 2024).',
    fontes: [wiki('Nicotine'), F.mip]
  },
  sacarose: {
    serve: 'É o açúcar de mesa. Dá energia rápida e serve para subir depressa a glicose de quem está com hipoglicemia, a falta de açúcar no sangue.',
    age: 'No intestino, enzimas cortam a sacarose em duas partes, glicose e frutose, que passam logo para o sangue.',
    quem: 'William Miller criou o nome inglês "sucrose" em 1857, e Marcellin Berthelot, o francês "saccharose", em 1860. Fazer a molécula no laboratório demorou: Raymond Lemieux e George Huber conseguiram em 1953.',
    riscos: 'Em excesso, está ligada a obesidade e diabetes tipo 2. Na boca, a bactéria Streptococcus mutans a transforma em ácido, que ataca o dente, e em uma cola que prende a placa. É o único açúcar da comida que vira essa cola.',
    usos: 'Em grande quantidade, ajuda a conservar a comida, e é a base de balas e doces.',
    fontes: [wiki('Sucrose'), artigo('açúcares na comida, parecer da agência europeia EFSA (2022)', '10.2903/j.efsa.2022.7074'), artigo('como o açúcar vira a cola da placa do dente (2022)', '10.1016/j.jdsr.2022.10.003'), wiki('Hypoglycemia')]
  },
  serotonina: {
    serve: 'Regula humor, sono, apetite e dor. Cerca de 90% dela é feita no intestino, onde controla os movimentos da digestão.',
    age: 'Passa recados entre neurônios e também ajuda as plaquetas a fechar feridas. Muitos antidepressivos, como a fluoxetina, fazem com que ela fique mais tempo entre as células.',
    quem: 'O italiano Vittorio Erspamer estudou em 1935 uma substância do intestino, que chamou de enteramina. Em 1948 Maurice Rapport, Arda Green e Irvine Page acharam no sangue a serotonina. Em 1952 se viu que eram a mesma.',
    riscos: 'Em excesso, em geral pela mistura de remédios, causa a síndrome serotoninérgica, com agitação, febre e tremor, que pode matar. Por isso não se misturam antidepressivos por conta própria.',
    usos: 'Está no veneno de vespas e nos pelos da urtiga: é parte do motivo de arder.',
    fontes: [wiki('Serotonin'), artigo('a serotonina no corpo inteiro (2009)', '10.1146/annurev.med.60.042307.110802')]
  },
  testosterona: {
    serve: 'Hormônio que engrossa a voz e faz crescer pelos, músculos e ossos. Mulheres também a produzem, em quantidade bem menor. Como remédio, repõe a falta do hormônio (hipogonadismo).',
    age: 'Entra na célula, liga-se a um receptor e liga genes que mandam fabricar proteína, principalmente no músculo e no osso.',
    quem: 'Em 1849 Arnold Berthold mostrou, com galos, que os testículos soltam algo no sangue. O grupo de Ernst Laqueur a isolou em 1935, e no mesmo ano Adolf Butenandt e Leopold Ruzicka a fabricaram a partir do colesterol. Os dois ganharam o Nobel de Química de 1939.',
    riscos: 'Usada para ganhar músculo, pode causar infarto, dano ao fígado, acne, infertilidade e mudança de humor. O corpo para de produzir a própria.',
    usos: 'É proibida no esporte pela Agência Mundial Antidoping (WADA).',
    lei: 'Está na lista C5 da Portaria 344, a dos anabolizantes: só com receita retida.',
    fontes: [wiki('Testosterone'), F.controlados, wiki('Anabolic steroid')]
  },
  triptofano: {
    serve: 'É um aminoácido essencial, que o corpo não fabrica. Além de montar proteínas, dá origem à serotonina, à melatonina, o hormônio do sono, e à niacina, a vitamina B3.',
    age: 'Enzimas trocam pedaços da molécula em etapas: primeiro ela vira serotonina e, à noite, a serotonina vira melatonina.',
    quem: 'Frederick Hopkins o isolou em 1901 da caseína, a proteína do leite. O nome vem da tripsina, a enzima que ele usou.',
    riscos: 'Suplemento também pode fazer mal. Em 1989, lotes de um fabricante japonês foram ligados a uma doença que atingiu mais de 1.500 pessoas nos Estados Unidos e matou pelo menos 37.',
    usos: 'Está no chocolate, na aveia, no leite, nos ovos, no peixe e na soja. Que o peru da ceia dá sono por causa dele é mito: o peru tem tanto quanto as outras carnes, e o sono combina mais com a refeição farta.',
    fontes: [wiki('Tryptophan'), artigo('a doença ligada ao triptofano em 1989 (1991)', '10.1177/106002809102501116')]
  },
  'vitamina-a': {
    serve: 'Faz a visão funcionar, sobretudo no escuro, e ajuda no crescimento e nas defesas do corpo.',
    age: 'No olho, uma forma dela se prende a uma proteína e monta a rodopsina, o pigmento da retina que percebe a luz. George Wald explicou isso e dividiu o Nobel de Medicina de 1967.',
    quem: 'Elmer McCollum e Marguerite Davis a identificaram em 1913, na mesma época em que Lafayette Mendel e Thomas Osborne chegavam ao mesmo resultado. Paul Karrer descreveu a estrutura em 1931.',
    riscos: 'A falta atinge cerca de 190 milhões de crianças pequenas no mundo e cega de 250 mil a 500 mil por ano. O excesso também faz mal: intoxica e, na gravidez, pode causar malformação no bebê. A isotretinoína, uma prima dela usada na acne grave, tem o mesmo risco.',
    usos: 'O arroz dourado é um arroz transgênico que fabrica betacaroteno, a matéria-prima da vitamina A. As Filipinas aprovaram o plantio em 2021, mas a Justiça de lá mandou parar em 2023 e, de novo, em 2024.',
    lei: 'No Brasil, um programa do Ministério da Saúde dá vitamina A a crianças de 6 meses a 5 anos desde 2005, sobretudo no Norte e no Nordeste. Uma revisão de 2022, com 1,2 milhão de crianças de vários países, viu 12% menos mortes com a suplementação.',
    fontes: [wiki('Vitamin A'), F.vitaminaA, wiki('Golden rice'), artigo('vitamina A para crianças de 6 meses a 5 anos (2022)', '10.1002/14651858.CD008524.pub4')]
  },
  'vitamina-c': {
    serve: 'Ajuda a montar o colágeno da pele, das gengivas e dos vasos, a absorver ferro e a defender o corpo. Quem fica meses sem ela tem escorbuto: cansaço, gengiva que sangra e feridas que não fecham.',
    age: 'Entrega elétrons às enzimas que amarram as fibras do colágeno e neutraliza radicais livres. Quase todo animal fabrica a sua; nós não, porque o gene da enzima GULO se estragou na evolução.',
    quem: 'Em 1747 o médico James Lind comparou tratamentos em marinheiros doentes e viu que laranja e limão curavam o escorbuto. Albert Szent-Györgyi isolou a substância entre 1928 e 1932 e ganhou o Nobel de Medicina de 1937; Norman Haworth, que descobriu a estrutura, dividiu o de Química no mesmo ano.',
    riscos: 'Não evita resfriado na maioria das pessoas. Tomada todo dia, encurta um pouco a doença; começar só depois dos sintomas não mostrou efeito certo. Em excesso dá dor de barriga e aumenta o risco de pedra nos rins em quem tem tendência.',
    usos: 'É o antioxidante E300 dos alimentos: veja o Contexto Alimentar.',
    fontes: [wiki('Vitamin C'), artigo('vitamina C e resfriado, revisão Cochrane (2013)', '10.1002/14651858.CD000980.pub4')]
  },

  // Complexos de coordenação

  cisplatina: {
    serve: 'É quimioterapia contra vários tumores, como os de testículo, ovário, bexiga, colo do útero e pulmão.',
    age: 'Ela se prende ao DNA, de preferência na guanina, e amarra um pedaço da fita no outro. A célula não consegue copiar o DNA e morre.',
    quem: 'Michele Peyrone a descreveu em 1845, e Alfred Werner deduziu a estrutura em 1893. O efeito nas células só apareceu em 1965, quando Barnett Rosenberg estudava bactérias perto de eletrodos de platina.',
    riscos: 'Pode prejudicar os rins e a audição, derrubar as células do sangue e dar enjoo e vômito fortes.',
    usos: 'O isômero trans tem os mesmos átomos, mas com os dois cloros em lados opostos, e não serve contra o câncer. É um ótimo exemplo de como a geometria muda o que a molécula faz.',
    lei: 'A agência americana FDA a aprovou em 19 de dezembro de 1978, para câncer de testículo e de ovário.',
    fontes: [wiki('Cisplatin'), artigo('como a cisplatina age contra o câncer (2014)', '10.1016/j.ejphar.2014.07.025')]
  },
  ferrocianeto: {
    serve: 'Com ferro, forma o azul da Prússia, que é remédio contra intoxicação por césio radioativo e por tálio.',
    age: 'O pó azul não é absorvido. No intestino, prende o césio em uma rede de átomos, e ele sai nas fezes em vez de voltar ao sangue.',
    quem: 'Foi usado no Brasil em 1987, em Goiânia, quando uma cápsula de césio-137 de um aparelho de radioterapia abandonado foi aberta em um ferro-velho. Das 112 mil pessoas examinadas, 249 estavam contaminadas, e 4 morreram.',
    riscos: 'Prende o intestino e pinta as fezes de azul. O cianeto está tão preso ao ferro que quase não se solta no corpo.',
    usos: 'Tinta, papel de planta de engenharia e fotografia: veja o Contexto Histórico.',
    fontes: [wiki('Prussian blue'), artigo('o azul da Prússia em Goiânia', '10.1080/15563650.2023.2235889')]
  },

  // Hidrocarbonetos

  betacaroteno: {
    serve: 'O corpo o corta ao meio e faz vitamina A, que mantém a visão, a pele e as defesas.',
    age: 'A enzima do intestino só converte o que falta. Por isso, comer muita cenoura não intoxica: no máximo deixa a pele alaranjada por um tempo.',
    riscos: 'Em comida é seguro. Em cápsula com dose alta, dois grandes estudos dos anos 1990 mostraram mais câncer de pulmão em fumantes. É um caso clássico de que suplemento não é igual a alimento.',
    usos: 'Dá cor a manga, abóbora, buriti e manteiga: veja o Contexto Alimentar.',
    fontes: [wiki('Beta-Carotene'), F.vitaminaA, artigo('prevenção do câncer de pulmão (2000)', '10.1097/00001622-200003000-00008')]
  },
  ciclopropano: {
    serve: 'Foi anestésico geral em cirurgias, dos anos 1930 aos anos 1980. Hoje não se usa mais.',
    age: 'Respirado com oxigênio, chega rápido ao cérebro, e a pessoa dorme em pouco tempo. Também acorda rápido, porque sai do corpo pela respiração.',
    quem: 'O químico August Freund o descobriu em 1881. No fim dos anos 1920, a equipe de V. E. Henderson, em Toronto, no Canadá, viu que ele fazia dormir. O médico americano Ralph Waters o levou para a sala de cirurgia, com um aparelho fechado que reaproveitava o gás, porque era caro.',
    riscos: 'Pega fogo e explode com facilidade, o que não combina com sala de cirurgia. Em operações longas, também podia derrubar a pressão de repente.',
    usos: 'Na química, é o exemplo do anel apertado: três carbonos em triângulo, com ângulos de 60 graus, quando o carbono "gostaria" de 109,5. Por isso o anel se abre com facilidade.',
    fontes: [wiki('Cyclopropane'), artigo('o ciclopropano, de Toronto à sala de cirurgia (2010)', '10.7202/1000843ar')]
  },

  // Medicamentos

  aspirina: {
    serve: 'Alivia dor, baixa febre e reduz inflamação. Em algumas pessoas, com acompanhamento médico, ajuda a prevenir infarto e AVC, e é usada na febre reumática e na doença de Kawasaki.',
    age: 'Prende-se de vez à enzima COX, que fabrica as prostaglandinas, mensageiras da dor e da inflamação. Nas plaquetas o bloqueio dura a vida toda delas, e por isso o sangue coagula menos.',
    quem: 'O salgueiro, que tem um parente dela na casca, é usado como remédio há mais de 2 mil anos. Charles Gerhardt obteve o ácido acetilsalicílico em 1853, e em 1897 a equipe da Bayer, com Felix Hoffmann, fez a forma pura. O nome Aspirina é de 1899. Em 1971 John Vane explicou como ela funciona e dividiu o Nobel de 1982.',
    riscos: 'Pode irritar o estômago, causar úlcera e sangramento e piorar a asma. Não se usa quando há suspeita de dengue, pelo risco de sangrar, nem em crianças com virose, pelo risco da síndrome de Reye, que ataca o cérebro e o fígado.',
    lei: 'No Brasil é vendida sem receita, para febre e dor leve a moderada. Sem receita não quer dizer sem risco.',
    fontes: [wiki('Aspirin'), F.mip]
  },
  amoxicilina: {
    serve: 'Antibiótico para infecções por bactérias, como otite, amigdalite, pneumonia e infecção urinária. Também entra no tratamento da bactéria Helicobacter pylori, que causa úlcera.',
    age: 'Impede a bactéria de amarrar os fios da sua parede, o peptidoglicano. Sem parede firme, a bactéria estoura. Nossas células não têm essa parede.',
    quem: 'Foi criada pela empresa britânica Beecham, em pesquisa que começou no fim dos anos 1950, e entrou em uso médico em 1972. É uma penicilina com um pedaço a mais, que alarga o alcance.',
    riscos: 'Pode dar enjoo, diarreia e manchas na pele, e alergia grave em quem é alérgico a penicilina. Não funciona contra vírus: usada à toa em gripe, só ajuda a selecionar bactérias resistentes.',
    usos: 'Também trata animais de criação, como aves, bois e porcos, o que exige cuidado para não espalhar resistência.',
    lei: 'No Brasil todo antibiótico é vendido só com receita, que a farmácia retém (RDC 471, de 2021). Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Amoxicillin'), F.antibioticos]
  },
  benzocaina: {
    serve: 'Anestésico de passar no lugar: alivia dor de garganta, afta, picada de inseto e queimadura de sol.',
    age: 'Fecha os canais de sódio dos nervos da pele e da boca. Sem a entrada de sódio, o nervo não dispara e o aviso de dor não chega ao cérebro.',
    quem: 'Foi sintetizada em 1890 pelo químico alemão Eduard Ritsert e vendida desde 1902 com o nome Anästhesin.',
    riscos: 'Pode causar metemoglobinemia: o ferro do sangue oxida e deixa de carregar oxigênio, e a pele fica azulada. Por isso a agência americana FDA avisa: na boca, não se usa em menores de 2 anos, nem para dente nascendo.',
    usos: 'Anestesia sapos e outros anfíbios em cirurgias e pesquisas.',
    lei: 'No Brasil aparece em pastilhas e soluções para a garganta vendidas sem receita, sempre junto com outro princípio ativo.',
    fontes: [wiki('Benzocaine'), F.mip, fonte('FDA: avisos sobre a benzocaína', 'https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/safety-information-benzocaine-containing-products')]
  },
  diazepam: {
    serve: 'Trata crises de ansiedade, convulsões, espasmos musculares e a abstinência do álcool, e acalma o paciente antes de alguns exames e cirurgias.',
    age: 'Reforça o GABA, o principal freio do cérebro: gruda ao lado dele no receptor GABA-A e faz o canal de cloro se abrir mais vezes. A atividade dos neurônios diminui.',
    quem: 'Foi criado por Leo Sternbach na Hoffmann-La Roche e lançado em 1963 com o nome Valium. Foi o remédio mais vendido dos Estados Unidos de 1969 a 1982.',
    riscos: 'Dá sono, atrapalha a coordenação e a memória e, em uso longo, causa tolerância e dependência: parar de repente é perigoso. Com álcool, os efeitos se somam e podem parar a respiração.',
    usos: 'Também é usado por veterinários, para convulsão e ansiedade de animais.',
    lei: 'Está na lista B1 da Portaria 344, a dos psicotrópicos: só com notificação de receita azul, que a farmácia retém. Desde setembro de 2026 ela também pode ser eletrônica.',
    fontes: [wiki('Diazepam'), F.controlados, F.receitaEletronica]
  },
  diclofenaco: {
    serve: 'Anti-inflamatório para dor de artrite, cólica, pedra nos rins, enxaqueca e lesão muscular.',
    age: 'Bloqueia as enzimas COX e, com isso, a fabricação de prostaglandinas, as mensageiras da dor e da inflamação.',
    quem: 'Foi criado por Alfred Sallmann e Rudolf Pfister, na empresa suíça Ciba-Geigy, e lançado em 1973.',
    riscos: 'Pode causar úlcera e sangramento no estômago e, segundo um estudo de 2013, aumenta em cerca de um terço o risco de problema grave no coração. Também força os rins.',
    usos: 'Dado ao gado na Índia, quase acabou com os abutres que comiam as carcaças: a população caiu 95% até 2003 e 99,9% até 2008. O país restringiu o uso veterinário em 2006, e o caso virou exemplo de como um remédio pode mexer com um ecossistema inteiro.',
    lei: 'No Brasil, só o gel e a solução de passar na pele são vendidos sem receita. Em comprimido, precisa de prescrição.',
    fontes: [wiki('Diclofenac'), F.mip, artigo('a evolução dos remédios com diclofenaco (2015)', '10.1007/s40265-015-0392-z')]
  },
  dipirona: {
    serve: 'Baixa febre alta e alivia dores fortes, como cólica e dor depois de cirurgia. Em 2016, foi o remédio mais vendido em São Paulo.',
    age: 'Age principalmente no cérebro e na medula: diminui as prostaglandinas e mexe também com as vias dos canabinoides e dos opioides do próprio corpo.',
    quem: 'Descende da antipirina, criada por Ludwig Knorr nos anos 1880. A Hoechst sintetizou a dipirona em 1920 e a lançou na Alemanha em 1922, com o nome Novalgin.',
    riscos: 'O risco raro e grave é a agranulocitose, a queda brusca das células de defesa do sangue. Também pode causar alergia e baixar a pressão. Não se usa no fim da gravidez.',
    lei: 'Divide os países: os Estados Unidos a retiraram em 1977 e a Suécia em 1974, por causa da agranulocitose; no Brasil é vendida sem receita. A agência europeia reavaliou o remédio em 2018 e em 2024 e manteve o uso, com limites e avisos sobre esse risco.',
    fontes: [wiki('Metamizole'), fonte('Agência Europeia de Medicamentos: revisão do metamizol (2024)', 'https://www.ema.europa.eu/en/medicines/human/referrals/metamizole-containing-medicinal-products-0'), F.mip]
  },
  fluoxetina: {
    serve: 'Antidepressivo usado em depressão, transtorno obsessivo-compulsivo, síndrome do pânico e bulimia.',
    age: 'Bloqueia o transportador que recolhe a serotonina de volta para o neurônio. Ela fica mais tempo entre as células, e o cérebro leva semanas para se ajustar: por isso o efeito demora.',
    quem: 'Saiu da pesquisa de Bryan Molloy, Ray Fuller e David Wong na Eli Lilly, em 1972. Foi aprovada nos Estados Unidos em dezembro de 1987, com o nome Prozac.',
    riscos: 'Pode dar enjoo, insônia, falta de apetite e queda do desejo sexual. No começo do tratamento, jovens precisam de acompanhamento próximo. Não se para de tomar de repente nem sem falar com o médico.',
    usos: 'Passa pelo esgoto e chega aos rios. Nas quantidades encontradas na água, já se viu que ela muda a época em que insetos aquáticos viram adultos. Por isso remédio vencido se devolve no ponto de coleta da farmácia, e não se joga na pia.',
    lei: 'Está na lista C1 da Portaria 344: só com receita de controle especial, em duas vias no papel ou eletrônica.',
    fontes: [wiki('Fluoxetine'), F.controlados, F.receitaEletronica, F.descarteRemedios]
  },
  ibuprofeno: {
    serve: 'Alivia dor de cabeça, de dente, muscular e cólica menstrual, baixa febre e reduz inflamação.',
    age: 'Bloqueia por algum tempo as enzimas COX, que fabricam as prostaglandinas. Existe em duas formas espelhadas: a S é a que mais funciona, e o corpo transforma boa parte da R em S.',
    quem: 'Foi descoberto por Stewart Adams e John Nicholson na empresa britânica Boots, que pediu a patente em 1961. Adams testou o remédio na própria ressaca. Chegou às farmácias inglesas em 1969.',
    riscos: 'Pode machucar o estômago, sobrecarregar os rins, subir a pressão e piorar a asma. Não é indicado no fim da gravidez nem quando há suspeita de dengue, porque aumenta o risco de sangramento.',
    usos: 'A fabricação é exemplo de química verde: a rota nova tem três etapas, em vez de seis, e deixa menos resíduo.',
    lei: 'No Brasil é vendido sem receita em doses menores. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Ibuprofen'), F.mip, fonte('Agência Gov: orientações do Ministério da Saúde sobre a dengue (2024)', 'https://agenciagov.ebc.com.br/noticias/202404/combate-a-dengue-conheca-orientacoes-do-ministerio-da-saude')]
  },
  lidocaina: {
    serve: 'É a anestesia do dentista. Também adormece a pele para dar pontos e, na veia, trata alguns tipos de arritmia grave do coração.',
    age: 'Fecha os canais de sódio dos nervos: o impulso não passa, e a dor não é sentida enquanto o efeito dura. No coração, acalma as células que disparam fora de hora.',
    quem: 'Foi sintetizada pelo sueco Nils Löfgren em 1943. O colega Bengt Lundqvist fez os primeiros testes de injeção nele mesmo. A Astra a vendeu a partir de 1948 com o nome Xylocaine.',
    riscos: 'Em excesso, ou se cai na veia por engano, pode causar convulsão e problemas no coração. Por isso é aplicada por profissional.',
    usos: 'Traficantes a misturam à cocaína para imitar a dormência, o que aumenta o risco de intoxicação.',
    lei: 'Em gel, creme e solução associada a outros princípios ativos, há versões vendidas sem receita; a injeção é de uso profissional. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Lidocaine'), F.mip]
  },
  metformina: {
    serve: 'É o remédio mais usado para começar a tratar o diabetes tipo 2. Também ajuda em alguns casos de síndrome dos ovários policísticos.',
    age: 'Faz o fígado fabricar menos glicose e deixa as células mais sensíveis à insulina. Não força o pâncreas, e por isso quase não causa queda brusca de açúcar no sangue.',
    quem: 'A ideia veio da planta Galega officinalis, usada na medicina popular europeia. Emil Werner e James Bell descreveram a molécula em 1922, e o médico francês Jean Sterne a lançou para o diabetes em 1957.',
    riscos: 'O mais comum é diarreia e enjoo no começo. No uso longo, pode baixar a vitamina B12. A acidose láctica, rara e grave, ameaça principalmente quem tem doença nos rins.',
    usos: 'O corpo não a desmonta: sai inteira na urina e aparece com frequência na água dos rios.',
    lei: 'Precisa de receita. No Brasil é distribuída de graça pelo programa Farmácia Popular.',
    fontes: [wiki('Metformin'), artigo('a história da metformina (2017)', '10.1007/s00125-017-4318-z'), F.farmaciaPopular]
  },
  morfina: {
    serve: 'Alivia dor muito forte: de câncer, de infarto, de queimadura, de cirurgia. Também diminui a falta de ar no fim da vida, nos cuidados paliativos.',
    age: 'Encaixa nos receptores opioides do cérebro e da medula, os mesmos das endorfinas que o corpo fabrica, e corta a passagem do sinal de dor.',
    quem: 'O farmacêutico alemão Friedrich Sertürner a isolou do ópio, o látex da papoula, em 1804. É considerada o primeiro princípio ativo tirado de uma planta. A Merck começou a vendê-la em 1827.',
    riscos: 'Prende o intestino, dá sono e, em excesso, para a respiração: o antídoto é a naloxona. Usada sem controle causa dependência. Em dor de câncer, com acompanhamento, o medo da dependência não deve impedir o alívio.',
    lei: 'Está na lista A1 da Portaria 344, a dos entorpecentes: só com notificação de receita amarela, de papel ou eletrônica. A papoula do ópio é proibida no Brasil. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Morphine'), F.controlados, F.receitaEletronica]
  },
  omeprazol: {
    serve: 'Trata refluxo e úlcera e ajuda a evitar sangramento no estômago de quem corre mais risco. Com antibióticos, ajuda a eliminar a bactéria Helicobacter pylori.',
    age: 'Desliga a bomba de prótons, a enzima que joga H⁺ no estômago na última etapa da fabricação do ácido. O bloqueio dura até a célula fazer bombas novas.',
    quem: 'Foi criado em 1979 pela empresa sueca Hässle, do grupo Astra, e aprovado em 1988. A forma só com o isômero S, o esomeprazol, veio depois.',
    riscos: 'Usado por anos sem necessidade, está ligado a fraturas, falta de magnésio e infecção intestinal, e pode esconder os sinais de um câncer de estômago.',
    lei: 'Desde novembro de 2025, há versões vendidas sem receita no Brasil, para azia frequente. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Omeprazole'), fonte('Anvisa: omeprazol sem receita (IN 404/2025)', 'https://www.normasbrasil.com.br/norma/instrucao-normativa-404-2025_486310.html')]
  },
  paracetamol: {
    serve: 'Baixa a febre e alivia dores leves e moderadas. Quase não age contra inflamação.',
    age: 'Diminui as prostaglandinas no cérebro e, transformado em AM404, mexe com vias que apagam a dor. O mecanismo ainda não está todo explicado.',
    quem: 'Harmon Northrop Morse o sintetizou em 1877 ou 1878 e Joseph von Mering o testou em pessoas, mas outro remédio, a fenacetina, tomou o lugar dele. Em 1948, Bernard Brodie e Julius Axelrod mostraram que ele funcionava bem contra a dor.',
    riscos: 'O perigo é passar da dose sem perceber, porque ele está escondido em muitos antigripais. Em excesso forma o NAPQI, que destrói o fígado; o antídoto, a N-acetilcisteína, só funciona bem se dado cedo. Com bebida alcoólica o risco aumenta.',
    usos: 'É veneno para gatos, que não têm a enzima para eliminá-lo. Nunca se dá remédio de gente a bicho.',
    lei: 'No Brasil é vendido sem receita. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Paracetamol'), F.mip]
  },
  'penicilina-g': {
    serve: 'Foi um dos primeiros remédios a funcionar contra muitas infecções por bactérias. Na forma benzatina, é o remédio de escolha contra a sífilis, o único com eficácia comprovada na gravidez, e evita que a febre reumática volte.',
    age: 'O anel de quatro lados, tenso como uma mola, prende a enzima que monta a parede da bactéria. Sem parede, ela incha e estoura.',
    quem: 'Em 1928 Alexander Fleming viu que um mofo matava as bactérias em volta. Entre 1940 e 1941 Howard Florey, Ernst Chain e Norman Heatley a purificaram e testaram em pacientes. Fleming, Florey e Chain dividiram o Nobel de 1945, ano em que Dorothy Hodgkin descobriu a estrutura da molécula.',
    riscos: 'Pode causar alergia, às vezes grave. Muitas bactérias já fabricam a beta-lactamase, enzima que quebra o anel e as torna resistentes.',
    usos: 'Foi produzida em massa durante a Segunda Guerra e salvou soldados no desembarque da Normandia, em 1944.',
    lei: 'Só com receita, que a farmácia retém (RDC 471, de 2021).',
    fontes: [wiki('Penicillin'), F.antibioticos, fonte('Ministério da Saúde: sífilis em gestantes', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/sifilis/gestantes'), fonte('Biblioteca Virtual em Saúde: febre reumática', 'https://bvsms.saude.gov.br/febre-reumatica/')]
  },
  sulfanilamida: {
    serve: 'Com ela começaram as sulfas, os primeiros remédios que combateram muitos tipos de bactéria no corpo inteiro. Hoje ela mesma quase não é usada.',
    age: 'Engana a bactéria: é parecida com o PABA, peça que ela usa para fazer ácido fólico, e ocupa o lugar dele na enzima. Sem ácido fólico, a bactéria não se multiplica. Nós não somos afetados porque recebemos o ácido fólico pronto na comida.',
    quem: 'Paul Gelmo a preparou em 1908, para corantes. Em 1935 Gerhard Domagk mostrou que o corante Prontosil curava infecções, e no Instituto Pasteur o casal Tréfouël, Nitti e Bovet descobriram que a parte ativa era a sulfanilamida. Domagk ganhou o Nobel de 1939.',
    riscos: 'Pode causar alergia na pele e problemas no sangue.',
    usos: 'Em 1937, nos Estados Unidos, um "elixir" dela dissolvido em dietilenoglicol, um solvente tóxico, matou mais de cem pessoas. O desastre levou à lei de 1938 que passou a exigir prova de segurança antes de vender um remédio.',
    lei: 'As sulfas seguem a regra dos antibióticos: no Brasil, só com receita retida na farmácia.',
    fontes: [wiki('Sulfanilamide'), F.antibioticos, wiki('Prontosil'), wiki('Sulfonamide (medicine)')]
  },
  talidomida: {
    serve: 'Trata o eritema nodoso, uma reação dolorosa da hanseníase, e o mieloma múltiplo, um câncer do sangue.',
    age: 'Prende-se à proteína cereblon e muda o que a célula manda destruir. Isso acalma a inflamação e ataca o mieloma, mas também atrapalha a formação dos braços e das pernas do bebê.',
    quem: 'Foi vendida pela alemã Chemie Grünenthal a partir de 1º de outubro de 1957 como calmante e contra enjoo da gravidez. Em novembro de 1961, o médico Widukind Lenz ligou o remédio a bebês que nasciam sem braços ou pernas, e ele saiu do mercado.',
    riscos: 'Mais de 10 mil crianças nasceram com malformações no mundo. O perigo maior era entre o 20º e o 36º dia depois da fecundação, quando muita gente ainda nem sabe que está grávida. A forma R acalma e a S causa a malformação, mas o corpo transforma uma na outra: separar as duas não resolve.',
    usos: 'Nos Estados Unidos ela não chegou às farmácias porque Frances Kelsey, da agência FDA, exigiu mais provas de segurança. O caso mudou as regras de teste de remédios no mundo.',
    lei: 'No Brasil só o SUS fornece, para doenças definidas em protocolo, e é proibida na gravidez (Lei 10.651, de 2003, e RDC 11, de 2011). Está na lista C3 da Portaria 344.',
    fontes: [wiki('Thalidomide'), fonte('Ministério da Saúde: talidomida', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/h/hanseniase/talidomida'), F.controlados, artigo('como a talidomida causa malformações (2015)', '10.1002/bdrc.21096')]
  },

  // Outras inorgânicas

  oxigenio: {
    serve: 'Trata quem não consegue oxigênio suficiente do ar: pneumonia, enfisema e alguns problemas do coração. Em câmara hiperbárica, com pressão alta, trata intoxicação por monóxido de carbono, gangrena e doença de mergulhador.',
    age: 'Passa do pulmão para a hemoglobina do sangue, que o leva até as células. Lá, elas o usam para tirar energia da comida.',
    quem: 'Quem percebeu que respirar é gastar oxigênio foi Antoine Lavoisier, no século XVIII.',
    riscos: 'Também é remédio que exige medida: por muito tempo e em excesso, machuca os pulmões, e por isso o hospital mede a saturação. Perto de oxigênio não se fuma nem se acende fogo.',
    usos: 'Aço, solda e foguetes: veja o Contexto Histórico.',
    fontes: [wiki('Oxygen'), artigo('oxigênio demais no hospital (2018)', '10.1016/S0140-6736(18)30479-3'), wiki('Antoine Lavoisier')]
  },
  iodo: {
    serve: 'Limpa a pele antes de cirurgias e curativos, na forma de iodopovidona. No corpo é indispensável: sem ele a tireoide não fabrica os hormônios que marcam o ritmo do organismo.',
    age: 'Na pele, entra no micróbio e ataca proteínas, gorduras e material genético, até ele morrer. Na tireoide, vira parte dos hormônios T3 e T4.',
    quem: 'Em 1908, Antonio Grossich começou a passar tintura de iodo na pele antes de operar, e o costume se espalhou.',
    riscos: 'A falta de iodo dá bócio, o inchaço da tireoide, e, na gravidez e na infância, prejudica o cérebro: é a principal causa evitável de deficiência intelectual no mundo. Excesso também pode desregular a tireoide, sobretudo a de quem já tem problema nela.',
    usos: 'Marcado com átomos radioativos, faz exames e trata câncer da tireoide.',
    lei: 'No Brasil, o sal de cozinha tem de levar de 15 a 45 miligramas de iodo por quilo (RDC 604, de 2022, da Anvisa).',
    fontes: [wiki('Iodine'), F.salIodado, wiki('Povidone-iodine'), wiki('Goitre'), artigo('falta de iodo na gravidez e na infância (revisão)', '10.1089/thy.2007.0108'), artigo('iodo demais e a tireoide (revisão)', '10.1038/nrendo.2013.251')]
  },
  ozonio: {
    serve: 'No Brasil, a Anvisa só aprova aparelhos de ozônio para tratamento odontológico e para limpeza de pele.',
    age: 'É oxidante forte e mata micróbios na superfície que toca.',
    quem: 'Christian Friedrich Schönbein o identificou em 1839, na Suíça, pelo cheiro.',
    riscos: 'Respirar ozônio inflama os pulmões e piora a asma. Promessas de cura de câncer, covid ou outras doenças com ozônio não têm comprovação.',
    usos: 'Desinfeta a água de beber e protege a Terra do ultravioleta: veja o Contexto Ambiental.',
    lei: 'A Lei 14.648, de 4 de agosto de 2023, permite a ozonioterapia como tratamento complementar, feito por profissional de saúde e com aparelho aprovado pela Anvisa.',
    fontes: [F.ozonio, wiki('Ozone')]
  },
  xenonio: {
    serve: 'É anestésico geral: a pessoa dorme e acorda rápido, com o coração estável. É pouco usado, porque o gás é raro e caro.',
    age: 'Encaixa-se em um receptor dos neurônios, o NMDA, no lugar em que a glicina entraria. Com o receptor travado, os sinais que mantêm o cérebro acordado passam menos.',
    quem: 'O efeito foi notado por volta de 1940 em mergulhadores, e a primeira cirurgia com xenônio foi em 1951, nos Estados Unidos.',
    riscos: 'Como todo gás que não é oxigênio, sufoca se for respirado puro.',
    usos: 'Também mostra o pulmão por dentro: o paciente respira o gás, e a máquina de imagem acompanha por onde ele passa.',
    fontes: [wiki('Noble gas'), wiki('Xenon'), artigo('onde o xenônio age no neurônio (2007)', '10.1097/01.anes.0000287061.77674.71'), fonte('PubMed: anestesia com xenônio, Acta Médica Portuguesa (2014)', 'https://pubmed.ncbi.nlm.nih.gov/24813496/')]
  },

  // Outras orgânicas

  acetaldeido: {
    serve: 'Não é remédio: é o que o corpo faz com o álcool. A cada bebida, o fígado transforma o etanol em acetaldeído e depois em acetato, que é inofensivo.',
    age: 'Quando se acumula, dá rosto vermelho, enjoo, dor de cabeça e coração acelerado. Também gruda no DNA e o danifica.',
    riscos: 'A agência de câncer da OMS põe o acetaldeído ligado à bebida no grupo 1, o das substâncias que causam câncer em pessoas. Beber aumenta o risco de câncer na boca, na garganta, no esôfago e em outros órgãos.',
    usos: 'Existe um remédio contra o alcoolismo, o dissulfiram, que trava o segundo passo de propósito: quem bebe passa muito mal em poucos minutos.',
    fontes: [wiki('Acetaldehyde'), F.iarc, wiki('Alcohol flush reaction'), wiki('Alcohol and cancer'), wiki('Disulfiram')]
  },
  'acido-benzoico': {
    serve: 'Junto com o ácido salicílico, faz a pomada de Whitfield, um remédio antigo e barato contra micoses de pele.',
    age: 'Entra no fungo na forma ácida e azeda o interior da célula, que para de crescer.',
    quem: 'Saiu pela primeira vez no século XVI da resina de benjoim. Um dos que descreveram o processo foi Nostradamus, em 1556. A tintura de benjoim ainda é usada como antisséptico.',
    riscos: 'A pomada pode arder por alguns minutos e não é indicada para pele fina, como a da virilha.',
    usos: 'É conservante de refrigerantes e molhos: veja o Contexto Alimentar.',
    fontes: [wiki('Benzoic acid'), wiki("Whitfield's ointment"), artigo('a pomada de Whitfield contra micose (2013)', '10.4103/0253-7613.121378'), wiki('Tincture of benzoin')]
  },
  'acido-citrico': {
    serve: 'O citrato, o sal dele, ajuda a evitar certas pedras nos rins e impede que o sangue doado coagule na bolsa.',
    age: 'O citrato segura o cálcio, e sem cálcio livre o sangue não coagula. Dentro das células, ele abre o ciclo de Krebs, a roda de reações que tira energia da comida.',
    quem: 'Hans Krebs descobriu o ciclo em 1937 e ganhou o Nobel de Medicina em 1953. Foi com o citrato que se conseguiu guardar sangue pela primeira vez, em garrafas de vidro, na época da Primeira Guerra Mundial. A bolsa de plástico é de 1950.',
    riscos: 'Muito limão ou refrigerante, todo dia, pode gastar o esmalte dos dentes.',
    usos: 'Dá azedo a sucos e balas: veja o Contexto Alimentar.',
    fontes: [wiki('Citric acid'), wiki('Citric acid cycle'), wiki('Blood transfusion'), artigo('a transfusão de sangue na Primeira Guerra Mundial (2005)', '10.1016/j.tmrv.2004.09.003'), artigo('citrato contra pedras nos rins (2016)', '10.1093/ndt/gfv303')]
  },
  'acido-fumarico': {
    serve: 'Um derivado dele, o fumarato de dimetila, trata esclerose múltipla e psoríase. O fumarato de ferro repõe ferro na anemia.',
    age: 'O derivado acorda as defesas da célula contra a oxidação e acalma a inflamação. O próprio ácido fumárico já faz parte do corpo: é uma etapa do ciclo de Krebs.',
    quem: 'Em 1959, o químico alemão Walter Schweckendiek, que tinha psoríase, começou a testar os fumaratos em si mesmo.',
    riscos: 'O fumarato de dimetila pode baixar as células de defesa do sangue e só se usa com acompanhamento. Pessoas já tiveram alergia forte na pele por causa de sofás e sapatos que tinham saquinhos dele contra mofo, e a Europa proibiu esse uso.',
    usos: 'Acidulante de balas e gelatinas: veja o Contexto Alimentar.',
    fontes: [wiki('Fumaric acid'), wiki('Dimethyl fumarate'), artigo('alergia a sofás e sapatos com fumarato (2013)', '10.1111/j.1365-4632.2012.05512.x'), artigo('60 anos do fumarato de dimetila (2022)', '10.3390/pharmaceutics14122732'), wiki('Iron(II) fumarate')]
  },
  'acido-latico': {
    serve: 'O soro Ringer com lactato repõe líquidos em cirurgias, queimaduras e hemorragias. Em creme, o ácido láctico amacia pele grossa.',
    age: 'No fígado, o lactato vira bicarbonato e ajuda a corrigir o sangue ácido demais. Nos músculos, ele é combustível: o corpo o produz no esforço forte e o queima depois.',
    quem: 'O soro leva o nome do fisiologista inglês Sydney Ringer. O lactato foi acrescentado nos anos 1930, pelo pediatra Alexis Hartmann.',
    riscos: 'Lactato muito alto no sangue é sinal de alerta em doença grave, como uma infecção generalizada. Nem sempre quer dizer falta de oxigênio, como se pensava.',
    usos: 'A dor do dia seguinte ao exercício não é culpa dele: o ácido láctico volta ao normal em cerca de uma hora. A explicação mais aceita são lesões minúsculas nas fibras do músculo. Ele também azeda o iogurte: veja o Contexto Alimentar.',
    fontes: [wiki('Lactic acid'), wiki("Ringer's lactate solution"), wiki('Delayed onset muscle soreness'), artigo('o que se sabe do lactato (2018)', '10.1007/s00421-017-3795-6')]
  },
  'acido-oxalico': {
    serve: 'Não é remédio. Interessa à medicina porque, com o cálcio, forma os cristais da maioria das pedras nos rins.',
    age: 'O oxalato vem da comida e do próprio corpo. Na urina concentrada, junta-se ao cálcio, e o cristal cresce até machucar.',
    riscos: 'Beber água é a melhor prevenção. Quem tem doença nos rins não deve comer carambola, que tem muito oxalato e uma toxina que afeta o cérebro. Em quantidade, ela já fez mal até a quem tinha rins saudáveis. As folhas do ruibarbo têm tanto oxalato que não se comem. E, em plantas de vaso como a comigo-ninguém-pode, os cristais dele machucam a boca.',
    usos: 'Tira ferrugem e clareia madeira: veja o Contexto Histórico.',
    fontes: [wiki('Oxalic acid'), wiki('Kidney stone disease'), artigo('carambola, rins e cérebro (2021)', '10.1093/trstmh/trab026'), artigo('beber água e pedra nos rins (2016)', '10.1007/s40620-015-0210-4'), wiki('Rhubarb'), wiki('Dieffenbachia')]
  },
  paba: {
    serve: 'Foi um dos primeiros filtros solares: a patente é de 1943, e ele foi muito usado até os anos 1980. Saiu de moda porque causava alergia e manchava a roupa, e a União Europeia o proibiu nos protetores em 2008.',
    age: 'O anel dele absorve o ultravioleta que queima a pele. Nas bactérias tem outro papel: é a peça com que elas fazem o ácido fólico.',
    quem: 'Em 1940, Donald Woods descobriu que as sulfas funcionam porque imitam o PABA e entram no lugar dele. A bactéria fica sem ácido fólico e para de se multiplicar. A gente não sofre, porque recebe o ácido fólico pronto na comida.',
    riscos: 'Pode causar alergia na pele. Não é vitamina para as pessoas, apesar de já ter sido vendido como "vitamina B10".',
    usos: 'Compare o desenho dele com o da sulfanilamida, que está na lista: é fácil ver por que a bactéria se confunde.',
    fontes: [wiki('4-Aminobenzoic acid'), wiki('Donald Devereux Woods'), artigo('como as sulfas competem com o PABA (2025)', '10.1080/17568919.2025.2515819')]
  },
  'acido-salicilico': {
    serve: 'Trata acne, caspa, calos e verrugas.',
    age: 'Solta as células mortas da camada de fora da pele, desentope o poro e gasta a verruga aos poucos.',
    quem: 'O nome vem de Salix, o salgueiro, usado como remédio desde a Antiguidade. O italiano Raffaele Piria chegou ao ácido no século XIX, e Hermann Kolbe criou, na Alemanha, o jeito de fazê-lo em fábrica.',
    riscos: 'Engolido, irrita muito o estômago. Foi para resolver isso que a Bayer criou a aspirina. Na pele, pomada forte demais também passa para o sangue e pode fazer mal.',
    usos: 'Na planta, participa da defesa: quando uma folha adoece, a planta inteira fica mais resistente, e isso depende do ácido salicílico.',
    lei: 'No Brasil, os produtos para verruga e calo são vendidos sem receita.',
    fontes: [wiki('Salicylic acid'), F.mip, wiki('Aspirin'), wiki('Systemic acquired resistance')]
  },
  canfora: {
    serve: 'Em pomada, alivia dor muscular, coceira e nariz entupido.',
    age: 'Engana os sensores da pele: dá sensação de frio e de calor e distrai o cérebro da dor.',
    quem: 'Vem da canforeira, uma árvore da Ásia, e é usada há séculos na medicina tradicional chinesa. Também já foi tempero: aparece em um livro de receitas árabe do século X.',
    riscos: 'Só por fora. Engolida, mesmo em pouca quantidade, pode causar convulsão em crianças pequenas: guarde longe delas. Também não se passa pomada com ela debaixo do nariz de criança: há caso de falta de ar grave.',
    usos: 'Foi a cânfora que deu flexibilidade ao celuloide, um dos primeiros plásticos: veja o Contexto Histórico.',
    lei: 'No Brasil, pomadas com cânfora são vendidas sem receita.',
    fontes: [wiki('Camphor'), F.mip, artigo('cânfora e crianças pequenas (revisão)', '10.1016/j.jemermed.2004.02.010'), artigo('pomada com cânfora e mentol no nariz de uma criança (2009)', '10.1378/chest.08-0095')]
  },
  cloroformio: {
    serve: 'Foi, com o éter, um dos grandes anestésicos do século XIX. Hoje é proibido em medicamentos.',
    age: 'O vapor deprime o cérebro: primeiro a pessoa fica tonta, depois dorme e deixa de sentir dor.',
    quem: 'O médico escocês James Young Simpson o testou em si mesmo e em amigos em novembro de 1847 e começou a usá-lo em partos. Em 1853 a rainha Vitória o respirou no nascimento do príncipe Leopoldo, e o uso em partos passou a ser mais aceito.',
    riscos: 'A distância entre dormir e morrer é curta: ele pode parar o coração de repente. Também ataca o fígado e os rins. Com o éter, costuma entrar na "loló", droga de rua que pode matar na hora, porque desregula o coração.',
    usos: 'Continua como solvente e matéria-prima de gases de refrigeração. Também se forma, em quantidade mínima, na água tratada com cloro, e por isso há limite por lei.',
    lei: 'No Brasil, não pode entrar em medicamentos (Portaria 344, de 1998), e a Polícia Federal controla a venda.',
    fontes: [wiki('Chloroform'), F.controlados, F.policiaFederal, F.agua, wiki('John Snow'), fonte('Saúde, Ética & Justiça (USP): solventes inalantes no Brasil (2019)', 'https://doi.org/10.11606/issn.2317-2770.v24i1p3-9'), wiki('James Young Simpson')]
  },
  edta: {
    serve: 'Trata intoxicação por chumbo, na veia, dentro do hospital. Também está no tubo de tampa roxa em que se colhe sangue para o hemograma.',
    age: 'Abraça o metal por seis pontos, como uma garra, e o leva embora pela urina. No tubo de sangue, prende o cálcio, e o sangue não coagula.',
    quem: 'O químico Ferdinand Münz o descreveu em 1935, na Alemanha. Nos anos 1950 passou a ser usado contra o envenenamento por chumbo.',
    riscos: 'Junto com o chumbo, leva cálcio e zinco de que o corpo precisa, e pode machucar os rins. Vender soro de EDTA para "limpar as artérias" é uso sem comprovação: um estudo de 2024, com 959 pessoas com diabetes que já tinham tido infarto, viu que o soro baixa o chumbo do sangue, mas não evita novos problemas do coração.',
    usos: 'Conserva a cor de alimentos enlatados e ajuda sabões e cosméticos: veja o Contexto Industrial.',
    fontes: [wiki('Ethylenediaminetetraacetic acid'), wiki('Chelation therapy'), artigo('EDTA depois do infarto (2024)', '10.1001/jama.2024.11463')]
  },
  etanol: {
    serve: 'O álcool a 70% mata bactérias e vírus nas mãos e em superfícies. No hospital, já foi usado contra a intoxicação por metanol.',
    age: 'Desfaz a gordura e desmancha as proteínas do micróbio. A 70% funciona melhor que puro, porque depende da água para agir: o álcool puro nem sempre consegue atravessar a capa do micróbio.',
    quem: 'Textos árabes da Idade Média já falavam em destilar vinho. Na Europa, Arnaldo de Vilanova e João de Rupescissa estudaram o destilado como remédio, e o segundo o chamou de "aqua vitae", água da vida.',
    riscos: 'Como bebida, causa dependência, doença do fígado e vários tipos de câncer, e a agência de câncer da OMS o põe no grupo 1. Não se conhece quantidade segura na gravidez.',
    usos: 'Combustível e bebida: veja o Contexto Energético e o Contexto Histórico.',
    lei: 'Vender ou dar bebida alcoólica a menor de 18 anos é crime no Brasil, com pena de 2 a 4 anos (Lei 13.106, de 2015).',
    fontes: [wiki('Ethanol'), F.iarc, F.leiAlcoolMenores, wiki('Fetal alcohol spectrum disorder')]
  },
  'eter-dietilico': {
    serve: 'Abriu a era da cirurgia sem dor. Foi trocado por anestésicos que não pegam fogo.',
    age: 'O vapor faz o cérebro parar de registrar a dor e a pessoa dormir, quase sem enfraquecer o coração e a respiração. Por isso tomou o lugar do clorofórmio.',
    quem: 'Crawford Long o usou em uma cirurgia nos Estados Unidos em 1842, mas só publicou em 1849. Em 16 de outubro de 1846, William Morton fez a demonstração que correu o mundo, no Hospital Geral de Massachusetts.',
    riscos: 'O vapor pega fogo com qualquer faísca, corre pelo chão e acende longe do frasco. Na anestesia, era comum acordar com enjoo e vômito.',
    usos: 'Solvente de laboratório. No frio, ajuda a dar partida em motores a diesel.',
    lei: 'A Polícia Federal controla a venda, porque ele é desviado para fazer cocaína.',
    fontes: [wiki('Diethyl ether'), F.policiaFederal, wiki('Crawford Long')]
  },
  eugenol: {
    serve: 'É o cheiro do consultório do dentista: entra em curativos e cimentos para acalmar a dor do dente.',
    age: 'Bloqueia, no ponto em que é aplicado, os sinais de dor que o nervo mandaria, e ainda atrapalha bactérias.',
    quem: 'O cravo-da-índia, rico em eugenol, é usado contra dor de dente há séculos. A mistura com óxido de zinco chegou aos dentistas nos anos 1890.',
    riscos: 'O óleo de cravo puro irrita a gengiva e, engolido, pode atacar o fígado, sobretudo de crianças.',
    usos: 'Tempero e perfume: veja o Contexto Alimentar. Também acalma peixes em pesquisas e transportes.',
    fontes: [wiki('Eugenol'), wiki('Zinc oxide eugenol'), artigo('usos do eugenol (2021)', '10.1155/2021/3165159'), artigo('óleo de cravo e o fígado de uma criança (1992)', '10.1097/00001721-199210000-00025')]
  },
  fenol: {
    serve: 'Foi o primeiro grande antisséptico das cirurgias. Hoje aparece bem diluído em alguns produtos para garganta e pele.',
    age: 'Desmancha as proteínas da bactéria. Faz o mesmo com as células da gente, e por isso queima.',
    quem: 'Em 1865, o cirurgião inglês Joseph Lister começou a limpar feridas e instrumentos com ele. As infecções depois das operações diminuíram, e a cirurgia ficou mais segura.',
    riscos: 'Queima a pele, passa depressa para o sangue e pode desregular o coração e o cérebro. Em junho de 2024 uma pessoa morreu em São Paulo depois de um "peeling de fenol".',
    usos: 'Base de plásticos e remédios: veja o Contexto Industrial.',
    lei: 'Em 2024, a Anvisa proibiu, por prevenção, fabricar, vender e usar produtos à base de fenol em procedimentos estéticos e de saúde (resoluções 2.384 e 3.600). Em maio de 2026 o Conselho Federal de Medicina criou regras para o uso só por médicos (Resolução 2.458), mas a Anvisa manteve a proibição para fins estéticos.',
    fontes: [wiki('Phenol'), F.fenolAnvisa, F.fenolMorte, fonte('Conselho Federal de Medicina: uso médico do fenol (2026)', 'https://portal.cfm.org.br/noticias/cfm-aprova-resolucao-com-regras-rigorosas-para-o-uso-medico-do-fenol/'), fonte('O Tempo: o que muda com a resolução do fenol (2026)', 'https://www.otempo.com.br/saude-e-bem-estar/2026/5/19/cfm-autoriza-o-uso-do-fenol-para-fins-medicos-entenda-a-resolucao'), wiki('Joseph Lister')]
  },
  fenolftaleina: {
    serve: 'Foi laxante popular por quase cem anos, até em chocolates. Saiu do mercado no fim dos anos 1990.',
    age: 'Irritava a parede do intestino grosso, que passava a se mexer mais.',
    quem: 'Por volta de 1900, a Hungria a usou para marcar o vinho local e pegar falsificações. Quem bebeu foi parar no banheiro, e em 1906 ela já era vendida como laxante, em forma de chocolate.',
    riscos: 'Em animais de laboratório, doses altas causaram tumores, e a agência de câncer da OMS a classifica como possível causa de câncer (grupo 2B).',
    usos: 'É o indicador que fica rosa na base: veja o Contexto Histórico.',
    fontes: [wiki('Phenolphthalein'), F.iarc]
  },
  fluoresceina: {
    serve: 'Mostra ao oftalmologista arranhões na córnea e, injetada, desenha os vasos do fundo do olho.',
    age: 'Absorve luz azul e devolve luz verde. Onde a córnea está ferida, o corante entra e brilha.',
    quem: 'Adolf von Baeyer a criou em 1871. O exame que fotografa os vasos do olho foi publicado em 1961, por Harold Novotny e David Alvis.',
    riscos: 'Na veia, pode dar enjoo e, raras vezes, alergia grave. A urina fica mais escura, às vezes alaranjada.',
    usos: 'Segue rios subterrâneos e acha vazamentos: veja o Contexto Histórico.',
    fontes: [wiki('Fluorescein'), wiki('Fluorescein angiography'), artigo('o exame de Novotny e Alvis (1961)', '10.1161/01.cir.24.1.82')]
  },
  formaldeido: {
    serve: 'Em água, é o formol: conserva peças de anatomia e amostras de biópsia. Em quantidade mínima, desativa vírus e toxinas na fabricação de vacinas.',
    age: 'Costura as proteínas umas às outras. O tecido fica firme e não apodrece, porque as bactérias não conseguem mais comê-lo.',
    quem: 'O russo Aleksandr Butlerov o notou em 1859, e o alemão August Wilhelm von Hofmann mostrou como fazê-lo a partir do metanol. Em 1893, o médico Ferdinand Blum passou a usá-lo para conservar tecidos.',
    riscos: 'O vapor arde nos olhos e na garganta, e respirá-lo por anos causa câncer: está no grupo 1 da agência de câncer da OMS.',
    usos: 'Cola de móveis e plásticos: veja o Contexto Industrial.',
    lei: 'No Brasil, a Anvisa não permite formol para alisar cabelo. Ele só pode entrar em cosméticos como conservante e em endurecedor de unhas, em quantidade pequena.',
    fontes: [wiki('Formaldehyde'), F.formol, F.iarc, fonte('History of Medicine: Ferdinand Blum e o formol (1893)', 'https://www.historyofmedicine.com/author/d/ferdinand-blum')]
  },
  glicerol: {
    serve: 'É a glicerina do supositório, do xarope e do creme para pele seca. No hospital, já ajudou a baixar a pressão dentro do crânio e do olho.',
    age: 'Puxa água para perto dela. No intestino, amolece as fezes; na pele, segura a umidade.',
    quem: 'Carl Wilhelm Scheele a descobriu em 1779, aquecendo azeite, e a chamou de "princípio doce das gorduras".',
    riscos: 'É segura no uso normal. O perigo é a falsificação: glicerina trocada por dietilenoglicol, que é tóxico, já matou centenas de pessoas em vários países.',
    usos: 'Sabonete, comida e biodiesel: veja o Contexto Industrial.',
    fontes: [wiki('Glycerol'), wiki('Diethylene glycol'), F.glicerolHistoria]
  },
  mentol: {
    serve: 'Alivia garganta irritada, coceira, dor muscular e a sensação de nariz entupido.',
    age: 'Não esfria nada: aciona o TRPM8, o sensor de frio das células nervosas, e o cérebro entende que está gelado. Pela descoberta dos sensores de temperatura e toque, David Julius e Ardem Patapoutian ganharam o Nobel de Medicina de 2021.',
    quem: 'Vem da hortelã. No Ocidente, o primeiro a separá-lo foi Hieronymus David Gaubius, em 1771.',
    riscos: 'Não se passa no nariz de bebês: em um estudo com prematuros, o vapor fez a respiração parar por instantes ou ficar mais lenta. Puro, irrita a pele e os olhos.',
    usos: 'Bala, pasta de dente e chá: veja o Contexto Alimentar.',
    fontes: [wiki('Menthol'), F.nobelMedicina2021, fonte('PubMed: mentol e a respiração de prematuros (1980)', 'https://pubmed.ncbi.nlm.nih.gov/6444736/'), fonte('PubChem: mentol (perigos GHS)', 'https://pubchem.ncbi.nlm.nih.gov/compound/1254')]
  },
  metanol: {
    serve: 'Não é remédio, é veneno, e entra aqui por causa das intoxicações. Em 2025, bebidas falsificadas com metanol causaram um surto no Brasil: foram 73 casos confirmados, 50 deles em São Paulo.',
    age: 'O fígado transforma o metanol em ácido fórmico, que ataca o nervo do olho e deixa o sangue ácido. Os sintomas demoram horas: visão embaçada, dor de cabeça, enjoo.',
    quem: 'O primeiro alerta do surto brasileiro é de 26 de setembro de 2025. O governo comprou o antídoto e montou uma sala de situação para seguir os casos.',
    riscos: 'Pode cegar e matar. Não dá para reconhecer pelo cheiro nem pelo gosto. Quem bebeu e está com a visão alterada precisa de hospital na hora. O antídoto, o fomepizol, trava a enzima que cria o ácido.',
    usos: 'Combustível e matéria-prima da indústria: veja o Contexto Energético.',
    lei: 'Metanol é proibido em bebida e em produto de limpeza para o consumidor. Falsificar bebida é crime.',
    fontes: [F.metanol2025, wiki('Methanol toxicity')]
  },
  isopropanol: {
    serve: 'É o álcool dos lencinhos que limpam a pele antes da injeção e de muitos produtos para as mãos.',
    age: 'Como o etanol, desmancha as proteínas e a gordura do micróbio, e funciona melhor misturado com água, por volta de 70%.',
    quem: 'A OMS o inclui na lista de medicamentos essenciais, como desinfetante das mãos.',
    riscos: 'Não é bebida: é mais tóxico que o etanol e deprime o cérebro. No corpo, vira acetona. O vapor pega fogo.',
    usos: 'Limpa lentes e contatos elétricos: veja o Contexto Industrial.',
    fontes: [wiki('Isopropyl alcohol'), artigo('intoxicação por isopropanol (2014)', '10.3109/15563650.2014.914527')]
  },
  'salicilato-metila': {
    serve: 'Está em géis e pomadas para dor muscular, com aquele cheiro forte de vestiário.',
    age: 'Aquece a pele, faz o sangue chegar mais e, depois de absorvido, vira ácido salicílico, parente da aspirina, que reduz a inflamação.',
    quem: 'O francês Auguste Cahours o identificou em 1843, no óleo de gaultéria, uma planta da América do Norte.',
    riscos: 'Só por fora, e sem passar da quantidade do rótulo: pomada demais na pele já intoxicou pessoas. Engolido, mesmo pouco, é perigoso para crianças.',
    usos: 'Dá sabor a chicletes e balas. A planta doente ou atacada por insetos o solta no ar, e ele serve de aviso para as vizinhas.',
    lei: 'No Brasil, os produtos de uso na pele são vendidos sem receita.',
    fontes: [wiki('Methyl salicylate'), F.mip]
  },
  trimetilamina: {
    serve: 'Não é remédio, mas explica uma doença rara, a síndrome do odor de peixe.',
    age: 'As bactérias do intestino fazem trimetilamina com substâncias do ovo, da carne e do peixe. O fígado normalmente a transforma em outra sem cheiro, com a enzima FMO3. Quem tem a enzima com defeito solta o odor no suor, na urina e no hálito.',
    riscos: 'A síndrome não machuca o corpo, mas causa vergonha e isolamento. Dieta orientada e sabonete ácido ajudam.',
    usos: 'É ela que dá o cheiro de peixe velho. O limão ajuda porque o ácido a transforma em um sal que não evapora.',
    fontes: [wiki('Trimethylamine'), wiki('Trimethylaminuria'), artigo('a síndrome do odor de peixe (2005)', '10.1111/j.1601-0825.2005.01081.x')]
  },

  // Óxidos

  'monoxido-nitrogenio': {
    serve: 'O corpo o usa como recado: ele manda os vasos sanguíneos relaxarem. Em gás, misturado ao ar em quantidade mínima, ajuda recém-nascidos com pressão alta no pulmão a receber oxigênio.',
    age: 'A parede do vaso solta o NO, que entra no músculo em volta e o faz relaxar. O vaso abre, e o sangue passa. Remédios para angina, como a nitroglicerina, funcionam porque viram NO no corpo.',
    quem: 'Robert Furchgott, Louis Ignarro e Ferid Murad descobriram o papel dele nos anos 1980 e ganharam o Nobel de Medicina de 1998. Em 1992, a revista Science o tinha escolhido como a Molécula do Ano.',
    riscos: 'Fora do hospital, é um gás tóxico que irrita os pulmões e vira dióxido de nitrogênio em contato com o ar.',
    usos: 'Sai do escapamento e ajuda a formar a chuva ácida: veja o Contexto Ambiental.',
    fontes: [wiki('Nitric oxide'), artigo('óxido nítrico para recém-nascidos (2018)', '10.1111/bcpt.13051'), F.nobelMedicina1998]
  },
  'oxido-nitroso': {
    serve: 'É o gás do riso. Misturado com oxigênio, acalma e tira a dor no dentista e no parto, sem fazer a pessoa dormir.',
    age: 'Age no cérebro e diminui a sensação de dor e o medo. O efeito começa em minutos e passa logo que se volta a respirar ar comum.',
    quem: 'Joseph Priestley o preparou em 1772. Em 1800, Humphry Davy escreveu que ele tirava a dor, mas passaram-se 44 anos até alguém usá-lo como anestesia. Em dezembro de 1844, o dentista Horace Wells o respirou, e um colega lhe arrancou um dente sem dor.',
    riscos: 'Respirado puro, toma o lugar do oxigênio e pode matar. O uso repetido por diversão estraga a vitamina B12 e os nervos: há quem perca a força das pernas.',
    usos: 'Faz a espuma do chantilly em lata e dá mais força a motores de corrida.',
    fontes: [wiki('Nitrogen'), wiki('Nitrous oxide'), artigo('história e uso do óxido nitroso', '10.2174/1874473711666181008163107'), wiki('Horace Wells')]
  },
  'peroxido-hidrogenio': {
    serve: 'É a água oxigenada da farmácia, a 3%, usada para limpar pequenos machucados e, no bochecho, por indicação do dentista.',
    age: 'O sangue e os tecidos têm uma enzima, a catalase, que a desmancha em água e oxigênio. É por isso que ela espuma na ferida, e as bolhas ajudam a soltar a sujeira.',
    quem: 'O químico francês Louis Jacques Thénard a descobriu em 1818.',
    riscos: 'Já foi o curativo de toda casa, mas ataca também a célula nova, e hoje se recomenda água e sabão. Concentrada, queima a pele. Nunca deve ser bebida.',
    usos: 'Mais da metade da produção vai para clarear papel. Também descolore cabelo e já moveu foguetes: veja o Contexto Energético.',
    fontes: [wiki('Hydrogen peroxide'), artigo('água oxigenada em feridas (2017)', '10.1159/000475501'), fonte('MedlinePlus: como cuidar de cortes', 'https://medlineplus.gov/ency/article/000043.htm')]
  },

  // Polímeros

  pla: {
    serve: 'Faz pontos de cirurgia que somem sozinhos, parafusos para ossos e microesferas que soltam o remédio aos poucos.',
    age: 'Dentro do corpo, a água vai quebrando as ligações, e ele volta a ser ácido láctico, que o organismo já conhece e queima como combustível.',
    quem: 'Wallace Carothers, o mesmo do náilon, o descobriu na DuPont há cerca de cem anos. Por muito tempo saiu tão caro que só servia para uso médico, como os fios de pontos.',
    riscos: 'Conforme a pessoa e o lugar, pode dar inflamação enquanto se desmancha.',
    usos: 'É o plástico mais comum das impressoras 3D: veja o Contexto Industrial.',
    fontes: [wiki('Polylactic acid'), F.plaHistoria]
  },
  peg: {
    serve: 'É laxante, usado também para limpar o intestino antes da colonoscopia. Faz parte de pomadas, comprimidos e das gotinhas de gordura que carregam o RNA em vacinas contra a covid-19.',
    age: 'Segura água dentro do intestino e amolece as fezes. Preso a um remédio, funciona como uma capa: o corpo demora mais para eliminá-lo, e as injeções podem ser mais espaçadas.',
    riscos: 'A maioria das pessoas o tolera bem, mas algumas têm alergia a ele.',
    usos: 'Também conserva madeira velha tirada da água. O navio sueco Vasa, que afundou em 1628, recebeu banho de PEG por 17 anos para não rachar.',
    fontes: [wiki('Polyethylene glycol'), wiki('Vasa (ship)'), artigo('alergia a PEG (2016)', '10.1111/cea.12760')]
  },
  acrilico: {
    serve: 'Faz lente para dentro do olho na cirurgia de catarata, dentadura e cimento que prende prótese de quadril.',
    age: 'É transparente como vidro, leve, e o corpo o tolera bem.',
    quem: 'Na Segunda Guerra, o oftalmologista inglês Harold Ridley viu que lascas da cabine de acrílico dos aviões, dentro do olho de pilotos feridos, quase não causavam inflamação. Em 1949 ele pôs a primeira lente artificial em um paciente.',
    riscos: 'Em microesferas (PMMA), é também um preenchedor que não sai mais do corpo. A Anvisa só o autoriza em tratamento reparador e avisa que, fora das regiões e quantidades indicadas, pode causar danos graves.',
    usos: 'Vitrines, lanternas de carro e aquários: veja o Contexto Industrial.',
    fontes: [wiki('Poly(methyl methacrylate)'), wiki('Harold Ridley (ophthalmologist)'), F.pmma]
  },
  silicone: {
    serve: 'Está em sondas, próteses, lentes de contato, curativos para cicatriz e implantes de mama.',
    age: 'O esqueleto dele é de silício e oxigênio, e não de carbono. O corpo o tolera bem, e ele aguenta calor e frio sem mudar muito.',
    quem: 'O primeiro implante de mama de silicone foi feito em 1962, nos Estados Unidos, por Thomas Cronin e Frank Gerow.',
    riscos: 'Prótese precisa de acompanhamento, porque pode romper. Injetar silicone líquido industrial no corpo é crime e pode matar: ele se espalha pelos tecidos e pelo sangue.',
    usos: 'Vedação, forma de bolo e cosméticos: veja o Contexto Industrial.',
    fontes: [wiki('Silicone'), wiki('Breast implant'), F.siliconeIndustrial, wiki('Medical grade silicone')]
  },

  // Sais

  'bicarbonato-sodio': {
    serve: 'É antiácido: alivia a azia por pouco tempo. No hospital, corrige o sangue ácido demais.',
    age: 'Reage com o ácido do estômago e vira água, sal e gás carbônico. É esse gás que estufa a barriga.',
    quem: 'O farmacêutico Valentin Rose o descobriu em Berlim, em 1801.',
    riscos: 'Tem bastante sódio, o que atrapalha quem tem pressão alta ou problema nos rins. Usado demais como remédio caseiro, já levou gente ao hospital. Azia que volta sempre pede consulta, e não mais bicarbonato.',
    usos: 'Fermento, limpeza e extintor de incêndio: veja o Contexto Alimentar.',
    fontes: [wiki('Sodium bicarbonate'), artigo('bicarbonato como remédio caseiro (2014)', '10.1111/jcpt.12113'), artigo('bicarbonato na UTI (2026)', '10.1097/CCM.0000000000007179'), fonte('PubMed: o gás do bicarbonato no estômago (1984)', 'https://pubmed.ncbi.nlm.nih.gov/6090255/')]
  },
  'cloreto-magnesio': {
    serve: 'Repõe magnésio em quem tem falta dele, sempre por indicação médica.',
    age: 'O magnésio ajuda centenas de enzimas a trabalhar e participa do comando dos músculos, dos nervos e do ritmo do coração.',
    riscos: 'Solta o intestino. Em quem tem os rins fracos, acumula-se no sangue e pode ser grave. A corrente que diz que ele cura artrose não tem comprovação: em uma revisão de 2019, com mais de 15 mil pessoas, comer mais magnésio não diminuiu o risco de artrose no joelho.',
    usos: 'Vem da água do mar e serve para degelar estradas e coalhar tofu: veja o Contexto Histórico.',
    fontes: [wiki('Magnesium chloride'), wiki('Magnesium deficiency'), artigo('magnésio e artrose no joelho (2019)', '10.1097/MD.0000000000017774')]
  },
  'cloreto-potassio': {
    serve: 'Repõe o potássio de quem o perdeu com diarreia, vômito ou diurético. Faz parte do envelope de sais para reidratação oral.',
    age: 'O potássio fica dentro das células, e o sódio, fora. Essa diferença funciona como uma pilha: é ela que faz o nervo mandar o sinal e o coração bater.',
    quem: 'O soro de reidratação mostrou seu valor em 1971, em campos de refugiados da guerra de Bangladesh. Com o soro pela boca, distribuído pela equipe de Dilip Mahalanabis, a mortalidade ficou perto de 3%, contra 20 a 30% nos campos que só tinham soro na veia.',
    riscos: 'Potássio em excesso no sangue desregula o coração. Quem tem doença nos rins precisa de cuidado redobrado, porque não consegue eliminá-lo bem.',
    usos: 'Adubo: veja o Contexto Agrícola. Também entra no sal light, que troca parte do sódio por potássio.',
    fontes: [wiki('Oral rehydration therapy'), wiki('Potassium chloride'), fonte('Boletim da Organização Mundial da Saúde: a história do soro pela boca (2001)', 'https://scielosp.org/article/bwho/2001.v79n5/471-472')]
  },
  'cloreto-sodio': {
    serve: 'Com água, a 0,9%, é o soro fisiológico: repõe líquido na veia, dilui remédios, lava feridas e o nariz. Com água e açúcar, é o soro caseiro contra a desidratação.',
    age: 'O sódio segura a água no corpo e ajuda nervos e músculos a funcionar. No soro caseiro, sal e açúcar entram juntos na parede do intestino e puxam a água com eles.',
    quem: 'Em 1832, na epidemia de cólera, o médico escocês Thomas Latta foi o primeiro a tratar doentes com água e sal na veia.',
    riscos: 'Sal demais na comida faz a pressão subir. No soro caseiro, a conta tem de ser exata, e por isso existe a colher-medida: em um estudo publicado em 1991, em Salvador, 3 em cada 10 soros feitos por mães tinham sal demais.',
    usos: 'Tempero, conservante e matéria-prima da indústria: veja o Contexto Histórico e o Contexto Alimentar.',
    fontes: [wiki('Sodium chloride'), wiki('Oral rehydration therapy'), artigo('Thomas Latta e o soro na veia', '10.5546/aap.2013.92'), fonte('Pastoral da Criança: a colher-medida do soro caseiro', 'https://www.pastoraldacrianca.org.br/images/temas/1626-soro-caseiro/1626-campanha-do-soro-caseiro-entrevista-com-regina-reinaldin.pdf'), fonte('Cadernos de Saúde Pública: o soro caseiro em Salvador (1991)', 'https://www.scielosp.org/pdf/csp/1991.v7n3/363-369/pt')]
  },
  'fluoreto-sodio': {
    serve: 'Previne a cárie, em pasta de dente, gel e bochecho.',
    age: 'Entra no mineral do esmalte e o deixa mais resistente ao ácido que as bactérias da boca fazem com o açúcar.',
    quem: 'No Brasil, a primeira cidade a pôr flúor na água foi Baixo Guandu, no Espírito Santo, em 31 de outubro de 1953. Dez anos depois, o número médio de dentes com cárie nas crianças tinha caído de 8,6 para 3,7.',
    riscos: 'Engolido em excesso enquanto os dentes se formam, deixa manchas no esmalte: é a fluorose. Criança pequena usa pouca pasta e aprende a cuspir.',
    lei: 'A Lei 6.050, de 1974, manda fluoretar a água onde há estação de tratamento. Para beber, o limite é de 1,5 miligrama por litro.',
    fontes: [F.fluoretos, F.agua, wiki('Sodium fluoride')]
  },
  'hipoclorito-sodio': {
    serve: 'Deixa a água segura para beber, desinfeta hospitais e limpa por dentro o canal do dente no tratamento.',
    age: 'Na água, forma ácido hipocloroso, que oxida proteínas e gorduras do micróbio.',
    quem: 'Na Primeira Guerra Mundial, o químico Henry Dakin e o cirurgião Alexis Carrel lavavam as feridas dos soldados com uma solução fraca dele. Antes dos antibióticos, a solução de Dakin salvou milhares de vidas na guerra e evitou muitas sequelas.',
    riscos: 'A água sanitária do mercado irrita a pele e os olhos. Nunca misture com ácido, amônia ou álcool: solta gases tóxicos.',
    usos: 'Alvejante e limpeza da casa: veja o Contexto Histórico.',
    fontes: [wiki('Sodium hypochlorite'), wiki("Dakin's solution"), F.misturas, artigo('Henry Dakin e a solução dele na Primeira Guerra (2019)', '10.1016/j.burns.2018.12.001')]
  },
  'iodeto-potassio': {
    serve: 'Protege a tireoide em acidente nuclear. Também é usado em algumas doenças da tireoide e em uma micose de pele, a esporotricose.',
    age: 'Enche a tireoide de iodo comum. Com o estoque cheio, ela quase não absorve o iodo-131, radioativo, que escapa de um reator.',
    quem: 'O grande teste foi em 1986. Depois do acidente de Chernobyl, a Polônia deu iodeto a 10,5 milhões de crianças e 7 milhões de adultos.',
    riscos: 'Só protege a tireoide, e só do iodo radioativo: não serve contra outras radiações. Tomado sem orientação, pode desregular a glândula.',
    usos: 'Ajuda a pôr iodo no sal de cozinha em vários países e serve para fazer o iodeto de prata, usado em filmes fotográficos e para semear nuvens.',
    fontes: [wiki('Iodine'), wiki('Potassium iodide'), fonte('Organização Mundial da Saúde: iodeto de potássio em emergência nuclear', 'https://www.who.int/news-room/questions-and-answers/item/use-of-potassium-iodine-for-thyroid-protection-during-nuclear-or-radiological-emergencies')]
  },
  'nitrato-prata': {
    serve: 'Em um bastão, na mão do profissional, cauteriza verrugas, aftas e vasinhos do nariz que sangram.',
    age: 'A prata gruda nas proteínas, coagula o ponto tratado e mata bactérias.',
    quem: 'Em 1881, o obstetra alemão Carl Credé publicou os resultados de pingar nitrato de prata a 2% nos olhos dos recém-nascidos: evitava a cegueira causada pela bactéria da gonorreia. Hoje se usam antibióticos.',
    riscos: 'Queima a pele sã e deixa manchas pretas. Prata em excesso, por muito tempo, deixa a pele azulada para sempre: é a argiria.',
    usos: 'Fotografia, espelhos e testes de laboratório: veja o Contexto Histórico.',
    fontes: [wiki('Silver nitrate'), artigo('a profilaxia de Credé', '10.1186/s13052-021-01186-2')]
  },
  'permanganato-potassio': {
    serve: 'Em solução bem fraca, cor-de-rosa, seca feridas que minam, como as de certos eczemas e micoses. É remédio antigo e está na lista de medicamentos essenciais da OMS.',
    age: 'É oxidante: ataca bactérias e fungos e resseca a pele em volta da ferida.',
    quem: 'No século XIX, o químico londrino Henry Condy fez fortuna com desinfetantes à base dele, os "cristais de Condy".',
    riscos: 'Forte demais, queima a pele, e engolido é tóxico. A diluição tem de seguir a orientação do profissional de saúde.',
    usos: 'Trata água e tira ferro dela: veja o Contexto Histórico.',
    lei: 'A Polícia Federal controla a venda em quantidade, porque ele é desviado para fazer drogas.',
    fontes: [wiki('Potassium permanganate'), F.policiaFederal, wiki('Potassium permanganate (medical use)')]
  },
  'sulfato-bario': {
    serve: 'É contraste de raio X. A pessoa bebe um líquido branco, e o caminho pelo esôfago, estômago e intestino aparece na imagem.',
    age: 'O bário é um átomo pesado, que barra os raios X. E, como o sal quase não se dissolve, atravessa o corpo sem ser absorvido e sai inteiro.',
    quem: 'É usado em exames desde o começo do século XX.',
    riscos: 'O perigo está no bário que se dissolve, que é veneno. Em 2003, no Brasil, um contraste chamado Celobar saiu da fábrica contaminado com carbonato de bário, e pessoas morreram: só em Goiás foram 44 casos suspeitos e nove mortes. O caso mudou o controle da Anvisa sobre os contrastes.',
    usos: 'Fora do hospital, é pigmento branco de tintas e papel e dá peso à lama usada para perfurar poços de petróleo.',
    fontes: [wiki('Barium sulfate'), wiki('Celobar incident'), fonte('PubMed: os casos em Goiás, boletim do CDC (2003)', 'https://pubmed.ncbi.nlm.nih.gov/14586298/')]
  }
};
