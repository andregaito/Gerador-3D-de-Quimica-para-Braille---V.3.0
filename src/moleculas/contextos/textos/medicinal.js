/** Contexto Medicinal: fármacos, hormônios, biomoléculas e outras substâncias usadas na medicina.
 *
 * Sem dose e sem recomendação de uso. Tópicos e parágrafo final em ../categorias.js. */
import { F, fonte, wiki } from '../fontes';

export default {
  // Medicamentos

  aspirina: {
    serve: 'Alivia dor, baixa febre e reduz inflamação. Em algumas pessoas, com acompanhamento médico, ajuda a prevenir infarto e AVC, e é usada na febre reumática e na doença de Kawasaki.',
    age: 'Prende-se de vez à enzima COX, que fabrica as prostaglandinas, mensageiras da dor e da inflamação. Nas plaquetas o bloqueio dura a vida toda delas, e por isso o sangue coagula menos.',
    quem: 'A casca do salgueiro, que tem um parente dela, é usada contra a dor há milênios. Charles Gerhardt obteve o ácido acetilsalicílico em 1853, e em 1897 a equipe da Bayer, com Felix Hoffmann, fez a forma pura. O nome Aspirina é de 1899. Em 1971 John Vane explicou como ela funciona e dividiu o Nobel de 1982.',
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
    lei: 'No Brasil todo antibiótico é vendido só com receita, e a farmácia fica com uma via (RDC 973, de 2025). Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Amoxicillin'), F.antibioticos]
  },

  benzocaina: {
    serve: 'Anestésico de passar no lugar: alivia dor de garganta, afta, dente nascendo, picada de inseto e queimadura de sol.',
    age: 'Fecha os canais de sódio dos nervos da pele e da boca. Sem a entrada de sódio, o nervo não dispara e o aviso de dor não chega ao cérebro.',
    quem: 'Foi sintetizada em 1890 pelo químico alemão Eduard Ritsert e vendida desde 1902 com o nome Anästhesin.',
    riscos: 'Em excesso, principalmente em bebês, pode causar metemoglobinemia: o ferro do sangue oxida e deixa de carregar oxigênio, e a pele fica azulada.',
    usos: 'Anestesia sapos e outros anfíbios em cirurgias e pesquisas.',
    lei: 'No Brasil aparece em pastilhas e soluções para a garganta vendidas sem receita, sempre junto com outro princípio ativo.',
    fontes: [wiki('Benzocaine'), F.mip]
  },

  diazepam: {
    serve: 'Trata crises de ansiedade, convulsões, espasmos musculares e a abstinência do álcool, e acalma o paciente antes de alguns exames e cirurgias.',
    age: 'Reforça o GABA, o principal freio do cérebro: gruda ao lado dele no receptor GABA-A e faz o canal de cloro se abrir mais vezes. A atividade dos neurônios diminui.',
    quem: 'Foi criado por Leo Sternbach na Hoffmann-La Roche e lançado em 1963 com o nome Valium. Foi o remédio mais vendido dos Estados Unidos de 1969 a 1982.',
    riscos: 'Dá sono, atrapalha a coordenação e a memória e, em uso longo, causa tolerância e dependência: parar de repente é perigoso. Com álcool, os efeitos se somam e podem parar a respiração.',
    usos: 'Também é usado por veterinários, para convulsão e ansiedade de animais.',
    lei: 'Está na lista B1 da Portaria 344, a dos psicotrópicos: só com notificação de receita azul, que a farmácia retém.',
    fontes: [wiki('Diazepam'), F.controlados]
  },

  diclofenaco: {
    serve: 'Anti-inflamatório para dor de artrite, cólica, pedra nos rins, enxaqueca e lesão muscular.',
    age: 'Bloqueia as enzimas COX e, com isso, a fabricação de prostaglandinas, as mensageiras da dor e da inflamação.',
    quem: 'Foi sintetizado em 1973 por Alfred Sallmann e Rudolf Pfister, na empresa suíça Ciba-Geigy.',
    riscos: 'Pode causar úlcera e sangramento no estômago e, segundo um estudo de 2013, aumenta em cerca de um terço o risco de problema grave no coração. Também força os rins.',
    usos: 'Dado ao gado na Índia, quase acabou com os abutres que comiam as carcaças: a população caiu 95% até 2003 e 99,9% até 2008. O país restringiu o uso veterinário em 2006, e o caso virou exemplo de como um remédio pode mexer com um ecossistema inteiro.',
    lei: 'No Brasil, só o gel e a solução de passar na pele são vendidos sem receita. Em comprimido, precisa de prescrição.',
    fontes: [wiki('Diclofenac'), F.mip]
  },

  dipirona: {
    serve: 'Baixa febre alta e alivia dores fortes, como cólica e dor depois de cirurgia. É um dos remédios mais usados no Brasil.',
    age: 'Age principalmente no cérebro e na medula: diminui as prostaglandinas e mexe também com as vias dos canabinoides e dos opioides do próprio corpo.',
    quem: 'Descende da antipirina, criada por Ludwig Knorr nos anos 1880. A Hoechst sintetizou a dipirona em 1920 e a lançou na Alemanha em 1922, com o nome Novalgin.',
    riscos: 'O risco raro e grave é a agranulocitose, a queda brusca das células de defesa do sangue. Também pode causar alergia e baixar a pressão. Não se usa no fim da gravidez.',
    lei: 'Divide os países: os Estados Unidos a retiraram em 1977 e a Suécia em 1974, por causa da agranulocitose; no Brasil é vendida sem receita. A agência europeia reavaliou o remédio em 2018 e manteve o uso, com limites.',
    fontes: [wiki('Metamizole'), F.mip]
  },

  fluoxetina: {
    serve: 'Antidepressivo usado em depressão, transtorno obsessivo-compulsivo, síndrome do pânico e bulimia.',
    age: 'Bloqueia o transportador que recolhe a serotonina de volta para o neurônio. Ela fica mais tempo entre as células, e o cérebro leva semanas para se ajustar: por isso o efeito demora.',
    quem: 'Saiu da pesquisa de Bryan Molloy, Ray Fuller e David Wong na Eli Lilly, em 1972. Foi aprovada nos Estados Unidos em dezembro de 1987, com o nome Prozac.',
    riscos: 'Pode dar enjoo, insônia, falta de apetite e queda do desejo sexual. No começo do tratamento, jovens precisam de acompanhamento próximo. Não se para de tomar de repente nem sem falar com o médico.',
    usos: 'Passa pelo esgoto e chega aos rios, onde pequenas quantidades já alteram o comportamento de moluscos e insetos. Por isso remédio vencido se devolve na farmácia, e não se joga na pia.',
    lei: 'Está na lista C1 da Portaria 344: só com receita de controle especial, em duas vias.',
    fontes: [wiki('Fluoxetine'), F.controlados]
  },

  ibuprofeno: {
    serve: 'Alivia dor de cabeça, de dente, muscular e cólica menstrual, baixa febre e reduz inflamação.',
    age: 'Bloqueia por algum tempo as enzimas COX, que fabricam as prostaglandinas. Existe em duas formas espelhadas: a S é a que mais funciona, e o corpo transforma boa parte da R em S.',
    quem: 'Foi descoberto por Stewart Adams e John Nicholson na empresa britânica Boots, que pediu a patente em 1961. Adams testou o remédio na própria ressaca. Chegou às farmácias inglesas em 1969.',
    riscos: 'Pode machucar o estômago, sobrecarregar os rins, subir a pressão e piorar a asma. Não é indicado no fim da gravidez nem quando há suspeita de dengue.',
    usos: 'A fabricação é exemplo de química verde: a rota criada nos anos 1980 tem só três etapas e sobra muito menos resíduo do que na original.',
    lei: 'No Brasil é vendido sem receita em doses menores. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Ibuprofen'), F.mip]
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
    usos: 'Quase não se desmonta no corpo: sai na urina e é um dos remédios mais encontrados na água dos rios.',
    lei: 'Precisa de receita. No Brasil é distribuída de graça pelo programa Farmácia Popular.',
    fontes: [wiki('Metformin')]
  },

  morfina: {
    serve: 'Alivia dor muito forte: de câncer, de infarto, de queimadura, de cirurgia. Também diminui a falta de ar no fim da vida, nos cuidados paliativos.',
    age: 'Encaixa nos receptores opioides do cérebro e da medula, os mesmos das endorfinas que o corpo fabrica, e corta a passagem do sinal de dor.',
    quem: 'O farmacêutico alemão Friedrich Sertürner a isolou do ópio, o látex da papoula, em 1804. É considerada o primeiro princípio ativo tirado de uma planta. A Merck começou a vendê-la em 1827.',
    riscos: 'Prende o intestino, dá sono e, em excesso, para a respiração: o antídoto é a naloxona. Usada sem controle causa dependência. Em dor de câncer, com acompanhamento, o medo da dependência não deve impedir o alívio.',
    lei: 'Está na lista A1 da Portaria 344, a dos entorpecentes: só com notificação de receita amarela. A papoula do ópio é proibida no Brasil. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Morphine'), F.controlados]
  },

  omeprazol: {
    serve: 'Trata refluxo, gastrite e úlcera e protege o estômago de quem precisa tomar anti-inflamatório por muito tempo. Com antibióticos, ajuda a eliminar a bactéria Helicobacter pylori.',
    age: 'Desliga a bomba de prótons, a enzima que joga H⁺ no estômago na última etapa da fabricação do ácido. O bloqueio dura até a célula fazer bombas novas.',
    quem: 'Foi criado em 1979 pela empresa sueca Hässle, do grupo Astra, e aprovado em 1988. A forma só com o isômero S, o esomeprazol, veio depois.',
    riscos: 'Usado por anos sem necessidade, está ligado a fraturas, falta de magnésio e infecção intestinal, e pode esconder os sinais de um câncer de estômago.',
    lei: 'Desde novembro de 2025, a cápsula de 20 mg pode ser vendida sem receita no Brasil, para azia frequente. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Omeprazole'), fonte('Anvisa: omeprazol sem receita (IN 404/2025)', 'https://www.normasbrasil.com.br/norma/instrucao-normativa-404-2025_486310.html')]
  },

  paracetamol: {
    serve: 'Baixa a febre e alivia dores leves e moderadas. Quase não age contra inflamação.',
    age: 'Diminui as prostaglandinas no cérebro e, transformado em AM404, mexe com vias que apagam a dor. O mecanismo ainda não está todo explicado.',
    quem: 'Harmon Northrop Morse o sintetizou em 1877 ou 1878 e Joseph von Mering o testou em pessoas, mas ele ficou esquecido até 1948, quando Bernard Brodie e Julius Axelrod mostraram que funcionava.',
    riscos: 'O perigo é passar da dose sem perceber, porque ele está escondido em muitos antigripais. Em excesso forma o NAPQI, que destrói o fígado; o antídoto, a N-acetilcisteína, só funciona bem se dado cedo. Com bebida alcoólica o risco aumenta.',
    usos: 'É veneno para gatos, que não têm a enzima para eliminá-lo. Nunca se dá remédio de gente a bicho.',
    lei: 'No Brasil é vendido sem receita. Está na lista de medicamentos essenciais da OMS.',
    fontes: [wiki('Paracetamol'), F.mip]
  },

  'penicilina-g': {
    serve: 'Foi o antibiótico que mudou a medicina. Ainda é o tratamento principal da sífilis, inclusive na gravidez, e trata infecções de garganta e a febre reumática.',
    age: 'O anel de quatro lados, tenso como uma mola, prende a enzima que monta a parede da bactéria. Sem parede, ela incha e estoura.',
    quem: 'Em 1928 Alexander Fleming viu que um mofo matava as bactérias em volta. Entre 1940 e 1941 Howard Florey, Ernst Chain e Norman Heatley a purificaram e testaram em pacientes. Fleming, Florey e Chain dividiram o Nobel de 1945, ano em que Dorothy Hodgkin descobriu a estrutura da molécula.',
    riscos: 'Pode causar alergia, às vezes grave. Muitas bactérias já fabricam a beta-lactamase, enzima que quebra o anel e as torna resistentes.',
    usos: 'Foi produzida em massa durante a Segunda Guerra e salvou soldados no desembarque da Normandia, em 1944.',
    lei: 'Só com receita, e a farmácia fica com uma via (RDC 973, de 2025).',
    fontes: [wiki('Penicillin'), F.antibioticos]
  },

  sulfanilamida: {
    serve: 'Foi o primeiro remédio que combateu infecção por bactéria no corpo inteiro. Hoje quase não é usada, mas abriu caminho para as sulfas atuais.',
    age: 'Engana a bactéria: é parecida com o PABA, peça que ela usa para fazer ácido fólico, e ocupa o lugar dele na enzima. Sem ácido fólico, a bactéria não se multiplica. Nós não somos afetados porque recebemos o ácido fólico pronto na comida.',
    quem: 'Paul Gelmo a preparou em 1908, para corantes. Em 1935 Gerhard Domagk mostrou que o corante Prontosil curava infecções, e no Instituto Pasteur o casal Tréfouël, Nitti e Bovet descobriram que a parte ativa era a sulfanilamida. Domagk ganhou o Nobel de 1939.',
    riscos: 'Pode causar alergia na pele e problemas no sangue.',
    usos: 'Em 1937, nos Estados Unidos, um "elixir" dela dissolvido em dietilenoglicol, um solvente tóxico, matou mais de cem pessoas. O desastre levou à lei de 1938 que passou a exigir prova de segurança antes de vender um remédio.',
    lei: 'As sulfas são antibióticos: no Brasil, só com receita retida na farmácia.',
    fontes: [wiki('Sulfanilamide'), F.antibioticos]
  },

  talidomida: {
    serve: 'Trata o eritema nodoso, uma reação dolorosa da hanseníase, e o mieloma múltiplo, um câncer do sangue.',
    age: 'Prende-se à proteína cereblon e muda o que a célula manda destruir. Isso acalma a inflamação e ataca o mieloma, mas também atrapalha a formação dos braços e das pernas do bebê.',
    quem: 'Foi vendida pela alemã Chemie Grünenthal a partir de 1º de outubro de 1957 como calmante e contra enjoo da gravidez. Em novembro de 1961, o médico Widukind Lenz ligou o remédio a bebês que nasciam sem braços ou pernas, e ele saiu do mercado.',
    riscos: 'Mais de 10 mil crianças nasceram com malformações no mundo. Um único período de uso na gravidez basta. A forma R acalma e a S causa a malformação, mas o corpo transforma uma na outra: separar as duas não resolve.',
    usos: 'Nos Estados Unidos ela não chegou às farmácias porque Frances Kelsey, da agência FDA, exigiu mais provas de segurança. O caso mudou as regras de teste de remédios no mundo.',
    lei: 'No Brasil só o SUS fornece, para doenças definidas em protocolo, e é proibida na gravidez (Lei 10.651, de 2003, e RDC 11, de 2011). Está na lista C3 da Portaria 344.',
    fontes: [wiki('Thalidomide'), fonte('Ministério da Saúde: talidomida', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/h/hanseniase/talidomida'), F.controlados]
  },

  // Hormônios, mensageiros e estimulantes

  adrenalina: {
    serve: 'É o hormônio do susto: prepara o corpo para lutar ou fugir. Como remédio, salva vidas na reação alérgica grave (anafilaxia) e na parada cardíaca.',
    age: 'Liga-se aos receptores alfa e beta. O coração bate mais forte, os brônquios se abrem, as pupilas dilatam, o sangue vai para os músculos e o fígado solta glicose. O efeito passa em minutos.',
    quem: 'George Oliver e Edward Schäfer mostraram o efeito do extrato da glândula adrenal em 1895. Jokichi Takamine isolou o hormônio em 1901, e Friedrich Stolz o fabricou em laboratório em 1904. Foi o primeiro hormônio isolado.',
    riscos: 'Dá tremor, ansiedade e coração acelerado; em excesso, arritmia e pressão muito alta.',
    usos: 'Junto com a anestesia do dentista, fecha os vasos: sangra menos e a anestesia dura mais.',
    lei: 'A injeção é de uso profissional ou com prescrição.',
    fontes: [wiki('Adrenaline')]
  },

  dopamina: {
    serve: 'É mensageira do cérebro: participa do movimento, da atenção, da motivação e do aprendizado. Na UTI, aplicada na veia, ajuda a tratar pressão muito baixa.',
    age: 'Uma célula nervosa a solta e a vizinha a recebe em receptores próprios. Mais do que "prazer", ela sinaliza o que vale a pena buscar.',
    quem: 'George Barger e James Ewens a sintetizaram em 1910. Arvid Carlsson e Nils-Åke Hillarp mostraram em 1958 que era mensageira do cérebro, e Carlsson dividiu o Nobel de 2000.',
    riscos: 'No Parkinson morrem as células que a produzem, e o movimento fica lento e trêmulo. Ela não passa do sangue para o cérebro; quem passa é a L-DOPA, que lá dentro vira dopamina. Drogas como a cocaína a acumulam entre as células e causam dependência.',
    usos: 'Oxidada, vira polidopamina, uma cola parecida com a dos mexilhões, que reveste quase qualquer superfície. A casca da banana escurece por reação parecida.',
    lei: 'A injeção é de uso hospitalar.',
    fontes: [wiki('Dopamine')]
  },

  serotonina: {
    serve: 'Regula humor, sono, apetite e dor. Cerca de 90% dela é feita no intestino, onde controla os movimentos da digestão.',
    age: 'Passa recados entre neurônios e também ajuda as plaquetas a fechar feridas. Muitos antidepressivos, como a fluoxetina, fazem com que ela fique mais tempo entre as células.',
    quem: 'O italiano Vittorio Erspamer estudou em 1935 uma substância do intestino, que chamou de enteramina. Em 1948 Maurice Rapport, Arda Green e Irvine Page acharam no sangue a serotonina. Em 1952 se viu que eram a mesma.',
    riscos: 'Em excesso, em geral pela mistura de remédios, causa a síndrome serotoninérgica, com agitação, febre e tremor, que pode matar. Por isso não se misturam antidepressivos por conta própria.',
    usos: 'Está no veneno de vespas e nos pelos da urtiga: é parte do motivo de arder.',
    fontes: [wiki('Serotonin')]
  },

  testosterona: {
    serve: 'Hormônio que engrossa a voz e faz crescer pelos, músculos e ossos. Mulheres também a produzem, em quantidade bem menor. Como remédio, repõe a falta do hormônio (hipogonadismo).',
    age: 'Entra na célula, liga-se a um receptor e liga genes que mandam fabricar proteína, principalmente no músculo e no osso.',
    quem: 'Em 1849 Arnold Berthold mostrou, com galos, que os testículos soltam algo no sangue. O grupo de Ernst Laqueur a isolou em 1935, e no mesmo ano Adolf Butenandt e Leopold Ruzicka a fabricaram a partir do colesterol. Os dois ganharam o Nobel de Química de 1939.',
    riscos: 'Usada para ganhar músculo, pode causar infarto, dano ao fígado, acne, infertilidade e mudança de humor. O corpo para de produzir a própria.',
    usos: 'É proibida no esporte pela Agência Mundial Antidoping (WADA).',
    lei: 'Está na lista C5 da Portaria 344, a dos anabolizantes: só com receita retida.',
    fontes: [wiki('Testosterone'), F.controlados]
  },

  estradiol: {
    serve: 'É o principal hormônio feminino: comanda o ciclo menstrual, a ovulação e as mudanças da puberdade, e protege os ossos. Homens também o produzem, em menor quantidade. Como remédio, é usado na menopausa.',
    age: 'Entra na célula, liga-se ao receptor de estrogênio e liga genes no útero, nas mamas, nos ossos e no cérebro.',
    quem: 'Edward Doisy isolou o estradiol em 1935, a partir de cerca de 4 toneladas de ovários de porca. Antes, em 1929, a estrona, parente dele, já tinha sido isolada.',
    riscos: 'Como remédio, aumenta o risco de trombose e, conforme o caso, de câncer de mama e do endométrio. Por isso precisa de acompanhamento.',
    usos: 'O corpo o fabrica a partir da testosterona: a diferença entre as duas moléculas é pequena, e o efeito é enorme.',
    lei: 'Precisa de receita.',
    fontes: [wiki('Estradiol')]
  },

  colesterol: {
    serve: 'Dá firmeza às membranas das células e é matéria-prima da vitamina D, da bile e de hormônios como o cortisol, a testosterona e o estradiol. O corpo fabrica quase tudo de que precisa.',
    age: 'Viaja no sangue dentro de partículas. A LDL o leva do fígado às células e, em excesso, deixa gordura na parede das artérias. A HDL traz parte de volta.',
    quem: 'François Poulletier de la Salle o achou em pedras da vesícula em 1769, e Michel Eugène Chevreul lhe deu nome em 1815. O estudo dele rendeu o Nobel a Konrad Bloch e Feodor Lynen (1964) e a Michael Brown e Joseph Goldstein (1985).',
    riscos: 'LDL alta por muito tempo aumenta o risco de infarto e AVC. Alimentação, exercício e, quando o médico indica, as estatinas baixam esse número.',
    usos: 'Derivados dele foram os primeiros cristais líquidos conhecidos, em 1888.',
    fontes: [wiki('Cholesterol'), wiki('Liquid crystal')]
  },

  cafeina: {
    serve: 'Tira o sono e aumenta a atenção. Na medicina, ajuda bebês prematuros a respirar e entra em comprimidos para dor de cabeça.',
    age: 'Ocupa os receptores da adenosina, a molécula que se acumula ao longo do dia e dá sono. Com o lugar tomado, o cérebro não recebe o recado de cansaço.',
    quem: 'Friedlieb Ferdinand Runge a isolou do café em 1819. Emil Fischer a sintetizou em 1895 e recebeu o Nobel de Química em 1902.',
    riscos: 'Em excesso dá ansiedade, insônia e coração acelerado. Quem toma todo dia e para de repente costuma ter dor de cabeça. Energético com álcool esconde a embriaguez e aumenta o risco.',
    usos: 'Para o cafeeiro é inseticida natural, e atrapalha a germinação das sementes vizinhas.',
    lei: 'Em remédio sem receita, no Brasil, aparece só junto com analgésicos.',
    fontes: [wiki('Caffeine'), F.mip]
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

  'vitamina-c': {
    serve: 'Ajuda a montar o colágeno da pele, das gengivas e dos vasos, a absorver ferro e a defender o corpo. Quem fica meses sem ela tem escorbuto: cansaço, gengiva que sangra e feridas que não fecham.',
    age: 'Entrega elétrons às enzimas que amarram as fibras do colágeno e neutraliza radicais livres. Quase todo animal fabrica a sua; nós não, porque o gene da enzima GULO se estragou na evolução.',
    quem: 'Em 1747 o médico James Lind comparou tratamentos em marinheiros doentes e viu que laranja e limão curavam o escorbuto. Albert Szent-Györgyi isolou a substância entre 1928 e 1932 e ganhou o Nobel de Medicina de 1937; Norman Haworth, que descobriu a estrutura, dividiu o de Química no mesmo ano.',
    riscos: 'Não evita resfriado, só encurta um pouco. Em excesso dá dor de barriga e aumenta o risco de pedra nos rins em quem tem tendência.',
    usos: 'É o antioxidante E300 dos alimentos: veja o Contexto Alimentar.',
    fontes: [wiki('Vitamin C')]
  }
};
