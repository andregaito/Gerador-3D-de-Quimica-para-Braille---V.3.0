/** Contexto Agrícola: agrotóxicos, adubos e corretivos. Tópicos e parágrafo final em ../categorias.js. */
import { F, artigo, fonte, wiki } from '../fontes';

export default {
  // Agrotóxicos

  'acido-245-t': {
    uso: 'Herbicida do fim dos anos 1940, usado em pasto, arroz e beira de estrada até os anos 1970 e 1980.',
    funcao: 'É uma auxina sintética, como o 2,4-D: faz arbustos e ervas de folha larga crescerem sem controle, perderem as folhas e morrerem.',
    impactos: 'O maior problema nem é ele, e sim a dioxina TCDD que se forma na fabricação. Lotes antigos chegaram a 60 partes por milhão, e a TCDD é cancerígena e fica no ambiente por décadas.',
    alternativas: 'Não vale a pena: o risco da dioxina vem junto. Outros herbicidas, como a dicamba e o triclopir, tomaram o lugar dele.',
    usos: 'Fez metade do Agente Laranja: veja o Contexto Bélico.',
    lei: 'Nos Estados Unidos, o uso em alimentos foi barrado em 1970, menos no arroz, e todos os usos acabaram em 1985. O comércio entre países é restrito pela Convenção de Roterdã. Não aparece na lista de autorizados da Anvisa.',
    fontes: [wiki('2,4,5-Trichlorophenoxyacetic acid'), F.anvisaAutorizados]
  },
  'acido-24-d': {
    uso: 'Um dos primeiros herbicidas seletivos. Robert Pokorny publicou a molécula em 1941, o efeito nas ervas foi descrito em 1944, e em 1945 ela chegou às lavouras com o nome Weedone. É usado em trigo, milho, arroz e pastagens, e foi o segundo agrotóxico mais vendido no Brasil em 2022.',
    funcao: 'É uma auxina sintética: imita o hormônio de crescimento da planta. A erva de folha larga cresce sem controle, entorta e morre, enquanto as gramíneas, como o milho, o trigo e o arroz, quase não sofrem.',
    impactos: 'O vento leva parte dele para os vizinhos: é a deriva, que no Rio Grande do Sul atinge as videiras. Alguns tipos são muito tóxicos para peixes. A IARC o classifica como possivelmente cancerígeno (grupo 2B).',
    alternativas: 'A favor: é barato, seletivo e ajuda contra ervas que já resistem ao glifosato. Contra: a deriva estraga videiras, algodão, feijão e café dos vizinhos. Palha no solo e rotação de culturas diminuem a necessidade dele. Perto de cultura sensível, não vale a pena.',
    usos: 'Em dose mínima, é hormônio de laboratório: faz células de planta crescerem em cultura de tecidos. Também foi metade do Agente Laranja: veja o Contexto Bélico.',
    lei: 'Autorizado com restrições desde a reavaliação da Anvisa (RDC 284, de 2019). Na água de beber, o limite é de 30 microgramas por litro. Em agosto de 2026 o Rio Grande do Sul proibiu o uso a menos de 2 km dos vinhedos de Dom Pedrito e Santana do Livramento e a menos de 10 km dos do Chapadão, em Jaguari.',
    fontes: [wiki('2,4-Dichlorophenoxyacetic acid'), F.anvisaReavaliacao, F.maisVendidos, F.daninhas, F.agua, fonte('Sul21: zonas sem 2,4-D no Rio Grande do Sul (2026)', 'https://sul21.com.br/noticias/meio-ambiente/2026/08/governo-do-estado-restringe-24-d-em-areas-de-tres-municipios-gauchos/'), F.daninhasSoja]
  },
  acefato: {
    uso: 'Inseticida organofosforado usado em soja, algodão, batata e outras culturas contra pulgões, lagartas e tripes. Em 2022 foi o quinto agrotóxico mais vendido no Brasil.',
    funcao: 'É sistêmico: a planta o absorve e, por 10 a 15 dias, envenena o inseto que suga a seiva. Ele bloqueia a acetilcolinesterase, a enzima que desliga o sinal dos nervos, e o inseto morre em convulsão.',
    impactos: 'Parte dele vira metamidofós, bem mais tóxico. Na reavaliação, a Anvisa apontou suspeita de câncer, risco para a reprodução e efeito nos nervos de quem se expõe.',
    alternativas: 'A favor: age por vários dias contra insetos sugadores. Contra: põe em risco quem aplica, e parte dele vira um veneno mais forte. No Paraná, lavouras de soja com manejo integrado de pragas, que só pulverizam quando a contagem de insetos passa do limite, cortaram as aplicações de inseticida pela metade. Vale como último recurso, não como rotina.',
    usos: 'Já foi usado contra formigas em casas e jardins, uso que hoje é proibido no Brasil.',
    lei: 'Autorizado com restrições desde 2013 (RDC 45 da Anvisa): não pode em estufa, em aplicação manual ou costal, em jardins nem em culturas como pimentão, tomate de mesa e fumo. Na água de beber, o limite é de 7 microgramas por litro, somado ao metamidofós.',
    fontes: [wiki('Acephate'), fonte('AgroPages: restrições da Anvisa ao acefato (2013)', 'https://news.agropages.com/News/print-10701.htm'), F.mipSoja, F.maisVendidos, F.agua]
  },
  aldrin: {
    uso: 'O nome homenageia o químico alemão Kurt Alder, da reação de Diels-Alder. Foi aplicado no solo e em sementes a partir dos anos 1950, e no Brasil também como formicida e cupinicida.',
    funcao: 'É um inseticida clorado: bloqueia os receptores GABA, que são o freio dos nervos. Sem freio, o inseto entra em convulsão e morre.',
    impactos: 'No solo e no corpo ele vira dieldrin, que demora anos para se desfazer, se acumula na gordura e sobe pela cadeia alimentar. É muito tóxico para peixes, e a IARC classifica aldrin e dieldrin como provavelmente cancerígenos (grupo 2A).',
    alternativas: 'Não vale a pena. A mesma persistência que o fazia durar no solo fez dele um poluente do mundo todo. Hoje fungos, vírus e vespas que atacam as pragas fazem parte do serviço sem deixar esse rastro.',
    usos: 'Protegia madeira e alicerces contra cupins. Esse uso também acabou.',
    lei: 'Proibido na agropecuária brasileira pela Portaria 329, de 2 de setembro de 1985, e nos demais usos em 1998. Faz parte da Convenção de Estocolmo, que bane os poluentes orgânicos persistentes. Na água de beber, o limite é de 0,03 micrograma por litro, um dos mais baixos da norma.',
    fontes: [wiki('Aldrin'), F.cetesbPops, F.iarc, F.agua, F.biocontrole]
  },
  atrazina: {
    uso: 'Criada em 1958 nos laboratórios Geigy, é da família das triazinas. É usada em milho, cana-de-açúcar e sorgo, e foi o terceiro agrotóxico mais vendido no Brasil em 2022.',
    funcao: 'É herbicida: gruda em uma proteína do fotossistema II e corta a passagem de elétrons da fotossíntese. A erva para de fabricar açúcar e morre.',
    impactos: 'Escorre com a chuva e chega à água. Era o pesticida mais encontrado na água potável dos Estados Unidos em 2001 e, em 2026, passou do limite em pontos do rio Tietê. Um estudo de 2010 viu rãs machos ficarem com traços de fêmea, resultado que outros contestam. Em 2025 a IARC a classificou como provavelmente cancerígena (grupo 2A).',
    alternativas: 'A favor: estudos calculam de 1% a 6% mais milho com ela. Contra: contamina a água. A Itália e a Alemanha a proibiram em 1991, e a colheita de milho não caiu. A União Europeia toda a proibiu em 2004. Perto de rios e poços, o balanço pesa contra.',
    usos: 'Também é aplicada em gramados, campos de golfe e plantios de eucalipto e pinus.',
    lei: 'Autorizada no Brasil. A água de beber pode ter no máximo 2 microgramas por litro, somando os produtos em que ela se transforma. O Ministério Público do Trabalho pede na Justiça que ela seja proibida, em um processo de 2023 ainda sem decisão. Em dezembro de 2025, Fiocruz, Idec e outras entidades pediram à Anvisa que a reavalie.',
    fontes: [wiki('Atrazine'), F.iarc, F.agua, F.maisVendidos, F.anvisaAutorizados, fonte('Band: 25 pesticidas no rio Tietê (2026)', 'https://www.band.com.br/agro/noticias/estudo-inedito-aponta-presenca-de-25-tipos-de-pesticidas-no-rio-tiete-202607091614'), fonte('Brasil de Fato: pedido de reavaliação (2025)', 'https://www.brasildefato.com.br/2025/12/27/entidades-pedem-que-anvisa-suspenda-agrotoxicos-apos-novas-descobertas-cientificas/'), fonte('Campanha Permanente Contra os Agrotóxicos: a ação contra a atrazina (2026)', 'https://contraosagrotoxicos.org/anvisa-recorre-ao-stf-para-retirar-da-justica-do-trabalho-acao-que-pede-banimento-da-atrazina/'), artigo('a economia da atrazina (2007)', '10.1179/oeh.2007.13.4.437')]
  },
  carbaril: {
    uso: 'Descoberto e lançado pela Union Carbide em 1958, com o nome Sevin. Nos Estados Unidos foi aprovado para mais de 100 culturas.',
    funcao: 'É um carbamato: bloqueia a acetilcolinesterase, a enzima que desliga o sinal dos nervos. O bloqueio é reversível, ao contrário do que fazem os organofosforados.',
    impactos: 'Mata também abelhas e crustáceos. A fábrica de Bhopal, na Índia, usava isocianato de metila para produzi-lo: o vazamento na noite de 2 para 3 de dezembro de 1984 matou milhares de pessoas e é lembrado como o pior acidente da indústria química.',
    alternativas: 'A favor: não se acumula na gordura como os inseticidas clorados. Contra: mata polinizadores e os inimigos naturais das pragas. O manejo integrado e o controle biológico, que em 2018 já cobria mais de 33 milhões de hectares no Brasil, diminuem a necessidade dele.',
    usos: 'Também é remédio veterinário contra parasitas da pele dos animais.',
    lei: 'Autorizado no Brasil (monografia C03 da Anvisa). Na União Europeia é proibido desde novembro de 2007.',
    fontes: [wiki('Carbaryl'), wiki('Bhopal disaster'), F.anvisaAutorizados, F.biocontrole]
  },
  carbofurano: {
    uso: 'Inseticida granulado, vendido com o nome Furadan. No Brasil era usado em café, banana e cana-de-açúcar, entre outras culturas.',
    funcao: 'As raízes o absorvem e levam para a planta toda, e o inseto que a come se envenena. Bloqueia a acetilcolinesterase, como os outros carbamatos.',
    impactos: 'É um dos carbamatos mais tóxicos: um único grão pode matar uma ave que o confunda com semente. No Quênia foi usado para envenenar leões. No Brasil apareceu também no "chumbinho", raticida clandestino.',
    alternativas: 'Não vale a pena: o risco para quem aplica, para as aves e para a água era grande demais. Na cana, a vespinha Cotesia flavipes controla a broca desde os anos 1970, e contra os vermes de raiz os produtos biológicos já são a maior parte do mercado na soja.',
    usos: 'Nenhum uso permitido no Brasil hoje.',
    lei: 'Proibido pela Anvisa em outubro de 2017 (RDC 185), porque os resíduos em alimentos e na água podiam afetar os nervos e o desenvolvimento humano. Canadá, Estados Unidos e União Europeia também o baniram.',
    fontes: [wiki('Carbofuran'), fonte('Canal Rural: Anvisa proíbe o carbofurano', 'https://www.canalrural.com.br/agricultura/anvisa-proibe-uso-mais-agroquimico-69372/'), F.anvisaExcluidos, F.biocontrole, fonte('Anvisa: chumbinho', 'https://www.gov.br/anvisa/pt-br/acessoainformacao/perguntasfrequentes/agrotoxicos/chumbinho')]
  },
  cloropicrina: {
    uso: 'Depois da Primeira Guerra virou fumigante: é injetada no solo antes do plantio, por exemplo o de morango. Nos Estados Unidos tem registro desde 1975.',
    funcao: 'Espalha-se como gás entre os grãos de terra e mata fungos, insetos e parte dos vermes que atacam as raízes. Muitas vezes vai misturada a outros fumigantes.',
    impactos: 'Some do solo em horas ou dias e não ataca a camada de ozônio, ao contrário do brometo de metila. O risco é para gente: o gás irrita forte os olhos e os pulmões de quem aplica e de quem mora perto.',
    alternativas: 'A favor: limpa solo muito doente e some em dias. Contra: atinge também fungos e micróbios que fazem bem à terra, e exige zona de segurança. Em área pequena, a solarização (cobrir o solo úmido com plástico transparente por um a dois meses de sol forte) faz boa parte do serviço sem veneno.',
    usos: 'Em pequena quantidade serve de alarme, porque o cheiro avisa que há outro gás na dedetização. Também foi arma química: veja o Contexto Bélico.',
    lei: 'Não aparece na lista de agrotóxicos autorizados da Anvisa. Nos Estados Unidos é de uso restrito, só para aplicador licenciado.',
    fontes: [wiki('Chloropicrin'), F.solarizacao, F.anvisaAutorizados]
  },
  clorpirifos: {
    uso: 'Organofosforado lançado pela Dow em 1965. Foi um dos inseticidas mais usados do mundo, em algodão, milho e frutas, e ficou em nono lugar entre os mais vendidos no Brasil em 2022.',
    funcao: 'Dentro do inseto ele vira clorpirifós-oxon, que bloqueia a acetilcolinesterase: o nervo não desliga mais e o inseto morre em convulsão.',
    impactos: 'Viaja longe e dura o bastante para entrar na lista dos poluentes persistentes. Estudos com grávidas ligaram a exposição a bebês com menos peso, atraso motor, falta de atenção e QI mais baixo na infância.',
    alternativas: 'A favor: pega muitas pragas, e nenhum produto sozinho faz tudo o que ele faz. Contra: o risco é para o cérebro das crianças, que ainda está se formando. A União Europeia produz sem ele desde 2020, e inseticidas mais novos, como as diamidas, cobrem parte do serviço. O balanço pesa contra.',
    usos: 'Foi usado contra cupins, baratas, formigas e mosquitos.',
    lei: 'Em maio de 2025 os países da Convenção de Estocolmo o incluíram na lista de poluentes a eliminar. No Brasil, a Portaria 1.727 do Ministério da Agricultura, de dezembro de 2026, marcou o fim: a maior parte dos usos sai dos rótulos até o fim de 2027, e o resto (algumas pragas de algodão, milho, soja, sorgo e trigo e o carrapato do boi) fica proibido a partir de 16 de dezembro de 2031. Na água de beber, o limite é de 30 microgramas por litro.',
    fontes: [wiki('Chlorpyrifos'), fonte('Atlas Público: Portaria SDA/Mapa 1.727/2026', 'https://atlaspublico.com.br/noticias/secretaria-de-defesa-agropecuaria-restringe-usos-do-114218'), fonte('AgriBrasilis: retirada gradual do clorpirifós (2026)', 'https://agribrasilis.com/2026/12/23/retirada-gradual-do-clorpirifos-no-brasil-e-novos-prazos-do-sispa-para-registro-de-agrotoxicos/'), F.maisVendidos, F.agua, fonte('AgriBusiness Global: o futuro do clorpirifós (2025)', 'https://www.agribusinessglobal.com/pt/agrochemicals/insecticides/chlorpyrifos-navigating-the-next-phase-of-a-controversial-molecule/')]
  },
  ddt: {
    uso: 'Foi sintetizado em 1874 por Othmar Zeidler, mas só em 1939 Paul Müller descobriu que matava insetos. Depois de combater o tifo e a malária na Segunda Guerra, foi para as lavouras em 1945 e se espalhou pelo mundo.',
    funcao: 'Mantém abertos os canais de sódio dos nervos do inseto, que disparam sem parar até a morte. Mata por contato e continua ativo por meses.',
    impactos: 'Quase não se dissolve em água e se acumula na gordura, subindo pela cadeia alimentar. O DDE, em que ele se transforma, afina a casca dos ovos e quase acabou com águias e falcões. No solo, metade leva de 22 dias a 30 anos para sumir. A IARC o classifica como provavelmente cancerígeno (grupo 2A).',
    alternativas: 'Na lavoura não vale a pena: controle biológico, manejo integrado e produtos que se desfazem cumprem o papel. Contra a malária a conta é outra: a OMS ainda aceita aplicá-lo nas paredes das casas, onde salva vidas e contamina menos do que no campo.',
    usos: 'O maior uso que resta é esse, contra o mosquito da malária, principalmente na Índia.',
    lei: 'Proibido na agropecuária do Brasil em 1985 e nas campanhas de saúde em 1998. A Lei 11.936, de 2009, proíbe fabricar, importar, vender, guardar e usar DDT no país. A Convenção de Estocolmo só o aceita contra insetos que transmitem doença.',
    fontes: [wiki('DDT'), F.leiDdt, F.cetesbPops, F.iarc, F.biocontrole]
  },
  'dissulfeto-carbono': {
    uso: 'No século XIX e no começo do XX foi fumigante de armazéns, silos, vagões e navios, e também de solo, contra insetos e vermes.',
    funcao: 'Evapora fácil e, por ser mais pesado que o ar, desce entre os grãos e por dentro da terra, matando insetos onde eles se escondem.',
    impactos: 'Faz mal aos nervos e ao coração de quem o respira por muito tempo. Também pega fogo com muita facilidade: 102 °C, a temperatura de um cano de vapor, já bastam para acender o vapor sem chama.',
    alternativas: 'Não vale a pena: grão bem seco, armazém limpo e ar frio soprado nos silos ajudam a segurar os insetos sem esse risco de incêndio e de doença.',
    usos: 'Quase todo vai para a viscose e o celofane: veja o Contexto Industrial.',
    lei: 'Não aparece na lista de agrotóxicos autorizados da Anvisa.',
    fontes: [wiki('Carbon disulfide'), F.anvisaAutorizados, F.graosGuardados]
  },
  diuron: {
    uso: 'Herbicida dos anos 1950, usado no Brasil principalmente em cana-de-açúcar, algodão, café e frutas cítricas.',
    funcao: 'Bloqueia o fotossistema II no lugar onde a plastoquinona se encaixa. Os elétrons param de passar, a planta não faz açúcar e morre.',
    impactos: 'É muito tóxico para algas e plantas aquáticas. Na Austrália, um relatório de 2012 o encontrou 55 vezes acima do padrão em córregos que levam a água dos canaviais até a Grande Barreira de Corais.',
    alternativas: 'A favor: o mesmo produto serve para cana, algodão, café e frutas cítricas. Contra: chega à água com a chuva. A palha deixada no campo pela colheita sem queima segura boa parte das ervas, e a Austrália manda guardar distância dos rios, de até 100 metros na cana. Perto da água, não vale a pena.',
    usos: 'É algicida e, com o nome DCMU, ferramenta de laboratório para estudar a fotossíntese.',
    lei: 'Autorizado no Brasil (monografia D25 da Anvisa). Na água de beber, o limite é de 20 microgramas por litro. A Austrália restringiu o uso em 2012, com períodos do ano sem aplicação na cana.',
    fontes: [wiki('DCMU'), F.anvisaAutorizados, F.agua, fonte('Yale E360: diuron e a Grande Barreira de Corais', 'https://e360.yale.edu/digest/common_herbicide_a_threat_to_great_barrier_reef_report_says'), fonte('APVMA (Austrália): revisão do diuron', 'https://www.apvma.gov.au/chemicals-and-products/chemical-review/listing/diuron'), fonte('Embrapa: a palha da cana e as ervas daninhas (2020)', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1129397/1/BP-153-20-Embrapa-Tabuleiros-Costeiros.pdf')]
  },
  enxofre: {
    uso: 'É um dos defensivos mais antigos que existem: Homero, na Odisseia, já fala em queimar enxofre para purificar a casa. Em pó, protege videiras, morangos e hortaliças do oídio, a doença que cobre a folha de branco.',
    funcao: 'Atrapalha a respiração do fungo e mata ácaros. Também é nutriente: a planta precisa de enxofre para montar os aminoácidos cisteína e metionina.',
    impactos: 'É pouco tóxico para gente, mas irrita os olhos e os pulmões de quem aplica e, em dia muito quente, queima as folhas.',
    alternativas: 'Vale a pena: é barato, aceito na agricultura orgânica e, como ataca o fungo em vários pontos, não cria resistência. Só precisa de dose certa e de dia ameno.',
    usos: 'Vira ácido sulfúrico, borracha vulcanizada e sabonete para a pele: veja o Contexto Histórico.',
    lei: 'Autorizado no Brasil (monografia E04 da Anvisa). Como adubo, precisa de registro no Ministério da Agricultura.',
    fecho: 'agrotoxico',
    fontes: [wiki('Sulfur'), F.anvisaAutorizados, fonte('Universidade da Califórnia: oídio da videira', 'https://ipm.ucanr.edu/agriculture/grape/powdery-mildew/'), fonte('Farm Progress: por que o enxofre continua útil (2017)', 'https://www.farmprogress.com/grapes/even-with-effective-synthetic-alternatives-sulfur-remains-a-relevant-tool-for-controlling-powdery-mildew')]
  },
  eteno: {
    uso: 'Fruta madura solta eteno, e por isso fruta verde amadurece mais depressa fechada em um saco com uma banana madura. Em 1901 Dimitry Neljubov viu que era o eteno do gás de iluminação que entortava as ervilhas, e em 1934 Richard Gane provou, com o gás solto por 28 quilos de maçãs, que a própria fruta o produz.',
    funcao: 'É um hormônio vegetal em forma de gás. Em câmaras fechadas, bananas colhidas verdes recebem o gás por um ou dois dias e amadurecem todas juntas. O etefom, que solta eteno dentro da planta, acelera a maturação da cana e aumenta o açúcar.',
    impactos: 'Não deixa resíduo diferente do que a fruta já produz. O cuidado é com o fogo, porque o gás é inflamável, e com a mistura no transporte: perto de fruta madura, verdura amarela e flor murcha.',
    alternativas: 'Vale a pena: a fruta viaja verde e amadurece por igual perto da venda. Para o efeito contrário existe o 1-MCP, que ocupa o receptor do eteno e segura o amadurecimento.',
    usos: 'É a matéria-prima do polietileno, o plástico das sacolas: veja o Contexto Industrial.',
    lei: 'O etefom e o 1-MCP (1-metilciclopropeno) são autorizados pela Anvisa (monografias E05 e M35).',
    fecho: 'agrotoxico',
    fontes: [wiki('Ethylene as a plant hormone'), fonte('Agência Fapesp: etileno e o açúcar da cana', 'https://agencia.fapesp.br/estudo-desvenda-como-hormonio-aumenta-o-acumulo-de-acucar-na-cana/25072/'), F.anvisaAutorizados, fonte('Plants in Action: um século de pesquisa sobre o etileno', 'https://rseco.org/node/86.html'), wiki('Banana'), fonte('Embrapa: bananas amadurecidas com etileno (2015)', 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1020530/1/Climatizacaodebananas00400112207.pdf')]
  },
  fipronil: {
    uso: 'Desenvolvido pela empresa francesa Rhône-Poulenc entre 1985 e 1987 e vendido desde 1993. No Brasil é usado no solo, em sementes e em iscas para formigas e cupins, em culturas como cana, soja e milho.',
    funcao: 'Bloqueia os receptores que freiam os nervos do inseto (os do GABA e os canais de cloro do glutamato). Sem freio, ele morre de tanta excitação.',
    impactos: 'É altamente tóxico para abelhas. Entre dezembro de 2018 e fevereiro de 2019, apicultores de quatro estados acharam mais de 500 milhões de abelhas mortas, e o fipronil foi o agrotóxico mais encontrado nas colmeias analisadas no Rio Grande do Sul.',
    alternativas: 'No Brasil, cerca de 60% das plantas cultivadas dependem, em algum grau, das abelhas: matá-las dá prejuízo ao próprio agricultor. O maior perigo é a pulverização, que o vento espalha. Pulverizado sobre a lavoura, não vale a pena. Vespas, fungos e manejo integrado cobrem parte do serviço.',
    usos: 'Está em antipulgas e carrapaticidas de cães e gatos, como o Frontline. Em 2017, ovos de 15 países da União Europeia foram recolhidos porque ele tinha sido usado em galinheiros.',
    lei: 'Tem autorização da Anvisa, mas o Ibama suspendeu no fim de 2023 a pulverização sobre as folhas em área total e, em janeiro de 2026, também usos em sementes e no solo de várias culturas, como milho e soja, até terminar a reavaliação. A Justiça Federal deu 360 dias para isso. Na água de beber, o limite é de 1,2 micrograma por litro.',
    fontes: [wiki('Fipronil'), fonte('Ibama: comunicado de janeiro de 2026 sobre o fipronil', 'https://adepara.pa.gov.br/sites/default/files/CADASTRO%20AGROTOXICO/COMUNICADO%20N%C2%BA%2025886596_2026-GABIN.pdf'), fonte('AgriBrasilis: a Justiça e os agrotóxicos que atingem abelhas (2026)', 'https://agribrasilis.com/2026/09/15/trf3-determina-implementacao-integral-de-restricoes-a-imidacloprido-clotianidina-e-tiametoxam-e-fixa-prazo-para-reavaliacao-do-fipronil/'), fonte('Agência Pública: meio bilhão de abelhas mortas', 'https://apublica.org/2019/03/apicultores-brasileiros-encontram-meio-bilhao-de-abelhas-mortas-em-tres-meses/'), F.anvisaAutorizados, F.agua, F.biocontrole, fonte('Notícias Agrícolas: o Ibama suspende a pulverização de fipronil (2024)', 'https://www.noticiasagricolas.com.br/noticia/367244')]
  },
  fosfina: {
    uso: 'É o gás que protege os grãos guardados. Pastilhas próprias soltam o gás dentro do silo fechado ou do porão do navio, sempre com gente treinada.',
    funcao: 'O gás entra em todo canto e mata carunchos, gorgulhos e ovos dentro do grão, porque trava a respiração das células deles.',
    impactos: 'Vira fosfato e não deixa resíduo importante no alimento. Para gente é muito perigosa: no Brasil, o limite no trabalho é de 0,23 parte por milhão, e silo em tratamento só se abre depois de arejado e medido.',
    alternativas: 'A favor: não deixa resíduo importante no grão nem ataca a camada de ozônio. Contra: já há insetos resistentes no Brasil. Grão bem seco e silo limpo e frio ajudam a usar menos. Com vedação e gente treinada, vale a pena.',
    usos: 'Na indústria de chips, leva fósforo para dentro do silício e faz parte de semicondutores.',
    lei: 'Autorizada no Brasil (monografia F20 da Anvisa), só para aplicador preparado, com equipamento e aviso no local.',
    fecho: 'agrotoxico',
    fontes: [wiki('Phosphine'), F.anvisaAutorizados, fonte('Norma Regulamentadora 15, anexo 11 (limites no trabalho)', 'https://www.legisweb.com.br/legislacao/?id=248616'), F.graosGuardados, artigo('insetos de grãos resistentes à fosfina no Brasil (2010)', '10.1590/s1519-566x2010000100014')]
  },
  glifosato: {
    uso: 'Sintetizado em 1950 pelo químico suíço Henry Martin, só virou herbicida quando John E. Franz, da Monsanto, descobriu o efeito, por volta de 1970. É vendido desde 1974, com o nome Roundup, e é o agrotóxico mais vendido no Brasil.',
    funcao: 'Mata quase toda planta: entra pelas folhas e bloqueia a EPSPS, uma das enzimas do caminho que fabrica três aminoácidos (fenilalanina, tirosina e triptofano). Sem eles a planta não faz proteína e seca. Animais não têm essa enzima. As lavouras transgênicas tolerantes a ele recebem o produto sem morrer.',
    impactos: 'No solo, metade leva de 2 a 197 dias para sumir. O surfactante POEA, usado em algumas fórmulas, é mais tóxico para peixes e anfíbios do que o próprio glifosato. Em 2015 a IARC o classificou como provavelmente cancerígeno (grupo 2A); no mesmo ano, a agência europeia EFSA achou o câncer pouco provável. A discussão continua.',
    alternativas: 'A favor: é barato, pega muitas ervas e ajuda a plantar sem revolver o solo. Contra: 12 espécies de erva já resistem a ele no Brasil, o que puxa mais aplicações. Palhada de braquiária, rotação de culturas e capina localizada não o substituem em tudo, mas diminuem a dependência. Vale como uma ferramenta entre outras, não como única saída.',
    usos: 'Também limpa beira de estrada, linha de trem e jardim.',
    lei: 'Autorizado. A Anvisa terminou a reavaliação em 2020 (RDC 441) e o manteve, com restrições. Em dezembro de 2025, Fiocruz, Idec e outras entidades pediram outra. Em setembro de 2026 a Justiça do Trabalho suspendeu novos registros por 90 dias, mas em dezembro encerrou o processo sem julgar o pedido de proibição, e a suspensão caiu. Na água de beber, o limite é de 500 microgramas por litro, somado ao AMPA.',
    fontes: [wiki('Glyphosate'), F.iarc, F.anvisaReavaliacao, F.daninhas, F.maisVendidos, F.agua, fonte('Brasil de Fato: pedido de reavaliação (2025)', 'https://www.brasildefato.com.br/2025/12/27/entidades-pedem-que-anvisa-suspenda-agrotoxicos-apos-novas-descobertas-cientificas/'), fonte('Notícias Agrícolas: fim do processo (2026)', 'https://www.noticiasagricolas.com.br/noticias/agronegocio/432694-vitoria-para-o-produtor-justica-do-trabalho-extingue-acao-que-pedia-o-banimento-do-glifosato-no-brasil.html'), fonte('Campanha Permanente Contra os Agrotóxicos: fim do processo (2026)', 'https://contraosagrotoxicos.org/justica-extingue-acao-contra-glifosato-deixando-saude-e-seguranca-do-trabalhador-em-segundo-plano/')]
  },
  glufosinato: {
    uso: 'É cópia de uma molécula natural: bactérias Streptomyces a fabricam, como descobriram grupos da Alemanha e do Japão nos anos 1960 e 1970. A Hoechst a transformou em herbicida, usado com lavouras transgênicas tolerantes: canola (1995), milho (1997), algodão (2004) e soja (2011).',
    funcao: 'Bloqueia a glutamina sintetase, a enzima que recolhe a amônia dentro da planta. A amônia se acumula, a fotossíntese para e a planta morre.',
    impactos: 'Metade some do solo em 3 a 70 dias, mais rápido do que outros herbicidas. O cuidado maior é com a saúde de quem aplica.',
    alternativas: 'A favor: controla ervas que já resistem ao glifosato. Contra: usado sozinho, repete o mesmo erro e seleciona ervas resistentes a ele. Alternar com palhada, rotação de culturas e capina faz os dois durarem mais.',
    usos: 'Seca a lavoura antes da colheita. Em laboratório, separa as plantas que receberam um gene de resistência: as outras morrem.',
    lei: 'Autorizado no Brasil (monografia G05 da Anvisa), foi o oitavo mais vendido em 2022. Na União Europeia a aprovação venceu em 2018.',
    fontes: [wiki('Glufosinate'), F.anvisaAutorizados, F.maisVendidos, F.daninhas, F.daninhasSoja]
  },
  imidacloprido: {
    uso: 'Inspirado na nicotina, teve a patente pedida em 1986 por uma empresa de Tóquio, a Nihon Tokushu Noyaku Seizo. Chegou aos Estados Unidos em 1994 e virou um dos inseticidas mais usados do mundo, na semente, no solo e na folha.',
    funcao: 'É um neonicotinoide: prende-se aos receptores nicotínicos dos nervos do inseto, que travam e o paralisam. É sistêmico, e a planta inteira fica com ele, até o néctar e o pólen.',
    impactos: 'Doses de 5 a 70 bilionésimos de grama já matam metade das abelhas testadas, e quantidades menores atrapalham a busca de alimento das mamangavas. No solo pode durar de semanas a mais de um ano.',
    alternativas: 'A favor: protege a muda com pouca quantidade e é menos tóxico para gente do que os fosforados antigos. Contra: atinge os polinizadores. Tratar só onde há praga, nunca na florada, e usar controle biológico é o meio-termo.',
    usos: 'Está em antipulgas de cães e gatos e, com a praletrina, no fumacê contra o mosquito da dengue.',
    lei: 'Autorizado no Brasil (monografia I13 da Anvisa). Em 2026, por causa das abelhas, a Justiça Federal deu 180 dias para o Ministério da Agricultura proibir a pulverização por avião em todas as lavouras. Na União Europeia o uso ao ar livre é proibido desde 2018.',
    fontes: [wiki('Imidacloprid'), F.anvisaAutorizados, fonte('AgriBrasilis: a Justiça e os agrotóxicos que atingem abelhas (2026)', 'https://agribrasilis.com/2026/09/15/trf3-determina-implementacao-integral-de-restricoes-a-imidacloprido-clotianidina-e-tiametoxam-e-fixa-prazo-para-reavaliacao-do-fipronil/'), F.fumace, F.biocontrole, fonte('Instrução Normativa Conjunta 1/2014 (inseticidas e a florada do algodão)', 'https://www.gov.br/agricultura/pt-br/assuntos/insumos-agropecuarios/aviacao-agricola/legislacao/10-inc-1-de-31-de-dezembro-de-2014.pdf')]
  },
  lindano: {
    uso: 'Michael Faraday obteve a mistura em 1825; em 1912 Teunis van der Linden isolou o isômero que leva o nome dele, e em 1942 a empresa ICI mostrou que era ele o inseticida. No Brasil a mistura, o HCH, ficou conhecida como "pó de broca".',
    funcao: 'É um inseticida clorado: ataca o sistema nervoso do inseto, que morre em convulsão. Foi usado em sementes, solo, madeira e gado.',
    impactos: 'Só 14% a 15% da mistura é lindano: o resto virava lixo tóxico. Na Cidade dos Meninos, em Duque de Caxias (RJ), cerca de 400 toneladas ficaram abandonadas nos anos 1960, e a contaminação atinge moradores até hoje. A IARC o classifica como cancerígeno para humanos (grupo 1).',
    alternativas: 'Não vale a pena: dura demais, se acumula no corpo e causa câncer, e existem substitutos para todos os usos.',
    usos: 'Foi remédio contra piolho e sarna; onde ainda é permitido, é a última opção.',
    lei: 'Proibido na agropecuária do Brasil em 1985 e excluído pela Anvisa em 2006 (RDC 165). Entrou na Convenção de Estocolmo em 2009. Na água de beber, o limite é de 2 microgramas por litro.',
    fontes: [wiki('Lindane'), fonte('Mongabay: a história da Cidade dos Meninos', 'https://news.mongabay.com/2021/10/poisoned-city-the-story-of-brazils-forgotten-environmental-disaster/'), F.cetesbPops, F.anvisaExcluidos, F.agua]
  },
  malationa: {
    uso: 'Organofosforado patenteado pela American Cyanamid em 1951. Em 1981 foi pulverizado na Califórnia para salvar os pomares da mosca-das-frutas, e segue em uso em frutas, hortaliças e grãos guardados.',
    funcao: 'O inseto a transforma em malaoxon, 61 vezes mais tóxico, que bloqueia a acetilcolinesterase e trava os nervos.',
    impactos: 'É dos organofosforados menos tóxicos para mamíferos, mas mata insetos úteis junto com a praga. A IARC a classifica como provavelmente cancerígena (grupo 2A).',
    alternativas: 'A favor: é menos perigosa para gente do que as parentes. Contra: atinge abelhas e outros insetos. Contra a mosca-das-frutas há saída sem veneno: em Juazeiro (BA), a biofábrica Moscamed cria milhões de machos estéreis, que cruzam sem deixar filhotes.',
    usos: 'Foi usada em campanhas contra mosquitos e, em loção, contra piolhos.',
    lei: 'Autorizada no Brasil (monografia M01 da Anvisa). Na água de beber, o limite é de 60 microgramas por litro.',
    fontes: [wiki('Malathion'), fonte('Pesquisa Fapesp: a biofábrica Moscamed', 'https://revistapesquisa.fapesp.br/biofabrica-no-sertao/'), F.iarc, F.anvisaAutorizados, F.agua]
  },
  nicotina: {
    uso: 'O extrato de tabaco já era usado contra insetos por volta de 1690. Entre 1915 e 1992 os Estados Unidos venderam o "Black Leaf 40", inseticida de nicotina.',
    funcao: 'É a defesa natural do tabaco contra quem o come. Imita a acetilcolina e trava os receptores nicotínicos dos nervos: o inseto paralisa e morre.',
    impactos: 'É muito tóxica para gente, inclusive pela pele. Em 2007, em Arapiraca (AL), 107 pessoas que colhiam fumo tiveram a doença da folha verde: tontura, fraqueza, vômito e dor de cabeça.',
    alternativas: 'Não vale a pena. Uma ficha do Ministério da Agricultura ainda traz a calda de fumo caseira, mas ser natural não a torna segura. A mesma ficha mostra um caminho sem veneno: plantar coentro, erva-doce ou salsa, que atraem joaninhas, grandes comedoras de pulgão.',
    usos: 'Serviu de modelo para os neonicotinoides, como o imidacloprido. Em gomas e adesivos, ajuda a parar de fumar: veja o Contexto Medicinal.',
    lei: 'A União Europeia proibiu os inseticidas de nicotina em 2009 e os Estados Unidos em 2014. Não aparece na lista de agrotóxicos autorizados da Anvisa.',
    fontes: [wiki('Nicotine'), fonte('Cadernos de Saúde Pública: doença da folha verde do tabaco em Arapiraca', 'https://www.scielo.br/j/csp/a/gptQH8y8NVRyMpCMyPZcvnn/?lang=en'), F.anvisaAutorizados, fonte('Ministério da Agricultura: controle do pulgão', 'https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/organicos/fichas-agroecologicas/arquivos-sanidade-vegetal/21-controle-de-pulgao-1.pdf')]
  },
  paraquat: {
    uso: 'Foi obtido em 1882 por Hugo Weidel e M. Russo, mas só em 1955 a empresa inglesa ICI viu que matava plantas. Vendido desde 1962 como Gramoxone, servia no Brasil para limpar a área antes do plantio e secar a soja antes da colheita.',
    funcao: 'Rouba elétrons da fotossíntese e os entrega ao oxigênio, formando radicais que destroem as células. A planta atingida seca em poucos dias.',
    impactos: 'É extremamente tóxico para gente: ataca os pulmões, os rins e o fígado. Estudos ligam o uso no trabalho à doença de Parkinson; uma revisão de 2021 diz que a causa ainda não está provada.',
    alternativas: 'Não vale a pena: o ganho era rapidez e preço, e o risco era a vida de quem aplica. O plantio direto continua sem ele, com palhada, rotação de culturas e outros herbicidas.',
    usos: 'Com o nome de metil viologênio, é indicador de reações de oxirredução desde 1932, porque muda de cor quando ganha um elétron.',
    lei: 'Banido no Brasil desde 22 de setembro de 2020, por decisão da Anvisa (RDC 177, de 2017), ligada à doença de Parkinson. A União Europeia o proíbe desde 2007 e a China desde 2017.',
    fontes: [wiki('Paraquat'), F.anvisaReavaliacao, fonte('Governo de Goiás: Anvisa confirma a proibição do paraquate', 'https://goias.gov.br/?p=322745'), F.daninhasSoja]
  },
  parationa: {
    uso: 'Criada nos anos 1940 por Gerhard Schrader, da empresa alemã IG Farben. Depois da guerra foi usada no mundo todo em algodão, arroz e frutas.',
    funcao: 'O corpo do inseto troca o enxofre da molécula por oxigênio e forma o paraoxon, que bloqueia de vez a acetilcolinesterase: o nervo não desliga mais.',
    impactos: 'Funciona do mesmo jeito em gente. A OMS a põe na classe Ia, a dos extremamente perigosos, e ela intoxicou muitos trabalhadores rurais. A IARC a classifica como possivelmente cancerígena (grupo 2B).',
    alternativas: 'Não vale a pena: mata a praga, as abelhas, os pássaros e os peixes, e põe em risco quem aplica. O manejo integrado, que só pulveriza quando a praga passa do limite, e produtos menos tóxicos tomaram o lugar dela.',
    usos: 'Nenhum uso permitido no Brasil hoje.',
    lei: 'Parationa e parationa-metílica estão na lista de excluídos da Anvisa; a segunda foi banida em 2015 (RDC 56). A União Europeia retirou a autorização em 2001.',
    fontes: [wiki('Parathion'), F.anvisaExcluidos, F.anvisaReavaliacao, F.iarc, F.mipSoja]
  },
  'sulfato-cobre': {
    uso: 'Na região de Bordeaux, na França, os vinhateiros borrifavam cobre e cal nas videiras da beira da estrada para ninguém comer as uvas. O botânico Pierre-Marie-Alexis Millardet notou que só essas escapavam do míldio e publicou a receita em 1885: nasceu a calda bordalesa.',
    funcao: 'O íon Cu²⁺ estraga as enzimas dos esporos de fungos e não os deixa germinar. Por isso a calda previne, mas não cura folha já doente.',
    impactos: 'O cobre não se desfaz: aplicado ano após ano, ele se acumula no solo e prejudica minhocas, e na água faz mal aos peixes.',
    alternativas: 'A favor: funciona há mais de cem anos e é aceito na agricultura orgânica, com limite de cobre por ano. Contra: o cobre que fica na terra. Variedades resistentes, alerta de doença pelo clima e fosfitos ajudam a aplicar menos. Vale a pena com moderação.',
    usos: 'Controla algas em lagos, dá os cristais azuis das feiras de ciências e entra nos testes de açúcar e de proteína: veja o Contexto Histórico.',
    lei: 'Os compostos de cobre são autorizados pela Anvisa (monografia C55). Na água de beber, o limite é de 2 miligramas de cobre por litro.',
    fecho: 'agrotoxico',
    fontes: [F.bordalesa, wiki('Copper(II) sulfate'), F.anvisaAutorizados, F.agua, fonte('Ministério da Agricultura: calda bordalesa', 'https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/organicos/fichas-agroecologicas/arquivos-sanidade-vegetal/1-calda-bordalesa-1.pdf'), fonte('Embrapa: menos cobre contra o míldio da videira (2019)', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1115614/1/CircTec146.pdf')]
  },
  trifluralina: {
    uso: 'Herbicida dos laboratórios Lilly, vendido desde 1964. É aplicado no solo antes do plantio de soja, algodão, cana, girassol, amendoim e hortaliças.',
    funcao: 'Impede a montagem dos microtúbulos, os fios que separam os cromossomos. A raiz da erva que está nascendo não consegue dividir as células e para de crescer.',
    impactos: 'Metade leva cerca de 180 dias para sumir do solo. É muito tóxica para peixes: de 10 a 40 microgramas por litro matam metade das trutas testadas.',
    alternativas: 'A favor: pega a erva ainda na germinação, antes de ela disputar água e luz com a lavoura. Contra: ameaça a vida da água. Palhada e rotação de culturas fazem parte desse papel. Longe dos rios e em rodízio com outros métodos, ainda tem lugar.',
    usos: 'Já foi estudada em pomada contra a leishmaniose, porque atrapalha a divisão do parasita.',
    lei: 'Autorizada no Brasil (monografia T24 da Anvisa). Na água de beber, o limite é de 20 microgramas por litro. Na União Europeia é proibida desde 2008.',
    fontes: [wiki('Trifluralin'), F.anvisaAutorizados, F.agua, F.daninhas]
  },

  // Adubos e corretivos

  'acido-formico': {
    uso: 'Na Europa é aplicado há décadas na silagem, o capim picado e guardado para alimentar o gado no inverno. Em 2009, 30% do ácido fórmico do mundo foi para ração e silagem.',
    funcao: 'Baixa o pH e segura as bactérias que estragariam o alimento, deixando a fermentação láctica trabalhar. Nas colmeias, o vapor dele mata o ácaro Varroa, que ataca as abelhas.',
    impactos: 'Desfaz-se rápido no ambiente. O risco é de quem manuseia: concentrado, queima a pele e os olhos e irrita os pulmões.',
    alternativas: 'Vale a pena onde o gado depende da silagem no inverno. Bactérias lácticas aplicadas no capim fazem papel parecido e são o aditivo mais comum. No Brasil, as abelhas africanizadas resistem bem à Varroa, e um estudo da USP concluiu que elas não precisam de tratamento.',
    usos: 'Curtir couro, fixar corante e coagular látex.',
    fecho: 'fertilizante',
    fontes: [wiki('Formic acid'), fonte('USP: abelhas do Brasil não precisam de tratamento contra Varroa', 'https://repositorio.usp.br/item/002878981'), fonte('Revista Brasileira de Zootecnia: micróbios e aditivos da silagem (2010)', 'https://www.scielo.br/j/rbz/a/ynGDVy5rLyTQPPWMjHssmDM/')]
  },
  'acido-fosforico': {
    uso: 'Em 1842 o inglês John Bennet Lawes patenteou o tratamento de ossos e rocha com ácido sulfúrico e abriu a primeira fábrica de superfosfato. Hoje a maior parte do ácido fosfórico vira adubo, como o superfosfato triplo.',
    funcao: 'É o caminho para levar fósforo à planta, que o usa no DNA, no ATP (a moeda de energia da célula) e no crescimento das raízes.',
    impactos: 'Cada tonelada de ácido deixa cerca de 5 toneladas de fosfogesso, resíduo com traços de urânio e rádio que fica em pilhas enormes. No campo, o fósforo que escorre alimenta algas demais em rios e lagos: é a eutrofização.',
    alternativas: 'Vale a pena, porque nada substitui o fósforo na vida. Mas a rocha fosfática é finita: análise do solo, esterco e bactérias como as do BiomaPhos, da Embrapa, que soltam o fósforo preso na terra, ajudam a usar menos.',
    usos: 'Refrigerante de cola, removedor de ferrugem e tratamento de metais: veja o Contexto Histórico.',
    fecho: 'fertilizante',
    fontes: [wiki('Superphosphate'), wiki('Phosphogypsum'), F.eutrofizacao, F.biomaphos]
  },
  'acido-fosforoso': {
    uso: 'Na lavoura entram os sais dele, os fosfitos, pulverizados na folha. No Brasil são usados, por exemplo, contra o míldio da videira.',
    funcao: 'Agem por dois caminhos: atrapalham o crescimento do míldio e de parentes dele e acordam as defesas da planta, que engrossa a parede com lignina e fabrica substâncias contra o invasor.',
    impactos: 'O ácido puro queima a pele e os olhos. Os fosfitos parecem adubo, mas a planta não aproveita o fósforo deles como aproveita o do fosfato, e usá-los no lugar da adubação deixa a lavoura com fome.',
    alternativas: 'A favor: ajudam a diminuir o cobre e outros fungicidas. Contra: sozinhos não bastam em ano de muita doença. Vale como parte do manejo, junto com poda, ventilação e variedades resistentes.',
    usos: 'Fabricação de estabilizante de PVC, de fibras sintéticas e de produtos para tratar água.',
    fecho: 'fertilizante',
    fontes: [fonte('Embrapa: fosfitos contra o míldio da videira', 'https://ainfo.cnptia.embrapa.br/digital/bitstream/item/82817/1/FOSFITO.pdf'), wiki('Phosphorous acid')]
  },
  amonia: {
    uso: 'O processo Haber-Bosch, que tira nitrogênio do ar, saiu do laboratório em 1909 e começou a produzir em Oppau, na Alemanha, em 1913. Hoje os adubos feitos com essa amônia ajudam a alimentar pelo menos 2 bilhões de pessoas.',
    funcao: 'Leva à planta o nitrogênio das proteínas, do DNA e da clorofila. O ar tem 78% de N₂, mas a planta não consegue usá-lo assim: precisa dele como amônio ou nitrato.',
    impactos: 'A fabricação gasta cerca de 2% da energia do mundo e solta 450 milhões de toneladas de CO₂ por ano. O que a planta não aproveita vai para a água e para o ar. O gás é tóxico e irrita forte os olhos e os pulmões.',
    alternativas: 'Vale a pena: sem ela faltaria comida. O que dá para mudar é o jeito de fazer, com hidrogênio tirado da água por energia renovável (a amônia verde), e, na soja e no feijão, usar as bactérias que tiram o nitrogênio do ar de graça.',
    usos: 'Refrigeração, produtos de limpeza, plásticos e explosivos: veja o Contexto Histórico.',
    fecho: 'fertilizante',
    fontes: [F.haber, F.fixacaoNitrogenio, wiki('Ammonia'), F.amoniaAie]
  },
  amonio: {
    uso: 'Está em adubos como o sulfato de amônio e o nitrato de amônio, e é também em amônio que a ureia se transforma no solo.',
    funcao: 'Tem carga positiva, e a argila e o húmus, de carga negativa, o seguram: a chuva o leva menos do que leva o nitrato. A raiz o absorve direto, ou bactérias do solo o transformam em nitrato, a nitrificação.',
    impactos: 'Essa transformação acidifica o solo e solta um pouco de óxido nitroso, gás de efeito estufa 265 vezes mais forte que o CO₂.',
    alternativas: 'Vale a pena com calcário para corrigir a acidez e na dose que a planta consegue usar. Plantar soja, feijão e outras leguminosas em rodízio também põe nitrogênio na terra, com a ajuda de bactérias.',
    usos: 'O nitrato de amônio também é explosivo de mineração. Em 4 de agosto de 2020, 2.750 toneladas mal guardadas explodiram no porto de Beirute, no Líbano.',
    lei: 'O nitrato de amônio é controlado pelo Exército no Brasil: fabricar, transportar e vender depende de licença.',
    fecho: 'fertilizante',
    fontes: [wiki('Ammonium'), F.nitratoAmonio, F.oxidoNitrosoSolo, F.calagem, F.eutrofizacao, F.fixacaoNitrogenio]
  },
  'carbonato-calcio': {
    uso: 'É o calcário da calagem. Corrigir a terra ácida com calcário foi um dos passos que abriram o Cerrado, considerado pobre para plantar, à agricultura.',
    funcao: 'Aumenta o pH, prende o alumínio que envenena as raízes e fornece cálcio e, quando é dolomítico, magnésio. Com menos acidez, a planta também aproveita melhor o fósforo.',
    impactos: 'É pouco tóxico. O impacto está na mineração, que muda a paisagem, e na facilidade que ele deu para o avanço da lavoura sobre o Cerrado.',
    alternativas: 'Vale a pena: corrigir a terra ácida aumenta a colheita. O jeito certo é analisar o solo, espalhar por igual e misturar bem fundo, de preferência a mais de 20 cm, antes de plantar. Em solo que já está bom, não precisa.',
    usos: 'Cimento, giz, cascas de ovo e conchas: veja o Contexto Histórico.',
    fecho: 'fertilizante',
    fontes: [F.calagem, wiki('Calcium carbonate'), fonte('Embrapa Cerrados: contribuições', 'https://embrapa.br/documents/10180/45139359/Encarte+Embrapa+Cerrados/bffea081-620a-c454-051e-e5f37921b44d')]
  },
  'cloreto-potassio': {
    uso: 'Quase todo o potássio dos adubos vem dele, tirado de minas de sal deixadas por mares que secaram. O Canadá é o maior produtor. No Brasil a única mina fica em Sergipe, no complexo Taquari-Vassouras, e mais de 95% do que se usa é importado.',
    funcao: 'É o K do NPK. O potássio controla a água da planta, abre e fecha os poros das folhas e leva o açúcar para os frutos e as raízes.',
    impactos: 'Em excesso, salga o solo e queima a raiz das mudas. Na mina, a sobra de sal precisa de cuidado para não chegar aos rios.',
    alternativas: 'Vale a pena: não há planta sem potássio. Para depender menos de fora, dá para devolver ao solo a vinhaça, o caldo que sobra da fabricação do álcool. Ela é rica em potássio e já aduba os canaviais, mas em excesso pode contaminar o solo e a água do subsolo.',
    usos: 'Sal de cozinha com menos sódio e remédio para falta de potássio: veja o Contexto Medicinal.',
    fecho: 'fertilizante',
    fontes: [wiki('Potassium chloride'), F.potassioAnm, artigo('vinhaça da cana (2017)', '10.1080/07388551.2017.1304356'), fonte('Agência FAPESP: potássio da vinhaça', 'https://agencia.fapesp.br/cientistas-usam-cinzas-geradas-pela-queima-do-bagaco-da-cana-para-recuperar-nutrientes-da-vinhaca/52577')]
  },
  fosfato: {
    uso: 'É a forma de fósforo que a planta absorve, o P do adubo NPK. Vem de rochas fosfáticas: a China é a maior produtora, e o Marrocos tem as maiores reservas conhecidas.',
    funcao: 'Entra no DNA, nas membranas das células e no ATP, a molécula que guarda energia. Sem fósforo a raiz não cresce e a planta demora a florir.',
    impactos: 'Em lagos e represas é ele que costuma limitar as algas: quando chega demais, com adubo e esgoto, elas cobrem a água, morrem, apodrecem e gastam o oxigênio dos peixes.',
    alternativas: 'Não existe substituto. Dá para gastar menos com análise do solo, faixa de mata perto do rio, esterco e bactérias que soltam o fósforo preso na terra; o milho com BiomaPhos rendeu de 7 a 10 sacas a mais por hectare.',
    usos: 'Ossos e dentes, detergentes, refrigerantes e o tampão que segura o pH do sangue: veja o Contexto Ambiental.',
    fecho: 'fertilizante',
    fontes: [wiki('Phosphate'), F.eutrofizacao, F.biomaphos]
  },
  nitrogenio: {
    uso: 'As leguminosas adubam a terra desde a Antiguidade, mas o motivo só foi entendido nos anos 1880, quando Hermann Hellriegel e Hermann Wilfarth mostraram que bactérias das raízes tiram o nitrogênio do ar.',
    funcao: 'A ligação tripla do N₂ é tão forte que a planta não consegue quebrá-la. As bactérias rizóbio, em nódulos na raiz, fazem isso com a enzima nitrogenase e entregam amônia à planta em troca de açúcar.',
    impactos: 'Fixar nitrogênio com bactéria não gasta gás natural, não solta CO₂ e deixa o solo mais rico para a próxima lavoura.',
    alternativas: 'Aqui a alternativa ao adubo químico é ele mesmo, e vale a pena. Em 1963 a agrônoma Johanna Döbereiner convenceu o Brasil a plantar soja com bactérias em vez de adubo nitrogenado. Em 2024, a economia foi estimada em 25 bilhões de dólares. Em 2025, a pesquisadora Mariangela Hungria, da Embrapa, ganhou o Prêmio Mundial da Alimentação pelo trabalho com insumos biológicos como esse.',
    usos: 'Embalagem de salgadinho, congelamento e solda: veja o Contexto Histórico.',
    lei: 'O inoculante, o produto com as bactérias que se mistura à semente, precisa de registro no Ministério da Agricultura.',
    fecho: 'fertilizante',
    fontes: [wiki('Nitrogen fixation'), F.fixacaoNitrogenio, F.leiFertilizantes, F.fixacaoEconomia]
  },
  'hidroxido-calcio': {
    uso: 'É a cal hidratada. Em 1885 entrou na calda bordalesa, com sulfato de cobre, contra o míldio das videiras francesas. Água de cal também é borrifada em árvores frutíferas no inverno, contra um fungo que fere os galhos.',
    funcao: 'Na calda, neutraliza a acidez do cobre, que queimaria as folhas. No solo, corrige a acidez depressa, porque se dissolve mais que o calcário.',
    impactos: 'É corrosiva: queima a pele, os olhos e os pulmões de quem mexe sem proteção. Em excesso, sobe demais o pH e a planta deixa de aproveitar nutrientes como o ferro.',
    alternativas: 'Para corrigir o solo, o calcário é mais seguro e o efeito dura mais. A cal vale quando é preciso efeito rápido ou na calda bordalesa.',
    usos: 'Argamassa, pintura de cal, tratamento de água e tratamento de canal no dentista: veja o Contexto Histórico.',
    fecho: 'fertilizante',
    fontes: [wiki('Calcium hydroxide'), F.bordalesa, F.calagem]
  },
  nitrato: {
    uso: 'É a principal forma de nitrogênio para muitas plantas. Está nos salitres de sódio e de potássio e no nitrato de amônio, e o solo também o produz a partir de esterco e ureia.',
    funcao: 'Dentro da planta o nitrato vira amônio e depois aminoácidos, proteínas e clorofila. Folhas como o espinafre e a rúcula guardam bastante dele.',
    impactos: 'Tem carga negativa e a terra não o segura: a chuva o leva para poços e rios. Na água de bebê pode causar a metemoglobinemia, a "síndrome do bebê azul", em que o sangue leva menos oxigênio. No mar, alimenta algas que deixam zonas mortas, como a do Golfo do México.',
    alternativas: 'Vale a pena na dose certa e na hora certa, com a planta já crescendo. Cobrir o solo entre uma safra e outra e manter mata na beira do rio seguram o que sobra.',
    usos: 'Conserva de carnes e fogos de artifício. Veja também o Contexto Ambiental.',
    lei: 'Na água de beber, o limite é de 10 miligramas por litro, contados como nitrogênio.',
    fecho: 'fertilizante',
    fontes: [wiki('Nitrate'), F.eutrofizacao, F.agua, F.nitratoSaude]
  },
  'nitrato-potassio': {
    uso: 'Antes de ser adubo foi pólvora: o salitre era raspado de cavernas e juntado em montes de esterco. Hoje é vendido como NPK 13-0-44 para estufas, frutas e hortaliças.',
    funcao: 'Dá dois nutrientes de uma vez, nitrogênio e potássio, e se dissolve bem, o que é ideal para a água do gotejamento.',
    impactos: 'Como todo nitrato, o que sobra desce para a água dos poços. Beber água com nitrato demais faz mal, sobretudo a bebês. É também produto que alimenta o fogo: não se guarda perto de combustível.',
    alternativas: 'Juntar ureia e cloreto de potássio sai mais barato, mas o cloreto leva cloro. O nitrato custa mais e vale a pena em frutas, flores e hortaliças que não toleram cloro.',
    usos: 'Conserva de carnes (aditivo E252), creme dental para dentes sensíveis e sal derretido em usinas solares. Foi a base da pólvora: veja o Contexto Bélico.',
    fecho: 'fertilizante',
    fontes: [wiki('Potassium nitrate'), F.fertirrigacao, F.nitratoPocos, fonte('Agrolink: nitrato de potássio', 'https://www.agrolink.com.br/fertilizantes/adubacao-mineral/nitrato-de-potassio---caracteristicas-e-manejo-do-adubo_495495.html')]
  },
  'nitrato-sodio': {
    uso: 'É o salitre do Chile, tirado do deserto do Atacama. A exploração comercial começou em 1831, e as jazidas foram um dos motivos da Guerra do Pacífico (1879 a 1884), em que o Chile tomou terras da Bolívia e do Peru.',
    funcao: 'Fornece nitrogênio que se dissolve na hora, pronto para a raiz absorver, sem acidificar o solo.',
    impactos: 'O nitrato que sobra desce para a água dos poços, e beber água com nitrato demais faz mal, sobretudo a bebês. O sódio, em excesso, desmancha a estrutura da terra, que passa a deixar entrar menos água e menos ar.',
    alternativas: 'Os adubos feitos com amônia do processo Haber-Bosch tomaram o lugar dele nos anos 1940. Como eles dão o mesmo nitrogênio sem o sódio, hoje raramente vale a pena.',
    usos: 'Conserva carnes curadas (é o aditivo E251) e, derretido, guarda o calor do sol em usinas solares. Também fez pólvora e explosivos: veja o Contexto Bélico.',
    fecho: 'fertilizante',
    fontes: [wiki('Sodium nitrate'), F.haber, fonte('Embrapa: fertirrigação, tabela de adubos', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/144914/1/Fertirrigacao.pdf'), F.nitratoPocos, F.nitratoSaude, fonte('Embrapa: solos com sal e sódio (2001)', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/130599/1/FL08025.pdf')]
  },
  'sulfato-calcio': {
    uso: 'No século XVIII o pastor alemão Johann Friedrich Mayer espalhou a ideia de adubar o campo com gesso. No Brasil o gesso agrícola é usado no Cerrado, onde a terra mais funda tem alumínio demais.',
    funcao: 'É muito mais solúvel que o calcário e desce com a chuva: leva cálcio e enxofre para o fundo e diminui o veneno do alumínio. As raízes descem mais e acham água na seca. Ele não muda o pH, e por isso não substitui a calagem.',
    impactos: 'Boa parte é subproduto das fábricas de adubo fosfatado, então usá-lo na lavoura dá destino a um resíduo. Em excesso, arrasta magnésio e potássio para longe das raízes.',
    alternativas: 'Vale a pena onde há alumínio no fundo do solo ou falta enxofre, com análise e depois do calcário. Onde não há esse problema, é gasto à toa.',
    usos: 'Parede de drywall, molde de dentista, cimento e tofu: veja o Contexto Histórico.',
    fecho: 'fertilizante',
    fontes: [F.gessagem, wiki('Gypsum')]
  },
  ureia: {
    uso: 'É fabricada com amônia e CO₂ pelo processo Bosch-Meiser, patenteado em 1922. Mais de 90% da ureia do mundo vai para a adubação.',
    funcao: 'É o adubo sólido comum com mais nitrogênio, 46%. No solo a enzima urease a transforma em amônio, que a planta usa para fazer proteína e clorofila.',
    impactos: 'Espalhada na superfície, perde parte do nitrogênio como amônia: 20% em um estudo brasileiro. O resto pode virar nitrato, que desce para a água, e óxido nitroso, gás de efeito estufa.',
    alternativas: 'Vale a pena com cuidado: enterrar, aplicar antes da chuva ou usar um inibidor de urease reduz a perda (de 20% para 14% no mesmo estudo). Na soja ela é dispensável: as bactérias que fixam nitrogênio pouparam ao Brasil cerca de 25 bilhões de dólares em 2024.',
    usos: 'Creme para pele seca, cola de madeira aglomerada e o Arla 32, líquido que limpa a fumaça dos motores a diesel: veja o Contexto Histórico.',
    fecho: 'fertilizante',
    fontes: [wiki('Urea'), F.ureiaPerdas, F.fixacaoNitrogenio, F.oxidoNitrosoSolo, F.fixacaoEconomia]
  }
};
