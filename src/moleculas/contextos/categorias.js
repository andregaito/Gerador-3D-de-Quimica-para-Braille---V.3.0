/** As categorias de contexto das moléculas prontas e o modelo de tópicos de cada uma.
 *
 * Um contexto é um texto curto por tópico, com as fontes no fim. A molécula pode ter mais de
 * uma categoria, e cada uma vira um botão. O modelo diz a ordem e o título dos tópicos; um
 * tópico sem fonte fica de fora do texto, e não é preenchido por suposição.
 *
 * O `fecho` é o parágrafo que encerra o contexto, igual para todas as moléculas da categoria.
 * Quando a categoria tem mais de um (agrotóxico ou fertilizante, por exemplo), o texto escolhe
 * com `fecho: 'nome'`; sem escolha, vale o primeiro.
 */
import { F } from './fontes';

export const CATEGORIAS = [
  {
    id: 'agricola',
    nome: 'Contexto Agrícola',
    campos: [
      ['uso', 'Onde e quando foi usado'],
      ['funcao', 'Função na agricultura'],
      ['impactos', 'Impactos no ambiente e na saúde'],
      ['alternativas', 'Alternativas: vale a pena usar?'],
      ['usos', 'Outros usos'],
      ['lei', 'O que diz a lei']
    ],
    fechos: {
      agrotoxico: {
        texto: 'No Brasil, agrotóxico só pode ser produzido, vendido e usado com registro: o Ministério da Agricultura registra, a Anvisa avalia o risco para a saúde e o Ibama, o risco para o ambiente. A venda ao usuário exige receita agronômica, e a embalagem vazia precisa ser lavada e devolvida em até um ano. Produzir, vender ou usar produto sem registro dá de 3 a 9 anos de prisão. No monitoramento da Anvisa de 2025, com 3.213 amostras de 13 alimentos, 51,3% não tinham resíduo, 30,1% estavam dentro do limite e 18,6% estavam fora das regras.',
        fontes: [F.leiAgrotoxicos, F.para2025]
      },
      fertilizante: {
        texto: 'Fertilizante não é agrotóxico: ele alimenta a planta em vez de combater pragas. No Brasil, fertilizantes, corretivos e inoculantes precisam de registro no Ministério da Agricultura, pela Lei 6.894, de 1980. O país importa cerca de 80% dos fertilizantes que usa. Adubar mais do que a planta absorve custa caro e polui rios, lagos e o ar, e por isso a dose certa sai da análise do solo.',
        fontes: [F.leiFertilizantes, F.fertilizantesImportados]
      }
    }
  },
  {
    id: 'alimentar',
    nome: 'Contexto Alimentar',
    campos: [
      ['onde', 'Onde aparece'],
      ['funcao', 'O que faz no alimento'],
      ['quem', 'Quem descobriu e quando'],
      ['corpo', 'No corpo'],
      ['usos', 'Outros usos'],
      ['lei', 'O que diz a lei']
    ],
    fechos: {
      aditivo: {
        texto: 'No Brasil, a Anvisa decide quais aditivos podem entrar nos alimentos, em que quantidade e com que função. Todos os ingredientes, inclusive os aditivos, têm de aparecer no rótulo. Natural não quer dizer seguro, nem artificial quer dizer perigoso: a mesma molécula é igual venha da planta ou do laboratório, e o que muda o efeito é a quantidade.',
        fontes: [F.aditivosAnvisa]
      }
    }
  },
  {
    id: 'ambiental',
    nome: 'Contexto Ambiental',
    campos: [
      ['origem', 'De onde vem'],
      ['ambiente', 'O que faz no ambiente'],
      ['saude', 'O que faz na saúde'],
      ['acoes', 'O que já se faz para reduzir'],
      ['usos', 'Para que serve'],
      ['lei', 'O que diz a lei']
    ],
    fechos: {
      ambiente: {
        texto: 'A Constituição, no artigo 225, diz que todos têm direito ao meio ambiente equilibrado e que é dever do poder público e de todos nós defendê-lo. Pela Política Nacional do Meio Ambiente (Lei 6.938, de 1981), quem polui tem de reparar o dano, mesmo sem ter tido culpa. Causar poluição que prejudique a saúde é crime ambiental, pela Lei 9.605, de 1998.',
        fontes: [F.constituicao, F.leiAmbiente, F.leiCrimesAmbientais]
      }
    }
  },
  {
    id: 'belico',
    nome: 'Contexto Bélico',
    campos: [
      ['uso', 'Onde e quando foi usado'],
      ['quem', 'Quem descobriu ou desenvolveu'],
      ['efeitos', 'O que faz no corpo'],
      ['protecao', 'Como se proteger'],
      ['usos', 'Usos fora da guerra'],
      ['lei', 'O que diz a lei']
    ],
    fechos: {
      quimica: {
        texto: 'A Convenção sobre Armas Químicas foi aberta para assinatura em 13 de janeiro de 1993 e entrou em vigor em 29 de abril de 1997. Hoje reúne 193 países e é fiscalizada pela OPAQ (Organização para a Proibição das Armas Químicas), na Haia. Em julho de 2023 a OPAQ confirmou a destruição das 72.304 toneladas de agentes que os países tinham declarado.',
        fontes: [F.opaq]
      },
      material: {
        texto: 'No Brasil, explosivos, armas e outros materiais de uso militar são "produtos controlados": quem fabrica, vende, transporta, guarda ou usa precisa de registro no Exército (Decreto 10.030, de 2019). A mesma química que serve à guerra também move minas, túneis, foguetes e coletes que salvam vidas: quem escolhe o uso são as pessoas.',
        fontes: [F.decretoExercito]
      }
    }
  },
  {
    id: 'energetico',
    nome: 'Contexto Energético',
    campos: [
      ['uso', 'Onde e quando foi usado'],
      ['energia', 'Como libera energia'],
      ['impactos', 'Impactos no ambiente e na saúde'],
      ['alternativas', 'Alternativas: vale a pena usar?'],
      ['usos', 'Outros usos'],
      ['lei', 'O que diz a lei']
    ],
    fechos: {
      matriz: {
        texto: 'Todo combustível é energia guardada em ligações químicas: queimar é trocar ligações mais fracas por outras mais fortes, como as do CO₂ e da água, e a diferença sai como calor. Em 2025, 49,5% da energia usada no Brasil veio de fontes renováveis, como a cana, a água dos rios, o vento e o sol. A outra metade ainda é petróleo, gás natural e carvão, que lançam no ar o carbono que estava guardado debaixo da terra.',
        fontes: [F.ben2026]
      }
    }
  },
  {
    id: 'historico',
    nome: 'Contexto Histórico',
    campos: [
      ['quem', 'Quem descobriu e quando'],
      ['historia', 'Como entrou na história'],
      ['usos', 'Onde está e para que serve hoje'],
      ['cuidados', 'Cuidados'],
      ['curiosidade', 'Você sabia?']
    ],
    fechos: {
      rotulo: {
        texto: 'No laboratório ou na cozinha, leia o rótulo antes de abrir. Os símbolos em losango vermelho do GHS, o sistema mundial de rotulagem, são obrigatórios no Brasil nos produtos químicos usados no trabalho (NR-26 e norma ABNT NBR 14725) e avisam se o produto queima, corrói, intoxica ou pega fogo. Nunca misture produtos de limpeza nem guarde produto químico em garrafa de bebida.',
        fontes: [F.ghs]
      }
    }
  },
  {
    id: 'industrial',
    nome: 'Contexto Industrial',
    campos: [
      ['quem', 'Quem criou e quando'],
      ['usos', 'Onde está no dia a dia'],
      ['porque', 'Por que funciona'],
      ['impactos', 'Impactos e reciclagem'],
      ['cuidados', 'Cuidados'],
      ['lei', 'O que diz a lei']
    ],
    fechos: {
      residuos: {
        texto: 'A Política Nacional de Resíduos Sólidos (Lei 12.305, de 2010) põe a ordem das coisas: primeiro não gerar lixo, depois reduzir, reutilizar, reciclar, tratar e só então aterrar. Pelo Decreto 12.688, de 2025, as empresas têm de recuperar 32% das embalagens plásticas em 2026, até chegar a 50% em 2040.',
        fontes: [F.leiResiduos, F.decretoPlasticos]
      }
    }
  },
  {
    id: 'medicinal',
    nome: 'Contexto Medicinal',
    campos: [
      ['serve', 'Para que serve no corpo ou na medicina'],
      ['age', 'Como age no corpo'],
      ['quem', 'Quem descobriu e quando'],
      ['riscos', 'Riscos e efeitos indesejados'],
      ['usos', 'Fora da medicina'],
      ['lei', 'O que diz a lei']
    ],
    fechos: {
      saude: {
        texto: 'Este texto é para estudar química, não para se tratar: quem escolhe o remédio e a dose é o profissional de saúde. No Brasil, medicamento só pode ser vendido com registro na Anvisa (Lei 6.360, de 1976). Em caso de intoxicação, ligue para o Disque-Intoxicação, 0800 722 6001, com a embalagem na mão.',
        fontes: [F.leiMedicamentos, F.disqueIntoxicacao]
      }
    }
  }
];

export const categoria = (id) => CATEGORIAS.find(c => c.id === id) ?? null;

/** O parágrafo final de um texto: o que ele escolheu ou o primeiro da categoria. */
export const fechoDe = (cat, texto) => cat.fechos[texto?.fecho] ?? Object.values(cat.fechos)[0];
