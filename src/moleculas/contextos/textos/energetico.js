/** Contexto Energético: combustíveis e materiais de bateria. Tópicos e parágrafo final em ../categorias.js. */
import { F, wiki } from '../fontes';

export default {
  // Alótropos

  grafite: {
    uso: 'É o polo negativo de quase toda bateria de lítio: há mais grafite que lítio dentro da bateria. Em 1942, no primeiro reator nuclear, em Chicago, blocos de grafite frearam os nêutrons.',
    energia: 'Os átomos de carbono formam camadas, e o lítio se guarda entre elas quando a bateria carrega. Ao descarregar, sai de lá e devolve a energia.',
    impactos: 'O grafite natural vem de minas, e o artificial, do petróleo, com muito calor. Nos dois casos o custo está na fabricação, e não no uso.',
    alternativas: 'Vale a pena: é barato, seguro e dura milhares de cargas. Já se mistura silício a ele, que guarda bem mais lítio, mas incha e se quebra.',
    usos: 'Lápis, lubrificante e eletrodos: veja o Contexto Histórico.',
    fontes: [wiki('Graphite'), wiki('Lithium-ion battery'), wiki('Chicago Pile-1')]
  },

  // Bases inorgânicas

  amonia: {
    uso: 'Na Segunda Guerra Mundial, moveu ônibus na Bélgica. Nos anos 1960, moveu o avião-foguete X-15. Hoje há estaleiros projetando navios a amônia.',
    energia: 'Não tem carbono: queimada direito, vira nitrogênio e água. É também um jeito de carregar hidrogênio, porque fica líquida com muito menos frio e pressão que ele.',
    impactos: 'O escapamento não tem CO₂, mas pode ter óxidos de nitrogênio, que precisam de filtro. Um vazamento é perigoso para pessoas e peixes.',
    alternativas: 'A favor: já existem navios, tanques e portos que sabem lidar com ela. Contra: é tóxica, queima mal, e a amônia de hoje sai do gás natural. Só vale como combustível limpo se for amônia verde, feita com eletricidade renovável.',
    usos: 'Quase toda vira adubo: veja o Contexto Agrícola.',
    fontes: [wiki('Ammonia'), F.haber, wiki('North American X-15')]
  },
  hidrazina: {
    uso: 'Na Segunda Guerra, misturada a metanol, moveu o avião-foguete alemão Messerschmitt Me 163. Hoje corrige a posição de satélites e já freou jipes que pousaram em Marte, como o Curiosity e o Perseverance.',
    energia: 'Não precisa de oxigênio nem de faísca: passa por um metal que acelera a reação e se desfaz em gases muito quentes, que empurram a nave.',
    impactos: 'É tóxica e classificada como provável causa de câncer (grupo 2A). Quem abastece um satélite usa roupa fechada com ar próprio.',
    alternativas: 'A favor: guarda-se por anos no tanque e obedece na hora. Contra: o risco para quem a manuseia encarece tudo. Agências já testam combustíveis "verdes" e motores elétricos, e a troca vale a pena sempre que a missão permite.',
    usos: 'O maior uso é fazer as bolhas das espumas de plástico. Também tira o oxigênio da água de caldeiras e serve para fazer remédios.',
    fontes: [wiki('Hydrazine'), F.iarc]
  },
  'hidroxido-litio': {
    uso: 'É um dos sais que viram o polo positivo das baterias de carro elétrico e de celular com mais alcance.',
    energia: 'O lítio é o metal mais leve que existe. Dentro da bateria, ele vai e volta entre os dois polos, e os elétrons vão pelo fio e fazem o trabalho.',
    impactos: 'Tirar lítio gasta água em regiões secas, como o deserto do Atacama, e abre minas. Uma bateria jogada no lixo comum pode pegar fogo.',
    alternativas: 'A favor: carro elétrico em país de eletricidade limpa, como o Brasil, polui bem menos. Contra: a mineração tem custo para quem mora perto. Vale a pena com reciclagem, e já há baterias de sódio, que é barato e está em toda parte.',
    usos: 'Limpa o ar das naves: veja o Contexto Histórico.',
    lei: 'Pela Lei 12.305, de 2010, quem fabrica e vende pilhas e baterias tem de recebê-las de volta. Leve as usadas a um ponto de coleta.',
    fontes: [wiki('Lithium hydroxide'), wiki('Lithium-ion battery'), F.leiResiduos, wiki('Lithium')]
  },

  // Geometria molecular

  metano: {
    uso: 'É quase 90% do gás natural, que aquece casas, move usinas e abastece carros com GNV. Também é o principal gás do biogás, que sai de aterros, esterco e esgoto.',
    energia: 'De todos os combustíveis com carbono, é o que tem mais hidrogênio para cada carbono. Por isso, para a mesma energia, solta menos CO₂ que o carvão e o petróleo.',
    impactos: 'Queima limpo, quase sem fuligem. Mas, se escapar sem queimar, aquece o planeta mais de 80 vezes mais que o CO₂ em 20 anos: veja o Contexto Ambiental.',
    alternativas: 'A favor: no lugar do carvão ou da lenha, melhora muito o ar. Contra: ainda é fóssil, e os vazamentos comem parte da vantagem. Vale a pena de verdade quando é biometano, feito de lixo e esterco que soltariam metano do mesmo jeito.',
    usos: 'Dele se fazem hidrogênio, amônia e metanol. Líquido, move foguetes novos, como o Starship.',
    fontes: [wiki('Methane'), wiki('Natural gas')]
  },

  // Hidrocarbonetos

  isoctano: {
    uso: 'É a régua da gasolina. Em 1926, nos Estados Unidos, Graham Edgar viu que o motor parava de bater pino quando recebia isoctano. Dali nasceu a escala de octanagem, em que o isoctano vale 100 e o heptano, que bate muito pino, vale zero.',
    energia: 'A cadeia cheia de ramos aguenta ser espremida no motor sem explodir antes da faísca. Combustível que explode na hora errada faz o motor "bater pino" e perde força.',
    impactos: 'Queima como a gasolina: CO₂, um pouco de monóxido de carbono e óxidos de nitrogênio.',
    alternativas: 'Aumentar a octanagem já custou caro à saúde: por décadas se usou chumbo. No Brasil, quem faz isso é o etanol misturado à gasolina, e vale a pena.',
    usos: 'Solvente e padrão de laboratório.',
    fontes: [wiki('2,2,4-Trimethylpentane'), wiki('Octane rating')]
  },
  butano: {
    uso: 'É o combustível do isqueiro. Com o propano, faz o gás de cozinha, que chega a 96% das casas do Brasil.',
    energia: 'Com pouca pressão já fica líquido, e por isso cabe em um isqueiro de plástico. Ao abrir, vira gás e queima.',
    impactos: 'Queima limpo, mas é fóssil. O gás é mais pesado que o ar e, em vazamento, junta-se perto do chão, à espera de uma faísca.',
    alternativas: 'A favor: barato, fácil de guardar e muito melhor que a lenha para a saúde. Contra: é fóssil. Em casa com vazamento, abra as janelas, não acenda nem apague a luz e feche o registro.',
    usos: 'Propelente de aerossóis e matéria-prima de borracha sintética. Respirá-lo para sentir tontura pode parar o coração.',
    lei: 'O gás de cozinha puro quase não tem cheiro. A Resolução ANP 825, de 2020, manda o produtor ou o importador pôr um cheiro forte, para o vazamento ser notado.',
    fontes: [wiki('Butane'), F.glp, F.glpAnp]
  },
  etano: {
    uso: 'É o segundo componente do gás natural. Quase nunca é vendido sozinho para queimar, porque vale mais como matéria-prima.',
    energia: 'Queima e vira CO₂ e água, como os outros alcanos. Deixado no gás natural, aumenta o calor da chama.',
    impactos: 'Queimado, solta CO₂. Vazado, ajuda a formar ozônio perto do chão.',
    alternativas: 'Como combustível, compete com o próprio gás natural. Faz mais sentido usá-lo na indústria, no lugar da nafta do petróleo.',
    usos: 'Vira eteno, e do eteno sai o polietileno das sacolas e garrafas.',
    fontes: [wiki('Ethane')]
  },
  etino: {
    uso: 'É o acetileno do maçarico. No começo do século XX, iluminou ruas, faróis de carros e capacetes de mineiros, em lampiões nos quais a água pingava sobre uma pedra de carbeto.',
    energia: 'A ligação tripla guarda muita energia. Com oxigênio puro, a chama passa de 3 mil graus, a mais quente entre os gases comuns, e corta aço.',
    impactos: 'Queima com fuligem se faltar oxigênio. O maior risco é a explosão: comprimido sozinho, ele se decompõe com violência.',
    alternativas: 'A favor: nenhum gás comum corta aço tão bem. Contra: é caro e perigoso. Muita oficina já usa solda elétrica, laser ou plasma.',
    usos: 'Antes do petróleo barato, era a base da indústria química. Dele nasceu o poliacetileno, o plástico que conduz eletricidade e que também está na lista.',
    fontes: [wiki('Acetylene')]
  },
  metilpropano: {
    uso: 'É o isobutano, irmão do butano, com a cadeia ramificada. Entra no gás de cozinha e em fogareiros de acampamento, porque funciona melhor no frio.',
    energia: 'Queima como o butano, com a mesma quantidade de energia, mas ferve a 12 graus abaixo de zero, e o butano, perto de zero. No frio, isso decide se o fogareiro acende.',
    impactos: 'Como combustível, solta CO₂. Como gás de geladeira, tem vantagem grande sobre os antigos: veja o Contexto Ambiental.',
    alternativas: 'Em geladeiras, vale a pena: gasta menos energia e não ataca a camada de ozônio. O cuidado é que pega fogo, e por isso a quantidade no aparelho é pequena.',
    usos: 'Geladeiras novas, sprays e gasolina de alta octanagem.',
    fontes: [wiki('Isobutane')]
  },
  propano: {
    uso: 'Com o butano, faz o gás de cozinha, o GLP. Nos Estados Unidos aquece casas de campo, e no inverno frio leva vantagem, porque vira gás mesmo a 40 graus abaixo de zero.',
    energia: 'Fica líquido no botijão, sob pressão, e vira gás ao sair. Uma quantidade pequena guarda muita energia.',
    impactos: 'Queima quase sem fumaça, o que protege os pulmões de quem cozinha. É fóssil e solta CO₂.',
    alternativas: 'A favor: trocar a lenha pelo gás evita a fumaça dentro de casa, que adoece sobretudo mulheres e crianças. Contra: é fóssil e pesa no bolso. O fogão elétrico de indução gasta menos energia, onde há luz barata.',
    usos: 'Gás de geladeira que não ataca a camada de ozônio e matéria-prima de plásticos.',
    fontes: [wiki('Propane'), F.glp]
  },
  propino: {
    uso: 'Faz parte do gás MAPP, usado em maçaricos de mão no lugar do acetileno. A Agência Espacial Europeia já o estudou como combustível de foguete.',
    energia: 'Também tem ligação tripla, o que dá uma chama bem quente. E pode ficar líquido no cilindro sem o risco de explodir do acetileno.',
    impactos: 'Queima e vira CO₂ e água. O gás é inflamável e, em lugar fechado, toma o lugar do ar.',
    alternativas: 'Para solda leve, vale a pena: é mais seguro que o acetileno, embora a chama seja um pouco menos quente.',
    usos: 'Peça para montar moléculas maiores, inclusive remédios.',
    fontes: [wiki('Propyne'), wiki('MAPP gas')]
  },

  // Outras inorgânicas

  hidrogenio: {
    uso: 'Encheu balões desde 1783 e dirigíveis de passageiros, até o incêndio do Hindenburg, em 1937. Líquido, moveu os ônibus espaciais. Hoje move alguns ônibus e carros com célula a combustível.',
    energia: 'Queima com oxigênio e só deixa água. Na célula a combustível, os dois se juntam sem chama, e a energia sai direto como eletricidade.',
    impactos: 'No escapamento, nenhum CO₂. O problema é de onde ele vem: quase todo o hidrogênio de hoje sai do gás natural e do carvão, e cada tonelada feita com gás solta de 6 a 9 toneladas de CO₂. Em 2025, menos de 1% era de baixa emissão.',
    alternativas: 'A favor: guarda energia do sol e do vento e serve para aço, adubo e navios, onde bateria não dá conta. Contra: feito de forma limpa ainda é caro, e ele vaza fácil e ocupa muito espaço. Vale a pena quando vem da água com eletricidade renovável, e menos para carros comuns, em que a bateria aproveita melhor a energia.',
    usos: 'Os dois maiores destinos são as refinarias de petróleo e a amônia, para adubo. Também vai para margarina e metais.',
    lei: 'A Lei 14.948, de 2024, criou no Brasil as regras do hidrogênio de baixa emissão de carbono.',
    fontes: [wiki('Hydrogen'), F.leiHidrogenio]
  },

  // Outras orgânicas

  etanol: {
    uso: 'O Brasil criou o Proálcool em 1975, depois da crise do petróleo. Em julho de 1979 saiu o Fiat 147 a álcool, o primeiro carro moderno do mundo vendido para rodar só com etanol, e em 2003 veio o Gol flex, que aceita qualquer mistura com gasolina.',
    energia: 'A cana prende CO₂ do ar com a luz do sol, a levedura transforma o açúcar em álcool, e o motor devolve o CO₂. O carbono dá a volta, em vez de sair do fundo da terra.',
    impactos: 'Contando tudo, da lavoura ao motor, o etanol de cana solta de 61% a 90% menos gases de efeito estufa que a gasolina, conforme o estudo. O peso dele está na terra e na água que a cana ocupa, no adubo e, onde ainda existe, na queimada antes da colheita.',
    alternativas: 'A favor: renovável, já tem posto no país todo e aumenta a octanagem no lugar do chumbo. Contra: rende menos por litro e disputa terra com outros usos. Vale a pena, e melhora com o etanol de segunda geração, feito do bagaço e da palha.',
    usos: 'Bebida, desinfetante e solvente: veja o Contexto Histórico e o Contexto Medicinal.',
    lei: 'No Brasil, a gasolina leva etanol por obrigação desde 1976. Em 2025 a mistura foi a 30% e, em agosto de 2026, subiu para 32% por 180 dias, com uma renovação possível (Resolução CNPE 9, de 2026).',
    fontes: [wiki('Ethanol fuel in Brazil'), F.e32]
  },
  'eter-dimetilico': {
    uso: 'É testado em caminhões a diesel na Suécia, na China e no Japão, e misturado ao gás de cozinha na China.',
    energia: 'Acende só com a compressão do motor, como o diesel. Como não tem ligação entre dois carbonos, quase não faz fuligem.',
    impactos: 'Polui bem menos o ar que o diesel. Se vier de gás ou carvão, solta CO₂; se vier de lixo ou madeira, o saldo é muito melhor.',
    alternativas: 'A favor: limpo no escapamento, e motores a diesel podem ser adaptados. Contra: precisa de tanque sob pressão, e leva menos quilômetros por litro. Ainda depende de alguém fazê-lo barato a partir de resíduos.',
    usos: 'Propelente de sprays de cabelo e spray que congela verrugas.',
    fontes: [wiki('Dimethyl ether')]
  },
  metanol: {
    uso: 'Moveu carros de corrida da Fórmula Indy por mais de 40 anos, até 2006. Hoje começa a mover navios de carga, e no Brasil ajuda a fabricar o biodiesel.',
    energia: 'Queima com menos calor que a gasolina, mas aguenta muita compressão, o que dá potência. A chama é quase invisível de dia, um perigo a mais em acidentes.',
    impactos: 'Polui pouco o ar ao queimar. O perigo é a toxicidade: engolido, cega e mata. Veja o Contexto Medicinal.',
    alternativas: 'A favor: pode ser feito de lixo, de madeira ou até de CO₂ com hidrogênio limpo. Contra: hoje quase todo vem do gás natural e do carvão. Em navio, com equipe treinada, vale a pena. Em carro comum, no Brasil, o etanol é melhor e muito mais seguro.',
    usos: 'Base do formol, do ácido acético e de plásticos.',
    fontes: [wiki('Methanol'), wiki('Methanol fuel')]
  },

  // Óxidos

  'monoxido-carbono': {
    uso: 'Na Segunda Guerra faltou gasolina, e carros no Brasil e na Europa rodaram com gasogênio: um forno atrás do carro queimava carvão com pouco ar, e o motor funcionava com o monóxido de carbono que saía.',
    energia: 'Ainda tem energia para dar: queima com chama azul e vira CO₂. Antes do gás natural, iluminou e aqueceu cidades no gás encanado feito de carvão.',
    impactos: 'É tóxico e não tem cheiro. Por isso o gás encanado antigo fazia tantas vítimas. Veja o Contexto Ambiental.',
    alternativas: 'Como combustível de rua, não vale a pena: o gás natural é mais seguro e rende mais. Dentro da siderúrgica e da fábrica química, continua indispensável.',
    usos: 'Tira o oxigênio do minério de ferro no alto-forno: sem ele não há aço. Com hidrogênio, vira metanol e combustível sintético.',
    fontes: [wiki('Carbon monoxide'), wiki('Wood gas')]
  },
  'peroxido-hidrogenio': {
    uso: 'Bem concentrado, moveu o cinto-foguete de Bell, que fez gente voar por poucos segundos, e o foguete britânico Black Knight. Até hoje gira as bombas do foguete russo Soyuz.',
    energia: 'Ao tocar um metal como a prata, desmancha-se em água e oxigênio e solta tanto calor que a água sai como vapor. É esse jato que empurra.',
    impactos: 'O escapamento é só vapor e oxigênio. O perigo é antes: concentrado, ele queima a pele e pode explodir com sujeira ou metal. Torpedos com ele causaram o naufrágio do submarino russo Kursk, em 2000.',
    alternativas: 'A favor: não é tóxico como a hidrazina e não precisa de frio. Contra: perde força com o tempo e exige limpeza absoluta. Voltou a ser estudado para satélites pequenos.',
    usos: 'Clarear papel e tecido e desinfetar: veja o Contexto Medicinal.',
    fontes: [wiki('Hydrogen peroxide')]
  },
  'tetroxido-dinitrogenio': {
    uso: 'Desde o fim dos anos 1950, foi o oxidante preferido de muitos foguetes dos Estados Unidos e da União Soviética. Serviu às naves Gemini e Apollo, aos ônibus espaciais e ao foguete russo Proton.',
    energia: 'Ele não é o combustível: é quem leva o oxigênio. Quando encosta na hidrazina, os dois pegam fogo sozinhos, sem faísca, e o motor nunca deixa de acender.',
    impactos: 'É tóxico e se separa em dióxido de nitrogênio, o gás marrom que ataca os pulmões. Em 1975, na volta da missão Apollo-Soyuz, uma chave na posição errada deixou o gás entrar na cabine, e os três astronautas passaram cinco dias no hospital.',
    alternativas: 'A favor: não precisa de frio extremo, como o oxigênio líquido, e pode esperar anos no tanque. Contra: é venenoso. Foguetes novos preferem oxigênio líquido com metano ou querosene, e só o usam para manobras no espaço.',
    usos: 'No laboratório, mostra bem um equilíbrio químico: esquentado, escurece, porque vira NO₂; esfriado, clareia.',
    fontes: [wiki('Dinitrogen tetroxide'), wiki('Nitrogen')]
  }
};
