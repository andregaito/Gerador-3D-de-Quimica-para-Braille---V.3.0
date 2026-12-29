/** Contexto Bélico: armas químicas, explosivos e materiais com história militar.
 *
 * Só estrutura, história e saúde: nada de preparo, de precursores ou de modo de emprego.
 * Tópicos e parágrafo final em ../categorias.js. */
import { F, wiki } from '../fontes';

export default {
  // Armas Químicas

  cloro: {
    uso: 'Primeiro uso em grande escala em 22 de abril de 1915, perto de Ypres, na Bélgica: o exército alemão soltou cerca de 168 toneladas de cloro dos cilindros contra as trincheiras francesas. Voltou a ser notícia na guerra da Síria, onde a OPAQ apontou o governo sírio por ataques com cloro em 2016, 2017 e 2018.',
    quem: 'O gás foi obtido por Carl Wilhelm Scheele em 1774, e Humphry Davy mostrou em 1810 que era um elemento e lhe deu o nome. O jeito de soltar o gás contra as trincheiras foi desenvolvido pelo químico alemão Fritz Haber, o mesmo da síntese da amônia.',
    efeitos: 'Irrita os olhos, o nariz, a garganta e os pulmões, onde vira ácido clorídrico e ácido hipocloroso e destrói o tecido. Perto de 60 ppm já machuca o pulmão e cerca de 1000 ppm pode matar em poucas respirações.',
    protecao: 'Máscara com filtro resolve, e foi o que surgiu depois de 1915; no primeiro ataque os soldados só tinham panos úmidos e gaze com bicarbonato. Como o cloro é mais pesado que o ar, ele se junta em lugares baixos e fechados: subir e arejar é parte da proteção.',
    usos: 'É um dos produtos mais usados na indústria: trata a água que a gente bebe e a das piscinas, vira água sanitária e consome de 35% a 40% da produção na fabricação do PVC.',
    lei: 'Como o cloro tem muito uso legítimo, ele não está nas listas da Convenção, mas usá-lo como arma é proibido do mesmo jeito.',
    fontes: [wiki('Chlorine'), wiki('Chemical weapons in World War I')]
  },
  fosgenio: {
    uso: 'Entrou na guerra em 1915, pela França, e passou a ser misturado ao cloro. Foram cerca de 36.600 toneladas fabricadas na Primeira Guerra e perto de 85.000 mortes atribuídas a ele, mais do que qualquer outro gás daquela guerra.',
    quem: 'Foi obtido em 1812 pelo químico britânico John Davy, juntando monóxido de carbono e cloro na luz do sol. O nome vem do grego "phos" (luz) e "gennao" (gerar): nascido da luz.',
    efeitos: 'Ataca os alvéolos e enche o pulmão de líquido (edema pulmonar). O pior é a demora: a pessoa pode passar horas se sentindo bem e piorar depois, às vezes tarde demais para tratar.',
    protecao: 'Máscara com filtro químico. Na guerra, o capacete PH britânico, com hexametilenotetramina, passou a ser distribuído em janeiro de 1916 justamente por causa do fosgênio. Em vazamento industrial, quem se expõe fica em observação mesmo sem sintoma.',
    usos: 'É matéria-prima da indústria: em 2013, de 75% a 80% do fosgênio virou isocianatos, para as espumas de poliuretano, e 18% virou policarbonato, o plástico transparente de lentes e capacetes.',
    lei: 'Está na Lista 3 da Convenção: fábricas que produzem mais de 30 toneladas por ano precisam se declarar à OPAQ.',
    fontes: [wiki('Phosgene'), wiki('Chemical weapons in World War I')]
  },
  'gas-mostarda': {
    uso: 'Usado pela primeira vez pelo exército alemão em 12 de julho de 1917, perto de Ypres, contra soldados britânicos e canadenses; os britânicos responderam em novembro, em Cambrai. Depois foi usado pela Itália na Etiópia (1935-1936), pelo Japão na China (1937-1945) e pelo Iraque contra iranianos (1983-1988) e contra os curdos em Halabja, em 1988.',
    quem: 'Foi preparado e descrito pelo químico britânico Frederick Guthrie em 1860, que anotou o efeito irritante. Albert Niemann refez a reação no mesmo ano e registrou as bolhas na pele.',
    efeitos: 'Queima a pele e as vias respiratórias e faz bolhas que demoram semanas para fechar; nos olhos causa conjuntivite e cegueira temporária. É cancerígeno e mutagênico, e um estudo em pessoas expostas achou 122 genes alterados no pulmão 25 anos depois.',
    protecao: 'Não existe antídoto nem remédio preventivo: a proteção é roupa e máscara, e a descontaminação é lavar, limpar e lavar de novo, com água e sabão, e enxaguar os olhos com soro.',
    usos: 'A versão com nitrogênio no lugar do enxofre deu origem ao primeiro quimioterápico. Depois do bombardeio de Bari, em dezembro de 1943, médicos notaram a queda dos glóbulos brancos em quem tinha sido exposto, e daí veio a mecloretamina, usada contra linfomas.',
    lei: 'Está na Lista 1 da Convenção, a dos produtos que quase não têm uso fora da guerra: produzir, estocar e usar é proibido.',
    fontes: [wiki('Mustard gas')]
  },
  cloropicrina: {
    uso: 'Entrou na Primeira Guerra em 1916 e foi usada pelos dois lados. A Alemanha a usava concentrada como lacrimogêneo que dava vômito, para o soldado tirar a máscara e respirar o gás que vinha junto; a Rússia a usava em granadas.',
    quem: 'Foi obtida pelo químico escocês John Stenhouse em 1848, a partir do ácido pícrico.',
    efeitos: 'Entra pelo ar, pela pele e pela boca. Em concentração alta irrita muito os pulmões, os olhos e a pele, e faz vomitar.',
    protecao: 'Máscara que cubra o rosto inteiro. Na agricultura, a proteção é regra de aplicação: zona de segurança em volta da área, aviso aos vizinhos e aplicador treinado.',
    usos: 'Hoje é fumigante de solo, aplicado antes do plantio, e também serve de aviso: entra em pequena quantidade em dedetizações para a pessoa sentir o cheiro e sair. Entre 1920 e 1950 cofres eram carregados com ela contra arrombamento.',
    lei: 'Nos Estados Unidos é agrotóxico de uso restrito, só para aplicador licenciado, com limite de 0,1 ppm em oito horas de trabalho. Como arma, é proibida.',
    fontes: [wiki('Chloropicrin'), wiki('Chemical weapons in World War I')]
  },
  'gas-cs': {
    uso: 'É o gás lacrimogêneo das polícias, usado em controle de multidões, como no cerco de Waco em 1993 e nos protestos de Portland em 2020.',
    quem: 'Foi preparado por Ben Corson e Roger Stoughton no Middlebury College, em Vermont, em 1928; as iniciais dos dois viraram o nome CS. O Reino Unido desenvolveu e testou o gás em Porton Down nos anos 1950 e 1960.',
    efeitos: 'Arde nos olhos, no nariz e na garganta, faz lacrimejar, fecha os olhos sem a pessoa querer, dá tosse, tontura e falta de ar. O efeito forte passa em algumas horas, mas tosse e enjoo podem durar semanas, e exposição grande queima a pele.',
    protecao: 'Sair para o ar livre, lavar os olhos e a pele com água corrente e trocar a roupa: a roupa contaminada expõe quem chega perto, inclusive quem socorre. O pó seco é o mais perigoso de manusear.',
    usos: 'Não tem uso fora do controle de distúrbios e do treinamento militar com máscara.',
    lei: 'A Convenção proíbe usar gases de controle de distúrbios como meio de guerra, mas permite o uso interno pelas polícias: é o caso mais conhecido de uma substância proibida na guerra e liberada na rua.',
    fontes: [wiki('CS gas')]
  },
  lewisita: {
    uso: 'Não chegou a ser usada na Primeira Guerra: a produção começou em Willoughby, Ohio, em 1º de novembro de 1918, dez dias antes do armistício. Os estoques ficaram guardados por décadas e foram destruídos já na vigência da Convenção.',
    quem: 'Foi obtida em 1904 por Julius Nieuwland, durante o doutorado dele, que acabou internado alguns dias por causa do próprio produto. O nome vem de Winford Lee Lewis, o militar e químico que dirigiu o trabalho de 1918.',
    efeitos: 'É vesicante e irritante do pulmão: dói e faz bolhas na hora, diferente da mostarda, que demora. Nos olhos pode cegar, e o arsênio absorvido ataca o fígado.',
    protecao: 'Tem antídoto, o dimercaprol, criado para ela e chamado de "British anti-Lewisite": ele prende o arsênio. Não evita a lesão da pele e dos olhos, que precisa de lavagem e curativo.',
    usos: 'O antídoto virou remédio: o dimercaprol é usado até hoje contra envenenamento por arsênio, mercúrio e outros metais pesados.',
    lei: 'Está na Lista 1 da Convenção. Das 6.747 toneladas declaradas em 1997, 98% já tinham sido destruídas no fim de 2015.',
    fontes: [wiki('Lewisite')]
  },
  'acido-cianidrico': {
    uso: 'O uso mais grave foi fora do campo de batalha: a partir do começo de 1942 a Alemanha nazista matou pessoas com o Zyklon B, cianeto absorvido em grânulos, nas câmaras de gás dos campos de extermínio. Cerca de 1,1 milhão de pessoas foram mortas nas câmaras de Auschwitz-Birkenau, Majdanek e outros campos, a maioria judias.',
    quem: 'O cianeto já era usado como fumigante desde os anos 1880, nos pomares de citros da Califórnia. O Zyklon B em lata selada foi desenvolvido por uma equipe da Degesch, entre eles Walter Heerdt e Bruno Tesch, com pedido de patente em 20 de junho de 1922.',
    efeitos: 'O cianeto gruda na citocromo c oxidase, a enzima do fim da respiração celular: a célula para de produzir energia mesmo com oxigênio no sangue. Cerca de 70 mg inalados podem matar um adulto em dois minutos.',
    protecao: 'Tirar a pessoa do ambiente, remover a roupa e dar oxigênio a 100%. Há antídotos de hospital: a hidroxocobalamina, uma forma de vitamina B12, é a primeira escolha, e existe a dupla mais antiga de nitrito de sódio com tiossulfato de sódio.',
    usos: 'Continua sendo usado na indústria (mineração de ouro, plásticos acrílicos) e, com regras rígidas, na fumigação de navios e armazéns.',
    lei: 'Está na Lista 3 da Convenção. O uso nos campos de extermínio é julgado pelo direito internacional como genocídio, não como uso de arma química.',
    fontes: [wiki('Hydrogen cyanide'), wiki('Zyklon B')]
  },
  'fosforo-branco': {
    uso: 'Granadas de fósforo branco entraram em serviço no exército britânico em 1916 e o produto segue em uso até hoje para cortina de fumaça, iluminação e marcação de alvo: Normandia e Cherbourg em 1944, Vietnã, Malvinas em 1982, Faluja em 2004 e 2005, Líbano em 2006 e Gaza em 2008 e 2009, entre outros.',
    quem: 'O fósforo foi descoberto por Hennig Brand em 1669, e o branco é a forma que ele isolou. O uso militar como fumaça e incendiário é do começo do século XX.',
    efeitos: 'Queima a cerca de 800 °C, gruda na pele e na roupa, é difícil de apagar e faz queimadura profunda, às vezes até o osso; pedaços podem reacender depois do curativo. O fósforo absorvido ataca o fígado, o coração e os rins.',
    protecao: 'Abafar a queimadura com água, pano molhado ou lama para tirar o oxigênio, retirar os fragmentos (eles brilham no escuro), neutralizar o ácido com bicarbonato e depois tratar como queimadura térmica.',
    usos: 'Era o fósforo dos palitos de fósforo, até os operários adoecerem com a necrose da mandíbula, a "phossy jaw". A Finlândia proibiu os palitos com fósforo branco já em 1872, e a Convenção de Berna, de 1906, levou vários países a proibir: Inglaterra em 1910, Estados Unidos em 1912.',
    lei: 'Não é arma química pela Convenção quando usado como fumaça, e usá-lo pelo efeito tóxico seria. O Protocolo III da Convenção sobre Certas Armas Convencionais restringe armas incendiárias perto de população civil.',
    fontes: [wiki('White phosphorus munitions'), wiki('Phosphorus'), wiki('Phossy jaw')]
  },
  'acido-24-d': {
    uso: 'Metade do Agente Laranja, espalhado no Vietnã, no leste do Laos e em parte do Camboja na Operação Ranch Hand, de 1962 a 1971, pelas forças americanas e sul-vietnamitas: de 20 a 21 milhões de galões, que desfolharam cerca de 31 mil km² de floresta e atingiram plantações.',
    quem: 'Foi descrito por Franklin D. Jones em 1944 e chegou ao mercado em 1945, como "Weedone", no fim da Segunda Guerra, quando vários grupos acharam o efeito ao mesmo tempo.',
    efeitos: 'É uma auxina sintética: imita o hormônio de crescimento da planta e faz a erva de folha larga crescer de forma descontrolada até morrer, poupando as gramíneas. Em pessoas, a IARC o classifica no grupo 2B, possivelmente cancerígeno, por evidência limitada.',
    protecao: 'É agrotóxico: equipamento de proteção, respeito ao intervalo de reentrada na área e às faixas de segurança.',
    usos: 'Continua sendo um dos herbicidas mais usados do mundo, em mais de 1.500 produtos; só na agricultura dos Estados Unidos foram cerca de 20 mil toneladas em 2019.',
    lei: 'Não é arma química: é herbicida registrado. O que a Convenção e o Protocolo de 1925 proíbem é usar produto químico como meio de guerra, inclusive contra plantações.',
    fontes: [wiki('2,4-Dichlorophenoxyacetic acid'), wiki('Agent Orange')]
  },
  'acido-245-t': {
    uso: 'A outra metade do Agente Laranja. Os britânicos já o tinham usado na Emergência Malaia, e os Estados Unidos o usaram no Vietnã. O governo vietnamita estima até 4 milhões de pessoas expostas e até 3 milhões com problemas de saúde; a Cruz Vermelha do Vietnã fala em até 1 milhão de pessoas com deficiência. O governo americano contesta esses números.',
    quem: 'Foi desenvolvido no fim dos anos 1940, junto com os outros herbicidas de hormônio vegetal.',
    efeitos: 'Como herbicida, funciona igual ao 2,4-D. O problema é a dioxina TCDD que se forma na fabricação: lotes antigos chegaram a 60 ppm, e o Agente Laranja tinha de 2 a 3 ppm.',
    protecao: 'Saiu de uso: não há mais aplicação a proteger. Onde o solo ficou contaminado, a proteção é não mexer na terra e tratar a área.',
    usos: 'Foi herbicida comum em pasto e beira de estrada até os anos 1970.',
    lei: 'O Departamento de Agricultura dos Estados Unidos barrou o uso em alimentos em 1970, e a EPA encerrou todos os usos americanos em 1985; o Canadá proibiu no mesmo ano, e o comércio internacional é restrito pela Convenção de Roterdã.',
    fontes: [wiki('2,4,5-Trichlorophenoxyacetic acid'), wiki('Agent Orange')]
  },
  'dioxina-tcdd': {
    uso: 'Nunca foi feita de propósito como arma nem como produto: aparece como subproduto da fabricação de certos herbicidas e da queima de material orgânico com cloro. Foi assim que entrou no Agente Laranja.',
    quem: 'Não tem um descobridor célebre: ficou conhecida pelos acidentes. O mais famoso é o de Seveso, na Itália, em 10 de julho de 1976, quando um tanque estourou e espalhou alguns quilos de TCDD; muitos animais morreram e cerca de 200 pessoas tiveram cloracne.',
    efeitos: 'O sinal mais visível é a cloracne, uma erupção na pele que dura anos. É lipossolúvel e se acumula na cadeia alimentar; a IARC a classifica no grupo 1, cancerígena para humanos.',
    protecao: 'Não há antídoto. A proteção é evitar a exposição e controlar a queima de lixo e os processos que a geram. Em 2004 o candidato ucraniano Viktor Yushchenko foi envenenado com TCDD e ficou com cloracne por anos.',
    usos: 'Nenhum, além de amostras puras para pesquisa.',
    lei: 'É poluente orgânico persistente, controlado por acordos ambientais, e não substância das listas da Convenção.',
    fontes: [wiki('2,3,7,8-Tetrachlorodibenzodioxin'), wiki('Agent Orange')]
  },

  // Explosivos e materiais

  'acido-nitrico': {
    uso: 'É a matéria-prima de quase todos os explosivos desde o século XIX: nitroglicerina, dinamite, TNT. Na Primeira Guerra Mundial, o bloqueio naval cortou o salitre do Chile da Alemanha, que só continuou lutando porque aprendeu a fazer ácido nítrico com o nitrogênio do ar.',
    quem: 'Wilhelm Ostwald patenteou em 1902 o jeito de fazê-lo a partir da amônia, com um catalisador de platina, que ainda se usa. Em 1909 ele ganhou o Nobel de Química, justamente pelos estudos sobre catálise.',
    efeitos: 'Queima a pele, que fica amarela, e o vapor ataca os pulmões horas depois.',
    protecao: 'Luvas próprias, óculos e capela. Em respingo, água corrente por pelo menos 15 minutos.',
    usos: 'Mais de três quartos vão para adubo. Também faz náilon e limpa aço: veja o Contexto Histórico.',
    fecho: 'material',
    fontes: [wiki('Nitric acid'), wiki('Ostwald process')]
  },
  hidrazina: {
    uso: 'Na Segunda Guerra Mundial, a Alemanha a pôs no Messerschmitt Me 163, o único avião-foguete a entrar em combate. Depois da guerra, derivados dela abasteceram mísseis que ficavam anos prontos para sair.',
    quem: 'O nome é de Emil Fischer, de 1875. Theodor Curtius obteve um sal dela em 1887, e o holandês Lobry de Bruyn a isolou pura em 1895.',
    efeitos: 'Irrita os olhos e a respiração, machuca o fígado e os nervos e é provável causa de câncer.',
    protecao: 'Quem a manuseia usa roupa fechada, com ar próprio.',
    usos: 'Satélites e sondas: veja o Contexto Energético.',
    fecho: 'material',
    fontes: [wiki('Hydrazine'), wiki('Messerschmitt Me 163 Komet')]
  },
  kevlar: {
    uso: 'Desde os anos 1970 está em coletes à prova de bala e em capacetes de soldados e policiais.',
    quem: 'A química Stephanie Kwolek o criou em 1965, na DuPont, procurando uma fibra leve para pneus. A solução saiu turva e rala, e os colegas quase não quiseram passá-la na máquina.',
    efeitos: 'Não faz mal ao corpo. O que ele faz é espalhar a pancada: a bala para, mas ainda pode deixar um hematoma ou quebrar uma costela.',
    protecao: 'As cadeias retas se prendem umas às outras por ligações de hidrogênio, como um zíper, e o tecido fica cinco vezes mais forte que o aço de mesmo peso.',
    usos: 'Cabos, freios, luvas contra corte, velas de barco e raquetes: veja o Contexto Industrial.',
    lei: 'No Brasil, colete à prova de bala é produto controlado pelo Exército.',
    fecho: 'material',
    fontes: [wiki('Kevlar'), wiki('Stephanie Kwolek'), F.decretoExercito]
  },
  'nylon-66': {
    uso: 'Virou material de guerra em 1942: os Estados Unidos pararam de fazer meias e mandaram todo o náilon para paraquedas, cordas e pneus de avião. Os paraquedas do Dia D eram dele.',
    quem: 'Wallace Carothers e a equipe dele o criaram na DuPont, em 1935. Antes, os paraquedas eram de seda, que vinha do Japão, então inimigo.',
    efeitos: 'Não é tóxico. Queimado, derrete e gruda na pele.',
    protecao: 'Por isso o uniforme de quem lida com fogo não leva náilon comum.',
    usos: 'Meia, escova de dente e linha de pesca: veja o Contexto Industrial. Quando a guerra acabou, filas enormes se formaram para comprar as meias de volta.',
    fecho: 'material',
    fontes: [wiki('Nylon 66'), wiki('Nylon')]
  },
  'nitrato-potassio': {
    uso: 'É o salitre da pólvora negra, criada na China por volta do século IX. Por mil anos, foi ele que moveu canhões e espingardas no mundo todo.',
    quem: 'Alquimistas chineses procuravam um elixir da vida longa e acharam um pó que explodia. A receita passou pelos árabes e chegou à Europa no século XIII.',
    efeitos: 'O sal em si é pouco tóxico. O dano vem da explosão e das queimaduras.',
    protecao: 'Fica longe de calor e de qualquer coisa que queime.',
    usos: 'Adubo, conservação de carnes e fogos de artifício: veja o Contexto Agrícola.',
    fecho: 'material',
    fontes: [wiki('Gunpowder'), wiki('Potassium nitrate')]
  },
  'nitrato-sodio': {
    uso: 'O salitre do Chile alimentou as fábricas de adubo e de explosivos do mundo inteiro. Em 1879, Chile, Peru e Bolívia foram à guerra pelo deserto onde ele estava: é a Guerra do Pacífico, em que a Bolívia perdeu a saída para o mar.',
    quem: 'Formou-se sozinho no deserto do Atacama, um dos lugares mais secos do mundo, onde a chuva não o leva embora.',
    efeitos: 'É pouco tóxico em contato, mas engolido em quantidade atrapalha o transporte de oxigênio pelo sangue.',
    protecao: 'Guarda-se seco, longe de combustíveis, porque alimenta o fogo.',
    usos: 'Adubo, vidro e conservante de carnes: veja o Contexto Agrícola.',
    fecho: 'material',
    fontes: [wiki('Sodium nitrate'), wiki('War of the Pacific')]
  },
  propanona: {
    uso: 'Na Primeira Guerra Mundial, a Inglaterra precisava de acetona para fazer a cordite, a pólvora sem fumaça dos navios. A madeira não dava conta, e faltava munição.',
    quem: 'O químico Chaim Weizmann resolveu o problema em 1915, com uma bactéria que faz acetona a partir de amido. Escolas chegaram a juntar castanhas-da-índia para alimentar as bactérias. Mais tarde, Weizmann foi o primeiro presidente de Israel.',
    efeitos: 'É pouco tóxica. O vapor irrita os olhos e dá tontura, e pega fogo com facilidade.',
    protecao: 'Janela aberta e longe de chama.',
    usos: 'Removedor de esmalte e plásticos: veja o Contexto Industrial.',
    lei: 'No Brasil, a Polícia Federal controla a venda em quantidade.',
    fecho: 'material',
    fontes: [wiki('Acetone'), wiki('Chaim Weizmann'), F.policiaFederal]
  },
  'trifluoreto-cloro': {
    uso: 'A Alemanha nazista o estudou como arma incendiária, com o nome de "N-Stoff", e começou a construir uma fábrica para ele em 1938. A guerra acabou antes, e ele nunca foi usado em combate.',
    quem: 'Otto Ruff e seu colega Krug o obtiveram em 1930, na Alemanha.',
    efeitos: 'Queima a pele e os pulmões e, com a água do corpo, vira ácido fluorídrico.',
    protecao: 'Quase nada o segura: ele ataca areia, vidro e até amianto. Um vazamento de 900 quilos queimou 30 centímetros de concreto e mais 90 de cascalho. Só metais que criam uma película protetora, como o aço e o níquel, aguentam.',
    usos: 'Limpa as câmaras onde se fazem chips: veja o Contexto Industrial.',
    fecho: 'material',
    fontes: [wiki('Chlorine trifluoride'), wiki('Chlorine')]
  },
  tnt: {
    uso: 'Foi o explosivo mais usado nas duas guerras mundiais, em granadas, bombas e minas. A Alemanha o adotou em 1902, e a Inglaterra, em 1907.',
    quem: 'O alemão Julius Wilbrand o fez em 1863 para ser corante amarelo. Só em 1891 se descobriu que explodia: é tão estável que ninguém tinha percebido.',
    efeitos: 'Além da explosão, é tóxico. As operárias inglesas que enchiam bombas ficavam com a pele amarela e eram chamadas de "canárias". Muitas adoeceram do fígado e do sangue.',
    protecao: 'Quem o fabrica hoje usa luvas e respirador, e a água da fábrica, que sai vermelha ou rosa, precisa de tratamento.',
    usos: 'Mineração e demolição. A energia de qualquer explosão, até a de um meteoro, é medida em "toneladas de TNT".',
    lei: 'No Brasil, é produto controlado pelo Exército.',
    fecho: 'material',
    fontes: [wiki('TNT'), wiki('Canary Girls'), F.decretoExercito]
  }
};
