# Changelog

Todas as mudanças relevantes do site **Química ao Alcance das Mãos — Gerador 3D de Química para Braille** ficam registradas aqui, da mais recente para a mais antiga.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/): `MAIOR.MENOR.CORREÇÃO`.

Categorias usadas em cada versão:
- **Corrigido**: algo que estava quebrado e voltou a funcionar.
- **Segurança**: proteção do site e dos visitantes.
- **Acessibilidade**: uso por pessoas com deficiência visual, leitores de tela, teclado, baixa visão.
- **Desempenho**: site mais leve e rápido.
- **Adicionado**: recurso novo.
- **Alterado**: algo que funciona diferente.
- **Removido**: algo que saiu do site ou do código.
- **Manutenção**: organização interna do código, sem efeito visível.

## [4.12.0] - 2027-01-02

Giroscópio Atômico: veja os anéis girando antes de imprimir.

### Adicionado
- **Botão para girar os anéis no visualizador 3D dos Giroscópios**, ao lado do botão que gira a peça. Com um clique, todos os anéis e o núcleo giram em volta dos próprios pinos, como na peça impressa, e voltam à posição inicial. Dura 7 segundos e pode ser parado antes, no mesmo botão. Os arquivos STL e 3MF não mudam.

### Acessibilidade
- O botão tem nome para leitores de tela e funciona pelo teclado. Para quem pediu menos movimento ao sistema, cada anel dá uma volta só.

## [4.11.0] - 2027-01-02

Rodapé mais compacto, com aviso contra golpes.

### Segurança
- **Aviso contra golpes no rodapé**, abaixo dos ícones de contato, em todas as páginas: diz qual é o único e-mail oficial do projeto e que nunca pedimos senhas nem códigos.

### Alterado
- A versão do site fica na mesma linha de "Criado por André Vinnicios S. Gaito".
- O símbolo de acessibilidade do rodapé está maior (64 px; eram 40 px).

## [4.10.0] - 2027-01-01

Menu do topo mais limpo.

### Alterado
- **"Sobre o Projeto", "Saiba Mais" e "Equipe" agora ficam juntos no menu expansivo "O Projeto"**, que abre como o "Materiais Didáticos" (mouse, toque e teclado). Os endereços das três páginas não mudaram.
- Perto da borda da tela, como no celular, o submenu abre para o lado que tem espaço.

### Manutenção
- `minimatch`, ferramenta usada só no desenvolvimento, atualizado da 11.0.12 para a 11.0.31 (PR #86). O código do site não muda.

## [4.9.0] - 2026-12-31

Giroscópio Atômico: peça mais fina e furo para chaveiro.

### Adicionado
- **Furo para chaveiro (opcional)**: um toro subtraído da borda do último anel, acima do símbolo. Fica um túnel curvo de 2,5 mm de diâmetro com duas bocas, para passar a argolinha de metal da corrente, sem nada saliente. Com o furo, o último anel passa a ter pelo menos 5,5 mm de largura (o padrão é 4 mm), para sobrar parede em volta do túnel. Vale para o STL e o 3MF colorido.

### Alterado
- **Espessura padrão de 5 mm; era 7 mm.** A folga entre os anéis e a folga dos pinos continuam as mesmas. Em peças com menos de 7 mm, a parede em volta do furo do pino fica mais fina (até 0,6 mm), para o pino entrar mais fundo e continuar segurando os anéis. Com 7 mm ou mais, a peça sai como antes.

### Corrigido
- A barra de espessura ia até 5 mm, mas abaixo de 5,2 mm a página recusava a peça.

## [4.8.2] - 2026-12-31

Braille da distribuição eletrônica corrigido.

### Corrigido
- **`3d⁴`, `4f¹⁰` e os outros subníveis d e f agora saem com o ponto 5 entre o número e a letra**: ⠼⠉⠐⠙⠡⠼⠙, como no exemplo da Grafia Química Braille (cap. 11, p. 51 e 52). Sem ele, a letra d se lia como o algarismo 4, e `3d⁴` virava 34⁴. **Peças já impressas com subníveis d ou f precisam ser refeitas**; as que só têm s e p estão certas.
- **A mesma regra vale para qualquer letra minúscula de a a j colada depois de um número**, como `17a` e `100g` (Grafia Braille para a Língua Portuguesa, §16, item c).
- **O tradutor de Braille para português reconhece esse sinal** e devolve `3d⁴`.

### Alterado
- Ficha de revisão do IBC (`docs/revisao-ibc.md`) com os casos novos e mais uma pergunta para o revisor.

## [4.8.1] - 2026-12-29

Gerador de Moléculas: contextos corrigidos depois de comparar os textos, frase a frase, com as fontes.

### Corrigido
- **258 dos 438 textos de contexto têm trechos reescritos.** Mudou ou saiu o que a fonte não dizia, ou dizia com menos certeza ("o maior", "sempre", "por causa de"). Os 20 textos bélicos e dois energéticos (peróxido de hidrogênio e tetróxido de dinitrogênio) ficaram fora desta comparação e continuam iguais.
- **Erros que estavam no ar**: a chapa de MDF solta formol durante toda a vida, e não "por meses"; a acetona dura semanas no ar, e não dias; a suspensão da pulverização do fipronil é do fim de 2023, e não de 2024; Crawford Long publicou, sim, o uso do éter, em 1849; no Brasil, mais da metade do sódio comprado para casa ainda vem do sal e de outros ingredientes de cozinha, e não da comida pronta; o celuloide foi um dos primeiros plásticos, e não o primeiro.
- **Saúde e segurança**: a mandioca-brava só pode ser comida depois de processada; cânfora e mentol não vão ao nariz de bebês e crianças pequenas; o óleo de fulereno vendido como suplemento ganhou um alerta; o texto do energético com álcool agora diz no que os estudos concordam e no que discordam.
- **"Vale a pena?" dos agrotóxicos, adubos e combustíveis**: os argumentos dos dois lados foram conferidos e ganharam fonte.
- **Mais fontes**: 310 textos citam ao menos uma fonte além da Wikipédia; eram 270.

## [4.8.0] - 2026-12-29

Gerador de Moléculas: contexto em todas as 315 moléculas prontas, em oito categorias.

### Adicionado
- **Toda molécula pronta tem contexto.** São 438 textos curtos, com os tópicos de cada categoria e um parágrafo final: Agrícola, Bélico, Energético, Histórico e Medicinal, mais Alimentar, Ambiental e Industrial.
- **Mais de um contexto por molécula**: 119 delas têm dois ou três, com um botão para cada um. O 2,4-D tem o Agrícola e o Bélico; o etanol, o Energético, o Histórico e o Medicinal.
- **Contexto Agrícola** para agrotóxicos e adubos: onde e quando foi usado, função na agricultura, impactos no ambiente e na saúde, alternativas com um balanço dos dois lados, outros usos e o que diz a lei.
- **Fontes com link no fim de cada texto.** Tópico sem fonte confiável ficou de fora. Todos os textos de medicina, ambiente e agricultura citam ao menos uma fonte médica, científica ou oficial, além da Wikipédia. Os textos de remédios não trazem dose nem recomendação de uso, e os de armas e explosivos continuam sem preparo, precursores ou modo de emprego.

### Alterado
- **"Contexto histórico" dos 11 compostos de Armas Químicas agora se chama "Contexto Bélico"**, com as mesmas palavras da versão 4.6.0 e com as fontes. TNT, Kevlar, nitrato de potássio (o da pólvora) e mais seis explosivos e materiais de guerra também ganharam o deles.
- A categoria aberta continua aberta na próxima molécula que a tiver, para comparar uma com a outra.

### Acessibilidade
- Cada botão tem ícone e nome e diz ao leitor de tela se está aberto; o texto vem logo depois dele na leitura, com um título por tópico.
- No modo alto contraste do celular, o texto do contexto ficava menor que os títulos e agora tem a mesma letra grande.

### Desempenho
- Os textos ficam em um arquivo por categoria, baixado só quando alguém abre um contexto dela. Depois da primeira visita, abrem também sem internet. Se a conexão falhar na hora, o botão "Tentar de novo" baixa o texto sem recarregar a página.

### Manutenção
- `src/moleculas/contextos/`: modelo de tópicos por categoria, fontes, textos e o índice, que é gerado. Os testes conferem que toda molécula tem contexto, inclusive o da seção dela, que os tópicos seguem o modelo e que cada texto tem fonte. O passo a passo para incluir uma molécula e os contextos dela está no `CONTRIBUTING.md`.

## [4.7.0] - 2026-12-29

Gerador de Moléculas: uma só barra para buscar e escolher, e o contexto que não some mais.

### Corrigido
- **O contexto da molécula não some mais** ao clicar em "Arrumar tudo" nem ao desfazer uma mudança. A página guardava o último clique na lista e o esquecia a cada ação; agora ela reconhece a molécula pelo próprio desenho: átomos, ligações e isomeria (`src/moleculas/reconhecer.js`). Vale também ao refazer, ao recarregar a página e para uma molécula da lista montada à mão.
- **Contexto trocado**: ao abrir duas moléculas seguidas e clicar em Desfazer, a primeira voltava com o contexto da segunda.

### Alterado
- **Uma só barra para digitar e para escolher na lista**, com Limpar, Desfazer, Refazer e Símbolos logo à direita. Fechada, ela mostra o nome da molécula que está na tela. Clicar abre a lista inteira, já na molécula atual; digitar filtra por nome, fórmula ou seção ("agrotóxicos").
- **Seções em ordem alfabética**, como as moléculas dentro delas. Os prefixos o-, m-, p-, cis- e trans- deixam de contar na ordem, como já era com os números: os três xilenos ficam juntos.

### Acessibilidade
- **A barra funciona só com o teclado**: as setas percorrem a lista, Page Down pula de seção, Enter abre e Esc fecha. O leitor de tela diz a molécula, a seção e quantas foram encontradas.
- **No celular**, a seta da barra abre a lista sem o teclado do aparelho, e tocar no campo leva a barra para o alto da tela, para o teclado não cobrir a lista.
- **Tocar no editor com a lista aberta só fecha a lista**, sem colocar um átomo por engano.

### Manutenção
- `reconhecer.test.js`: cada uma das 315 moléculas é reconhecida como ela mesma ao abrir, e as que têm isomeria também depois de Arrumar tudo; isômeros cis e trans, imagens no espelho e moléculas parecidas não se confundem.

## [4.6.1] - 2026-12-29

Gerador de Moléculas: δ⁺ e δ⁻ nos lugares certos.

### Corrigido
- **Cada bolinha fica no pedaço da superfície do seu átomo**, onde a cor combina com o sinal. Antes o lugar era escolhido sem olhar o mapa de cores, e um δ⁻ podia cair na ponta azul do cloro.
- **Um fio liga cada bolinha ao átomo dela**, para não haver dúvida de quem é a carga nas moléculas grandes.
- **Ligações pouco polares que o cálculo confirma também contam**: Cl–O (HClO₂, HClO₃, HClO₄, Cl₂O₇), P=S, C–P e S–H do H₂S. No HClO₂, o Cl e o O da dupla ficavam sem bolinha.
- **Ozônio**: δ⁺ no oxigênio do meio e δ⁻ nos das pontas.

## [4.6.0] - 2026-12-29

Gerador de Moléculas: fósforo roxo e o contexto histórico das Armas Químicas.

### Adicionado
- **Fósforo roxo (violeta de Hittorf)**: trecho de um tubo do cristal, com as gaiolas de 8 e de 9 átomos emendadas por pares P₂, nas posições medidas por Thurn e Krebs (Acta Cryst. B 25, 125, 1969; arquivo 2107377 do Crystallography Open Database). São 315 moléculas prontas.
- **Contexto histórico em cada composto da seção "Armas Químicas"**: onde e quando foi usado e por quais países, quem descobriu ou desenvolveu, o que faz no corpo, como se proteger, usos fora da guerra e o que diz a lei, com o tratado de 1993 ao final. O painel abre abaixo do editor quando a molécula vem da lista pronta (`src/moleculas/contextos.js`). Só estrutura e história: nada de preparo, de precursores ou de modo de emprego.

### Corrigido
- **Hidrogênio das pontas de fósforo e de enxofre** nos pedaços de cristal: ficava no plano das outras duas ligações, com ângulos de 130°, e agora sai do plano, perto de 97°, como manda o par isolado.
- **Texto da versão 4.5.0 sobre o fósforo preto**: dizia que o fósforo violeta tem o mesmo arranjo, e não tem. O preto é feito de camadas onduladas; o roxo, de tubos de gaiolas. Os dois modelos estão no site.

### Alterado
- **Teste de ângulos** (`simetria.test.js`): fósforo com par isolado passa a ser medido contra 96°, como o enxofre, e não contra 109,5°.

## [4.5.1] - 2026-12-29

Gerador de Moléculas: correções no potencial eletrostático.

### Corrigido
- **Superfície do potencial lisa de novo**: desde a 4.4.0 ela saía em degraus, como se tivesse baixa resolução. O preenchimento dos ocos junto dos núcleos mexia também nos pontos vizinhos à superfície.
- **δ⁺ e δ⁻ em todas as ligações polares**: 19 moléculas prontas (como HCN, clorofórmio, DDT e nitrobenzeno) apareciam sem nenhuma bolinha, e em muitas outras faltava parte delas. Agora quem decide é a diferença de eletronegatividade, como nos livros; a carga calculada só desempata. As ligações N–O (diferença de 0,4 exatos) também passaram a contar.
- **Bolinhas sempre para fora da superfície**: cada uma procura um lugar livre, sem ficar dentro da nuvem nem sobre outra, de preferência virado para quem abre o estudo.
- Ao trocar de molécula, as bolinhas voltam a aparecer, mesmo que tenham sido escondidas na anterior.

## [4.5.0] - 2026-12-29

Gerador de Moléculas: alótropos do carbono, do fósforo e do enxofre, e a seção "Armas Químicas".

### Adicionado
- **Alótropos do carbono**: nanotubo de carbono com 60 e com 120 carbonos (pontas abertas), ciclocarbono C₁₈ e grafite com três camadas empilhadas, uma sobre a outra.
- **Alótropos do fósforo**: fósforo preto (trecho de uma camada) e fósforo vermelho (trecho de cadeia), ao lado do fósforo branco que já existia.
- **Alótropos do enxofre**: S₆ romboédrico, ao lado do S₈.
- **Armas Químicas**: seção nova, com a estrutura e o contexto histórico. Fosgênio, gás mostarda, cloropicrina, gás lacrimogêneo CS, lewisita, 2,4,5-T e a dioxina TCDD entram nela, junto com o gás cloro, o ácido cianídrico, o fósforo branco e o 2,4-D, que já estavam na lista.
- **Uma molécula pode aparecer em mais de uma seção**: o gás cloro está em "Outras inorgânicas" e em "Armas Químicas", a cloropicrina está também em "Agrotóxicos", e assim por diante.
- São 314 moléculas prontas, em 16 seções.
- `scripts/gerar-alotropos.py` monta os pedaços de cristal (nanotubos, grafite, fósforo preto) com as medidas da estrutura real.

### Alterado
- O limite por molécula passou de 120 para 150 átomos, para caber o nanotubo de 120 carbonos.
- O enxofre S₈ agora se chama "Enxofre S₈ (rômbico e monoclínico)": a molécula é a mesma nas duas formas, o que muda é como elas se empilham no cristal.
- Uma molécula pode ter partes separadas (o SMILES aceita o ponto), como as camadas do grafite.
- A ligação simples entre dois carbonos de tripla ficou mais curta (1,37 Å), como no ciclocarbono.

## [4.4.0] - 2026-12-28

Gerador de Moléculas: "Estude a molécula" com os 118 elementos e 300 moléculas prontas.

### Corrigido
- **Orbitais, potencial, vibrações e simetria funcionam com os 118 elementos.** Antes, átomos sozinhos (He), sódio, paládio e a maioria dos metais davam "O método de cálculo não tem dados". O que o MOPAC 7 não calcula segue agora pelo método de Hückel estendido, com dados próprios para cada elemento. Um átomo sozinho mostra os orbitais da configuração eletrônica dele (1s, 2p, 3d...).
- As bolinhas δ⁺ e δ⁻ ficam atrás da molécula e da malha do potencial quando estão do outro lado.
- O nitrogênio das penicilinas não é mais desenhado plano, e os complexos de Pd e Pt com quatro ligantes ficam em um quadrado.

### Adicionado
- **Dois toques** no desenho escondem ou mostram as bolinhas δ⁺ e δ⁻. Um botão ao lado faz o mesmo.
- **211 moléculas prontas**, somando 300, em 15 grupos:
  - Ácidos inorgânicos (14): fluoreto de hidrogênio (HF, ácido fluorídrico), brometo de hidrogênio (HBr, ácido bromídrico), iodeto de hidrogênio (HI, ácido iodídrico), ácido cianídrico (HCN), ácido hipocloroso (HClO), ácido cloroso (HClO₂), ácido clórico (HClO₃), ácido perclórico (HClO₄), ácido nitroso (HNO₂), ácido sulfuroso (H₂SO₃), ácido fosforoso (H₃PO₃), ácido hipofosforoso (H₃PO₂), ácido bórico (H₃BO₃), ácido crômico (H₂CrO₄).
  - Bases inorgânicas (8): hidróxido de potássio, hidróxido de lítio, hidróxido de cálcio (Ca(OH)₂, iônico), hidróxido de magnésio (Mg(OH)₂, iônico), hidróxido de bário (Ba(OH)₂, iônico), hidróxido de alumínio (Al(OH)₃), hidróxido de ferro(III) (Fe(OH)₃), hidrazina.
  - Sais (22): cloreto de sódio, cloreto de potássio, fluoreto de sódio, iodeto de potássio, cloreto de prata (AgCl), cloreto de magnésio, cloreto de cálcio, cloreto de alumínio (AlCl₃), cloreto de ferro(III) (FeCl₃), bicarbonato de sódio, carbonato de sódio, carbonato de cálcio, sulfato de cálcio, sulfato de bário, sulfato de cobre(II), nitrato de sódio, nitrato de potássio, nitrato de prata, hipoclorito de sódio, permanganato de potássio, dicromato de potássio, estearato de sódio (sabão).
  - Óxidos (14): monóxido de nitrogênio (NO, óxido nítrico), dióxido de nitrogênio (NO₂), óxido nitroso (N₂O, gás do riso), tetróxido de dinitrogênio (N₂O₄), óxido de cálcio, óxido de magnésio, óxido de sódio, peróxido de sódio, dióxido de silício (SiO₂, unidade da sílica), dióxido de titânio (TiO₂), óxido de alumínio, óxido de ferro(III), pentóxido de fósforo (P₄O₁₀), heptóxido de dicloro (Cl₂O₇).
  - Inorgânicas (18): gás flúor, bromo, iodo, neônio, argônio, criptônio, xenônio, radônio, fosfina, dissulfeto de carbono, hidreto de lítio, hidrônio (íon), hidróxido (íon), nitrato (íon), carbonato (íon), sulfato (íon), fosfato (íon), cianeto (íon).
  - Geometria molecular (5): cloreto de berílio (linear), difluoreto de xenônio (linear), trifluoreto de nitrogênio (piramidal trigonal), pentafluoreto de bromo (pirâmide de base quadrada), heptafluoreto de iodo (bipirâmide pentagonal).
  - Alótropos (2): fósforo branco (P₄), enxofre (S₈).
  - Complexos de coordenação (7): ferroceno, hexacianoferrato(II) (ferrocianeto), tetraamincobre(II), diaminprata(I) (reagente de Tollens), cisplatina, tetracarbonilníquel, hexaamincobalto(III).
  - Hidrocarbonetos (22): pentano, hexano, metilpropano (isobutano), dimetilpropano (neopentano), 2,2,4-Trimetilpentano (isoctano), propeno, cis-But-2-eno, trans-But-2-eno, buta-1,3-dieno, isopreno (2-metilbuta-1,3-dieno), propino, ciclopropano, ciclopentano, estireno (vinilbenzeno), o-Xileno (1,2-dimetilbenzeno), m-Xileno (1,3-dimetilbenzeno), p-Xileno (1,4-dimetilbenzeno), antraceno, fenantreno, benzo[a]pireno, limoneno (aroma de laranja), betacaroteno.
  - Orgânicas (31): propan-2-ol (álcool isopropílico), etilenoglicol (etano-1,2-diol), éter dimetílico (metoximetano), acetaldeído (etanal), benzaldeído (aroma de amêndoa), cinamaldeído (aroma de canela), butanona, ácido butanoico (ácido butírico), ácido benzoico, ácido oxálico, ácido lático, ácido maleico (cis), ácido fumárico (trans), ácido tartárico, ácido esteárico (ácido graxo saturado), ácido oleico (ácido graxo insaturado), acetato de isoamila (aroma de banana), butanoato de etila (aroma de abacaxi), salicilato de metila, anilina, trimetilamina (cheiro de peixe), piridina, pirrol, furano, nitrobenzeno, tetracloreto de carbono, cloreto de vinila (cloroeteno), diclorodifluorometano (freon-12, CFC), eugenol (aroma de cravo), mentol, cânfora.
  - Medicamentos (14): ibuprofeno, diclofenaco, dipirona sódica, penicilina G (benzilpenicilina), amoxicilina, morfina, lidocaína, benzocaína, fluoxetina, sulfanilamida, talidomida, metformina, diazepam, omeprazol.
  - Biomoléculas (20): alanina (L-alanina), cisteína (L-cisteína), fenilalanina (L-fenilalanina), triptofano (L-triptofano), ácido glutâmico (L-), glicose (α-D-glicose, cíclica), glicose (D-glicose, cadeia aberta), frutose (D-frutose, cadeia aberta), sacarose (açúcar comum), lactose (β-lactose), desoxirribose (2-desoxi-D-ribose, β), vitamina C (ácido ascórbico), vitamina A (retinol), colesterol, testosterona, estradiol, adrenalina (epinefrina), serotonina, nicotina, capsaicina (ardência da pimenta).
  - Agrotóxicos (16): glifosato, 2,4-D (ácido 2,4-diclorofenoxiacético), atrazina, paraquat (íon), diuron, trifluralina, carbaril, carbofurano, malationa, parationa, clorpirifós, acefato, lindano (γ-hexaclorociclo-hexano, BHC), aldrin, imidacloprido, fipronil.
  - Polímeros (18): baquelite (fenol e formaldeído), trecho de 4 fenóis, polietileno (PE), trecho de 5 unidades, polipropileno (PP), trecho de 4 unidades, policloreto de vinila (PVC), trecho de 4 unidades, poliestireno (PS), trecho de 3 unidades, politetrafluoroetileno (PTFE, teflon), trecho de 4 unidades, polimetacrilato de metila (PMMA, acrílico), trecho de 3 unidades, poliacrilonitrila (PAN), trecho de 3 unidades, borracha natural (cis-poli-isopreno), trecho de 3 unidades, neopreno (policloropreno), trecho de 2 unidades, náilon 6,6, 1 unidade, kevlar, 1 unidade, poli(ácido lático) (PLA), trecho de 3 unidades, policarbonato, 1 unidade, silicone (polidimetilsiloxano), trecho de 3 unidades, celulose, trecho de 2 glicoses, amido, trecho de 2 glicoses, poliacetileno (trans), trecho de 4 unidades.

### Alterado
- A página diz qual cálculo foi usado (MOPAC, Hückel, átomo sozinho ou campo de força) e que os valores são aproximados.
- Quando o potencial é quase igual em toda a volta, como no hélio, a página diz isso em vez de apontar um lado mais negativo.
- Grupos novos na lista: ácidos, bases, sais, óxidos, hidrocarbonetos, agrotóxicos e outros.

### Manutenção
- `scripts/gerar-atomos.py` gera os dados dos 118 elementos, e `scripts/gerar-estereo.py`, os modelos com isomeria.
- Testes com cada um dos 118 elementos, sozinho e ligado, nos quatro estudos.

## [4.3.0] - 2026-12-28

Gerador de Moléculas: busca e mais moléculas prontas.

### Adicionado
- **Buscar molécula**: campo que acha as moléculas prontas pelo nome, por outro nome (glicerina, soda cáustica, acetileno) ou pela fórmula (H3PO4), com ou sem acento.
- **44 moléculas prontas**, com a estrutura, o nome e a fórmula conferidos:
  - Orgânicas: glicerol, tiazol, benzamida, ácido salicílico, quinoxalina, 2,3-dimetilquinoxalina, pireno, perileno, azuleno, naftaleno, EDTA, THF, fluoresceína, dopamina, dodecil sulfato de sódio (SDS), um macrociclo de pirrol e catecol, ácido cítrico, ácido fórmico, acetato de etila, butano, clorofórmio, éter dietílico, formaldeído, metanol, propano e tolueno.
  - Inorgânicas: hidróxido de sódio, ácido fosfórico, ácido nítrico, ácido carbônico, cloro, hélio, hidrogênio, monóxido de carbono, ozônio, peróxido de hidrogênio, sulfeto de hidrogênio e trióxido de enxofre.
  - Alótropos do carbono (grupo novo): diamante, fulereno C₆₀ e grafeno.
  - Complexos de coordenação (grupo novo): o par rosa e azul do cobalto, [Co(H₂O)₆]²⁺ e [CoCl₄]²⁻, e o trioxalatoferrato(III).

### Alterado
- A lista de moléculas prontas fica em ordem alfabética dentro de cada grupo.
- As inorgânicas mais comuns aparecem com a fórmula dos livros (NH₃, H₂SO₄, NaOH) na página e no nome do arquivo, e não mais na ordem de Hill (H₃N, H₂O₄S).
- As moléculas grandes abrem na hora, também no celular: as posições dos átomos já vêm prontas.
- As ligações coordenadas com metais (água, cloreto, oxalato) são reconhecidas e não geram mais o aviso de excesso de ligações.

## [4.2.0] - 2026-12-28

Gerador de Moléculas: orbitais, potencial eletrostático, vibrações e simetria da molécula montada.

### Adicionado
- **Estude a molécula**, nova parte do Gerador de Moléculas, com um visualizador 3D próprio:
  - **Orbitais**: todos os orbitais moleculares de valência, com a energia, a ocupação, o HOMO e o LUMO, e as duas fases em cores diferentes.
  - **Potencial eletrostático**: a superfície da densidade eletrônica pintada do vermelho (negativo) ao azul (positivo), com a escala em kJ/mol, as cargas parciais **δ⁻** e **δ⁺** dos átomos em ligações polares e o momento dipolar.
  - **Vibrações**: a frequência de cada vibração, o tipo de movimento (estiramento ou deformação) e as ligações que se mexem, com animação e setas.
  - **Simetria**: o grupo pontual e os eixos, planos e o centro de inversão, que podem ser mostrados um a um na molécula. Funciona com todos os elementos.
- Os cálculos usam o MOPAC 7 (métodos AM1, PM3 e MNDO) e rodam no aparelho do visitante: nada é enviado para fora. São aproximados, e a página avisa. Ela avisa também quando o método muda a forma da molécula, como no trifluoreto de cloro.

### Corrigido
- **Fenolftaleína** (modelo pronto): um dos anéis saía com um canto deformado. Quem baixou a peça na versão 4.1.0 deve gerar de novo.

### Alterado
- O botão **Nova** passa a se chamar **Limpar**.
- **Várias moléculas no mesmo desenho** deixam de ser somadas como uma só. A página mostra a massa molar de cada uma e a total, e o nome do arquivo separa as fórmulas com "_", como em `Molecula_3H2_N2.stl`.
- Ao arrumar a geometria, as metilas ao lado de uma ligação dupla ficam com um hidrogênio na direção dela, como na propanona e no ácido acético.

### Acessibilidade
- Orbitais, vibrações e elementos de simetria são escolhidos em listas, com o teclado e o leitor de tela, e cada um tem uma descrição em texto. Quem pede menos movimento no aparelho vê a vibração parada, com setas.

## [4.1.0] - 2026-12-28

Melhorias do Gerador de Moléculas: comprimento das ligações, editor com profundidade e mais modelos prontos.

### Corrigido
- **Medidas da peça**: a espessura das ligações era em milímetros fixos e não acompanhava a escala. Com a escala pequena, as varetas engoliam os átomos; com a grande, viravam fios. Agora a espessura é proporcional à molécula e nunca passa do tamanho dos átomos.
- A **escala** não mudava nada no editor. Agora a mesa quadriculada mostra o tamanho real (quadrados de 1 cm), e a página informa as medidas da peça antes de gerar.
- **Lascas sem volume** na malha, que o fatiador contava como peças extras em algumas moléculas, como o benzeno.
- As duas ligações N–O do grupo nitro ficam com o mesmo comprimento.

### Adicionado
- **Comprimento das ligações**, de 80% a 250%, sem mudar os ângulos. Vale no editor e na peça.
- **Profundidade no editor**: luz com sombra, mesa quadriculada e neblina leve, com o fundo claro mantido. A molécula abre deitada na mesa, como no visualizador do STL.
- **16 modelos prontos**, agora 45: metilamina, dietilenoglicol, glicina, vanilina, PABA, fenolftaleína, glufosinato, DDT, TNT, adenina, guanina, citosina, timina, uracila e trechos dos polímeros PEG e PET.
- Aviso quando as ligações ficam finas demais para imprimir.

## [4.0.0] - 2026-12-28

Gerador de Moléculas: monte a molécula em 3D no navegador e baixe a peça para imprimir.

### Adicionado
- **Gerador de Moléculas** (`/moleculas`), no menu logo depois do Gerador Braille. O funcionamento segue o dos editores de moléculas como o WebMO, com código próprio:
  - **Montar**: toque no vazio para colocar um átomo, arraste a partir de um átomo para ligar outro e toque na ligação para trocar entre simples, dupla e tripla. Os 118 elementos estão na tabela periódica.
  - **Ajustar**: meça e mude distâncias, ângulos e ângulos diedros, ou arraste um átomo.
  - **Apagar**, **Desfazer**, **Refazer** e carga de cada átomo.
  - **Arrumar tudo**: completa os hidrogênios e corrige a geometria (VSEPR, comprimentos usuais, anéis e ligações duplas planas).
  - 29 modelos prontos, entre inorgânicas, orgânicas e exemplos de geometria molecular.
  - Fórmula, massa molar, geometria em volta de cada átomo e aviso de ligações demais.
- **Peça da molécula** em bolas e varetas ou em espaço preenchido, com escala, tamanho dos átomos, diâmetro das ligações e base plana ajustáveis. Sai deitada para a impressão.
- **Colorido 3MF** com uma cor e um filamento para cada elemento, e **Monocor STL** em um sólido só.

### Acessibilidade
- Tudo o que se faz arrastando no editor também se faz por botões e listas, com o teclado e o leitor de tela. Cada átomo mostra o seu símbolo, para não depender só da cor.

### Manutenção
- Biblioteca Manifold (Apache 2.0) para unir as esferas e as varetas em malhas fechadas, baixada só ao gerar uma molécula e guardada para o uso sem internet.
- O arquivo 3MF aceita mais de duas cores.

## [3.25.3] - 2026-12-28

Cores de cátions e ânions que acompanham a paleta do site.

### Corrigido
- **Blocos Iônicos**: os botões de cátion e ânion mudam de cor com a paleta, com as mesmas cores da peça 3D. Antes ficavam sempre em azul e vermelho.

### Alterado
- **Blocos Iônicos**: cada paleta tem um par de cores definido para cátions e ânions, e uma cor não troca de carga entre as paletas. Azuis, verdes e amarelos são cátions; vermelhos, laranjas, marrons, roxos e lilases são ânions. A exceção são as paletas para protanopia, deuteranopia e alto contraste, em que o ânion é amarelado. Assim, kits de paletas diferentes podem ser usados juntos.
- **Blocos Iônicos**: na paleta bege, as letras e o Braille usam a outra cor do par: marrom claro no bloco bege e bege no bloco marrom claro.
- **Blocos Iônicos**: na Cor Livre, a cor escolhida fica com a carga que tem nas outras paletas, e a outra carga recebe uma cor contrastante. No Arco-Íris (RGB), o cátion usa a cor do site e o ânion, a oposta.

### Acessibilidade
- **Blocos Iônicos**: as paletas para tritanopia e acromatopsia trocaram a ordem do par, para seguir a mesma regra: cátion verde e ânion magenta; cátion cinza-claro e ânion cinza-escuro.
- **Blocos Iônicos**: no alto contraste, os botões usam o par da peça: cátion branco e ânion amarelo, com letras pretas.
- **Blocos Iônicos**: o botão escolhido ganha um anel em volta, para não depender só da cor.

## [3.25.2] - 2026-12-28

Correção das partículas nucleares em Braille e das falhas menores do relatório da v3.25.1.

### Corrigido
- **Braille**: em partículas das equações nucleares (`⁴₂α`, `¹₀n`, `⁰₋₁β`), o número de baixo vem antes do de cima, como nos elementos (Grafia Química Braille, cap. 3). Antes saía na ordem trocada. Peças com esses casos precisam ser geradas de novo.
- **Braille**: `β⁻`, `β⁺` e `α²⁺` usam o indicador de carga, o ponto 5, como o elétron.
- **Braille**: `R-X` é lido como fórmula, e equações genéricas sem espaços (`A+B→C`) não viram sigla.
- **Tradutor de Braille para texto**: lê as partículas com os dois números, `β⁻` e `e⁺`.

### Acessibilidade
- **Arco-Íris (RGB)**: o texto do menu e dos botões mantém o contraste mínimo durante todo o ciclo de cores.
- **Dados Radioativos**: a tabela de tempos de impressão recebe o foco do teclado, para rolar em telas estreitas.

### Manutenção
- Ficha de revisão para o IBC com as partículas nucleares e duas perguntas novas.

## [3.25.1] - 2026-12-28

### Corrigido
- **Equipe** e README: o nome de Raissa Ecard da Costa Cruz é escrito sem acento, como no resto do site.

## [3.25.0] - 2026-12-28

Letras gregas e novos sinais nos botões do Gerador Braille, e as correções de Braille e de código do relatório da v3.24.1.

### Adicionado
- **Gerador Braille**: botões `°`, `↓` e `↑` em "Sinais" e uma linha nova, "Letras gregas", logo abaixo, com α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π.
- **Braille**: fórmulas gerais da química orgânica (`CnH2n+2`, `CₙH₂ₙ`, `CnH2n+1OH`), como no item 2.1 da Grafia Química Braille, e polímeros (`(C2H4)n`).
- **Braille**: radical R em grupos orgânicos (`R-OH`, `R-COOH`, `R-O-R'`, `RCOOH`).
- **Como o gerador entendeu**: `1s2 2s2 2p6` ganha a sugestão de trocar por `1s² 2s² 2p⁶`.

### Corrigido
- **Braille**: `⁹⁹ᵐTc` não perde mais a letra m, e `10^23` é lido como 10²³.
- **Braille**: medidas como `J·K⁻¹` não são mais tratadas como sigla em caixa alta.
- **Tradutor de Braille para texto**: lê `ferro(III)`, `CH3-C(=O)-OH`, as fórmulas gerais, o radical R e os sinais `°`, `↑` e `↓` sozinhos.

### Acessibilidade
- O título principal de cada página, para leitores de tela, é o nome da página, e não mais o nome do site. Os subtítulos seguem a mesma ordem.
- O nome lido no logotipo do topo e no seletor de elemento dos Giroscópios contém o texto que aparece na tela, para quem usa comando de voz.

### Desempenho
- O rodapé não se desloca mais enquanto a página carrega.

### Manutenção
- Ficha de revisão para o IBC atualizada para esta versão, com os sinais novos.
- Testes para as fórmulas gerais, o radical R, os botões novos e o título de cada página.

## [3.24.2] - 2026-12-28

Correção da página inicial e das cargas no meio de uma fórmula em Braille.

### Corrigido
- **Página inicial**: a aba do navegador mostrava "Página não encontrada", e a página pedia aos buscadores para não ser indexada. Título, descrição e endereço oficial estão certos de novo.
- **Braille**: íons escritos juntos (`Na⁺Cl⁻`, `Fe²⁺/Fe³⁺`, `[H⁺][OH⁻]`) usam o indicador de carga, o ponto 5, em cada íon (Grafia Química Braille, cap. 6). Antes a carga saía como expoente.
- **Braille**: a carga parcial de um dipolo (`Hδ⁺-Clδ⁻`) segue o item 6.4 da norma, com o ponto 5 antes do delta.
- **Tradutor de Braille para texto**: lê esses mesmos casos de volta.

### Manutenção
- Imagens do site sem dados internos desnecessários, com um teste que confere isso.
- Teste no navegador para o título e a indexação da página inicial.

## [3.24.1] - 2026-12-28

Ajustes na página inicial.

### Adicionado
- **Página inicial**: fotos dos chaveiros de átomo e do Kit Geometria Molecular com texturas em "Outras peças que já imprimimos".

### Alterado
- **Página inicial**: título, textos e paleta de cores no mesmo formato e na mesma posição das outras abas.
- **Página inicial**: foto dos Dados Iônicos em rosa e ciano no lugar dos Dados Radioativos empilhados, e legenda da atividade na Nave do Conhecimento.

### Acessibilidade
- **Página inicial**: a frase em Braille agora é texto Unicode, que pode ser selecionado e copiado.

## [3.24.0] - 2026-12-28

O site ganha uma página inicial própria.

### Adicionado
- **Página inicial** em `quimicaaoalcancedasmaos.com.br/`: apresenta o projeto, com botões para o gerador e para o Sobre o Projeto, atalhos para os materiais, fotos das peças impressas, a origem do projeto e as parcerias.
- **Dados Iônicos** e **Kit Geometria Molecular** aparecem na página inicial, com o aviso de que ainda estão em desenvolvimento.
- **Créditos**: ATOMIZANDO, pelo jogo Cara Carbono, e Raissa Ecard, na foto da visita ao IBC.
- **Menu**: item "Início". A logo e o nome no topo também levam à página inicial.

### Alterado
- O endereço principal não redireciona mais para o Gerador Braille, que continua em `/gerador`. Os outros endereços e os QR codes seguem iguais.
- **Página não encontrada**: atalho para a página inicial.

### Acessibilidade
- As fotos da página inicial têm descrição para leitores de tela, e o título aparece também em Braille.

### Manutenção
- `sitemap.xml` e dados para buscadores incluem a página inicial. As fotos são publicadas sem metadados, como a localização.

## [3.23.3] - 2026-12-27

Autoria do projeto mais clara no site e no GitHub.

### Adicionado
- **Sobre o Projeto**: seção "Como o Projeto Surgiu", com o criador do projeto, o começo como hobby e o caminho até as parcerias com o IBC e o IFRJ. Entra no lugar de "Inovação em Equipamentos de Laboratório".
- **Google**: os dados do site informam quem criou o projeto.
- **GitHub**: arquivo `CITATION.cff`, que cria o botão "Cite this repository".

### Alterado
- **Equipe**: coordenação geral do projeto com André Gaito; Profa. Dra. Fernanda das Neves Costa na coordenação institucional da parceria com o IBC.
- **Saiba Mais**: texto sobre as primeiras validações das peças.
- **README**: reorganizado, com autoria, origem do projeto, equipe, como citar e direitos autorais.

## [3.23.2] - 2026-12-27

### Alterado
- **Equipe** e **Saiba Mais**: textos sobre a Profa. Dra. Fernanda das Neves Costa revisados.

## [3.23.1] - 2026-12-27

Ajustes no modo de alto contraste (óculos).

### Acessibilidade
- **Letras um pouco menores**: cerca de 15% menores que na 3.23.0 no celular e 9% no computador. Continuam bem maiores que nas outras cores (quase o dobro no celular e 25% a mais no computador).
- **Gerador Braille**: os números subscritos, os sobrescritos e os sinais ficam cada um em uma linha só, logo abaixo do nome. O campo da fórmula ocupa a largura toda, com o botão Visualizar STL logo abaixo.
- **Blocos Iônicos**: o cátion passa a ter corpo branco com letras e pontos pretos. O ânion continua amarelo, também com letras e pontos pretos.
- **Visualizador 3D no celular**: o botão de girar não cobre mais a peça.

## [3.23.0] - 2026-12-27

Textos legíveis em todas as paletas e letras grandes no alto contraste.

### Acessibilidade
- **Rodapé**: o nome do autor passa a ter contraste de pelo menos 7:1 em qualquer cor do site (no azul era 2,55:1) e fica sublinhado.
- **Paletas bege e branca**: subtítulos, links, ícones e botões que sumiam na caixa branca agora aparecem em marrom e em azul-escuro.
- **Paleta preta**: textos claros em todas as caixas, avisos, campos, tabelas, gráficos e celas Braille. Antes, boa parte das letras era escura sobre fundo escuro.
- **Demais cores e Cor Livre**: todo texto na cor do tema atinge o mínimo de 4,5:1 (WCAG AA). Quando a cor escolhida é clara demais para escrever, só o texto escurece; a cor do site continua a mesma. Resolve a issue #14.
- **Alto contraste (óculos)**: letras 37,5% maiores no computador e mais que o dobro no celular; as miúdas crescem ainda mais. Rodapé preto com textos brancos e links amarelos, texto alinhado à esquerda e controles em duas colunas. O tamanho das letras nas outras cores não mudou.

### Corrigido
- **Réguas**: a escala aparece no quadro 2D quando a régua é branca ou bege, e os recortes aparecem quando ela é preta.
- **Cor Livre**: o submenu Materiais Didáticos deixava ver a página por trás.
- **Paleta de cores**: em telas baixas o menu fechava ao rolar, antes de chegar às últimas bolinhas. Agora continua aberto quando não cabe inteiro na tela.

### Manutenção
- As cores para escrever ficam em `src/data/theme.js` (`corTexto`, `corSolida` com `textoSolido`, `corNoEscuro`) e as trocas do tema preto em `tailwind.config.js`. Um teste confere o contraste de todas as paletas.

## [3.22.0] - 2026-12-27

Isótopos, ligações químicas e sinais que faltavam no Braille.

### Corrigido
- **C-14, U-235, Co-60**: o traço e o número comuns saem como estão escritos. Antes viravam carga (C¹⁴⁻) sem nenhum aviso. O mesmo vale para Fe+3 e SO4-2. A carga é lida quando vem em sobrescrito, em qualquer ordem (C⁻¹⁴, Ca⁺²), ou com o sinal no final (Na+, Ca2+). Nos Blocos Iônicos, onde toda fórmula é um íon, Fe+3 continua valendo como carga.
- **Ligações químicas**: CH3-CH2-OH, H2C=CH2 e HC≡CH usam os sinais de ligação simples, dupla e tripla da Grafia Química (cap. 8). Antes o traço virava hífen, o = virava igualdade e o ≡ sumia.
- **Número de massa e número atômico**: ¹⁴C, ²³⁵₉₂U e equações nucleares completas (cap. 3 da norma). Antes os números sumiam.
- **Hidratos**: CuSO4·5H2O sai com o ponto e o coeficiente; também aceita o ponto comum (CuSO4.5H2O).
- **Setas de gás e precipitado**: H2↑ e AgCl↓ mantêm a seta e o índice, com a sugestão de usar (g) e (s), como prefere a norma atual.
- **Outros sinais que sumiam**: Δ e as outras letras gregas, °C, °F, Å, expoentes (10²³, mol⁻¹, cm³), ×, ÷, /, ·, •, <, >, ½ e o radical livre (H3C•). °C, °F, Å e K ficam colados no número, como pede a norma.
- **Blocos Iônicos**: "Ca2+" digitado com número comum saía no Braille como índice 2 e carga +1; agora sai como carga 2+.
- **Botão ⁴**: aparecia em branco em alguns celulares Android, por causa da fonte de largura fixa do aparelho. Os botões, o campo da fórmula e a leitura agora usam a fonte normal.
- **Texto no verso**: massa e número atômico ficam empilhados antes do símbolo (¹⁴₆C).

### Adicionado
- Botão da **ligação tripla** (≡) entre os sinais.
- **"Como o gerador entendeu"** explica as leituras que dependem da formatação e oferece a troca com um clique (ex.: C-14 por ¹⁴C).
- O tradutor de Braille para português lê todos os sinais novos.

## [3.21.2] - 2026-12-27

Ajustes para o Google e para as prévias de links no domínio novo.

### Corrigido
- **Endereços que não existem** agora respondem com o código 404 e pedem para ficar fora do Google. Antes respondiam como página normal e apontavam para o Gerador. A tela "Erro 404" continua a mesma.
- **Endereços com barra no final** (ex.: `/reguas/`) são levados para o endereço sem a barra, para não haver duas versões da mesma página.

### Alterado
- **Prévia de links** (WhatsApp, redes sociais): imagem nova no formato recomendado (1200 × 630), com o nome do projeto, de 928 KB para 86 KB.

### Adicionado
- **Dados estruturados** com o nome do site e do projeto, para o Google mostrar o nome certo nos resultados.

### Manutenção
- Licença renomeada para `LICENSE`, para o GitHub reconhecer a AGPL-3.0. O texto não mudou.

## [3.21.1] - 2026-12-27

Peças 3D com a malha fechada e geração mais rápida.

### Corrigido
- **Monocor STL com a malha aberta**: o Bambu Studio e o OrcaSlicer avisavam que a peça precisava de conserto ("Corrigir malha 3D"). Agora o arquivo sai fechado nas quatro ferramentas: Gerador Braille, Blocos Iônicos, Réguas e Giroscópios. A forma e as medidas das peças não mudaram.
- **Colorido 3MF**: as bordas abertas que sobravam no corpo de peças com textos longos também foram fechadas.

### Desempenho
- **Textos longos**: uma peça com 144 caracteres é gerada cerca de 4 vezes mais rápido (de 10,6 s para 2,7 s na mesma máquina de teste). Com bordas arredondadas, cerca de 7 vezes (de 19,5 s para 2,6 s).

### Manutenção
- As placas Braille e os Blocos Iônicos são montados face por face (`src/gerador3d/montagem.js`), sem calcular uniões e cortes de sólidos; o texto dos Giroscópios e a assinatura das Réguas usam o mesmo caminho. Quando a forma não permite (ex.: texto por cima da borda arredondada), a peça ainda sai pelos cortes 3D do JSCAD.
- O STL é gravado a partir da mesma malha indexada do 3MF. Entra a biblioteca `earcut` (triangulação) e sai a `@jscad/stl-serializer`.
- Testes novos conferem que o STL sai fechado e com o mesmo volume dos cortes 3D.

## [3.21.0] - 2026-12-27

Abas Manual do Professor e Produções Científicas.

### Adicionado
- **Aba Manual do Professor**: espaço para planos de aula e atividades com cada kit. Os planos ainda estão em preparação; o conteúdo é editado em `src/data/manualProfessor.js`.
- **Aba Produções Científicas**: seções para artigos, trabalhos e eventos (conteúdo em `src/data/producoes.js`) e **Como citar o projeto**, com referências em ABNT, APA e BibTeX prontas para copiar, já com a versão do site e a data de acesso.

### Corrigido
- **Equipe**: e-mail de Hugo Reis (`ufrj.br`).

### Alterado
- **Saiba Mais**: textos sobre os materiais em validação e a parceria com o IBC mais curtos.

### Removido
- Imagens antigas sem uso da pasta `legado/`.

## [3.20.1] - 2026-12-27

### Alterado
- **Pré-visualização 3D**: a peça já aparece na versão **Colorida** no Gerador Braille, nos Blocos Iônicos, nas Réguas e nos Giroscópios. A chave Monocor/Colorida continua no mesmo lugar, e os dois arquivos podem ser baixados em qualquer posição dela.

## [3.20.0] - 2026-12-27

Réguas Químicas e Giroscópios Atômicos em duas cores.

### Adicionado
- **Peça colorida nas Réguas e nos Giroscópios**, como já havia no Gerador Braille e nos Blocos Iônicos: chave **Monocor/Colorida** na pré-visualização 3D e botão **Baixar Colorido 3MF**, com o corpo e os detalhes em partes separadas.
  - **Giroscópio**: símbolo, número atômico, massa e elétrons na segunda cor. Entram até 1,5 mm no corpo, para não descolar, sem chegar aos furos dos pinos.
  - **Régua**: borda, traços e números na segunda cor. No relevo negativo, a cor fica no fundo da gravação. A segunda cor entra no corpo o que a espessura permite (0,375 mm na régua padrão), longe da assinatura do verso, que continua na cor do corpo.
- A segunda cor é branca, ou cinza-escura quando a peça é clara.

### Alterado
- O botão "Baixar Arquivo STL" dessas duas páginas agora se chama **Baixar Monocor STL**. A peça de uma cor não mudou.

### Manutenção
- A regra de quanto a segunda cor entra no corpo fica num lugar só (`src/gerador3d/segundaCor.js`), usado pelas quatro ferramentas.

## [3.19.0] - 2026-12-27

Aviso de carga diferente nos Blocos Iônicos.

### Adicionado
- **Blocos Iônicos**: aviso laranja quando a carga escrita na fórmula não é a do tipo de íon selecionado (ex.: H⁺ com Cátion +2). O aviso traz um botão que seleciona o íon certo e não impede de gerar a peça. Reconhece as várias formas de digitar a carga (Ca²⁺, Ca2+, Ca+2, Ca++); sem carga escrita na fórmula, nada aparece.

### Alterado
- **Blocos Iônicos**: as opções de "Adicionar Escrita Braille ao Bloco" já aparecem abertas. O botão de minimizar continua no cartão.

### Acessibilidade
- O aviso de carga é anunciado pelos leitores de tela assim que aparece.

## [3.18.0] - 2026-12-27

Modo RGB nas peças 3D e o mesmo seletor de cor no celular e no computador.

### Corrigido
- **Modo RGB**: a peça na pré-visualização 3D dos Giroscópios Atômicos, dos Blocos Iônicos e das Réguas Químicas (e a régua do quadro 2D) agora muda de cor junto com o site. Antes, ficava parada na última cor sólida. Ligar o modo RGB também descarta a cor escolhida só para a peça; escolher outra depois volta a fixá-la.

### Alterado
- **Cor Livre no celular**: abre o mesmo painel do computador, com o quadro de cores, a barra de tons e os números em RGB, HSL ou HEX, em tamanho bom para o dedo. Antes, o celular mostrava a lista de cores do próprio aparelho. Vale para a paleta do site e para a cor das peças. O conta-gotas aparece só nos navegadores que têm esse recurso (Chrome e Edge no computador).

### Acessibilidade
- O painel de cor funciona pelo teclado (setas mudam a cor, Shift + seta anda de 10 em 10, Esc fecha) e tem nomes para leitores de tela.

## [3.17.0] - 2026-12-27

Site mais compacto no celular, abertura em azul e versão no rodapé.

### Adicionado
- **Versão no rodapé**, logo abaixo de "Criado por", no formato `V 3.17.0 - 2026-12-27`. O texto vem deste changelog a cada publicação.

### Alterado
- **Visualização no celular**: a página é montada com 750 px de largura e reduzida para caber na tela, como no Chrome com zoom de 50%. Cabem frases maiores por linha e a rolagem diminui bastante. O zoom com os dedos continua liberado. Tablets e computadores não mudam.
- **Paleta azul por padrão**: o site abre em azul. O roxo que as versões anteriores gravavam sozinhas no navegador é descartado; outra cor já escolhida é mantida, e a escolha feita a partir de agora continua valendo na próxima visita.
- A cor da barra do navegador e do aplicativo instalado também passou a ser azul.

### Corrigido
- **Rodapé no celular**: os links de e-mail, Lattes, Instagram, GitHub e LinkedIn ficam ao lado do nome do projeto, como no computador, e com área de toque maior.

### Manutenção
- O build para com erro se a versão do `CHANGELOG.md` e a do `package.json` forem diferentes.
- A câmera da Realidade Aumentada usa a largura real do aparelho enquanto está aberta.

## [3.16.0] - 2026-12-27

Site no endereço próprio: **quimicaaoalcancedasmaos.com.br**.

### Alterado
- Endereço canônico, `sitemap.xml`, `robots.txt` e prévias de links (Open Graph/Twitter) usam `https://quimicaaoalcancedasmaos.com.br`, sem `www`. O link do formulário de impressão nas issues do GitHub também.
- O endereço antigo `quimicaaoalcancedasmaos.vercel.app` continua abrindo o site, sem redirecionamento, para os QR codes já impressos e para quem instalou o site no aparelho.

### Manutenção
- Teste que confere se o `index.html` e o `SITE_URL` usam o mesmo endereço.

## [3.15.0] - 2026-12-27

Dados Radioativos com montagem em 3D e imagens novas.

### Adicionado
- **Visualizador 3D dos dados** em "Montagem e Resultado", com as peças do próprio 3MF. Dá para escolher o dado de 1 a 5 faces radioativas, clicar em **Montar** para ver as laterais dobrarem e a tampa encaixar, desmontar, virar, girar e aproximar. O passo atual aparece em texto e é lido por leitores de tela; com "reduzir movimento" ligado no aparelho, o dado aparece direto montado.
- **Imagem "Como montar"** em português, com setas, gerada a partir do modelo 3D.

### Alterado
- A foto dos dados impressos agora mostra o conjunto completo: dados, estojo com Braille, tampa e ficha.

### Removido
- Imagem de montagem em inglês e a foto antiga dos três dados.

### Manutenção
- `scripts/extrair-dados-radioativos.py` separa e simplifica as peças do 3MF em `src/assets/dados-radioativos.bin` (0,5 MB; o 3MF tem 15 MB). O arquivo entra no modo offline.

## [3.14.0] - 2026-12-27

Blocos Iônicos com a mesma largura nas duas peças, e painéis que podem ser minimizados.

### Corrigido
- **Largura dos Blocos Iônicos.** O pino do cátion era somado por fora da largura escolhida: com 60 mm, o ânion saía com 60 mm e o cátion com 69,1 mm. Agora a largura é a da peça inteira, com o pino incluído, e as duas saem iguais. O resumo "Peça final" e a medida do par encaixado seguem a nova conta. Encaixe, folga, altura e espessura não mudaram.
- **Cartão do Braille nos Blocos Iônicos** ocupa sempre o mesmo espaço do cartão de texto ao lado, com as opções abertas ou fechadas.

### Adicionado
- **Minimizar as celas Braille 2D** no Gerador Braille. Vêm abertas, e a escolha fica guardada no navegador. O tamanho estimado, o texto Unicode e o tradutor continuam à vista.

### Alterado
- **Largura inicial dos Blocos Iônicos: 60 mm** (antes, 55,9 mm). O controle passa a se chamar "Largura da Peça (X)".
- As opções de posição do Braille nos Blocos Iônicos começam minimizadas, com "Centralizado na peça" já escolhido.

## [3.13.0] - 2026-12-26

Peça colorida com a segunda cor mais presa, e escolha da posição do Braille nos Blocos Iônicos.

### Corrigido
- **Aderência das partes coloridas** (Gerador Braille e Blocos Iônicos). O texto da frente entra 1,5 mm no corpo (antes, 0,65 mm), e cada bolinha do Braille continua para dentro como um pino de 1,5 mm (antes, 0,1 mm), para não descolar. Em peças finas ou com o verso muito fundo, o encaixe diminui para não encontrar a gravação de trás. A parte de fora das bolinhas não muda.
- **Braille longo nos Blocos Iônicos.** Fórmulas como SO₄²⁻ e NO₃⁻ não cabiam na largura do ânion e davam erro. Agora o Braille passa para duas linhas quando há altura, quebrando antes da carga ou entre elementos.

### Adicionado
- **Posição do Braille nos Blocos Iônicos**: centralizado na peça, como no Gerador Braille, ou abaixo do texto, como antes.

### Alterado
- Os Blocos Iônicos já vêm com o **Braille ligado e centralizado**. Nessa posição a fórmula da frente fica nivelada com a face no Colorido 3MF. No Monocor STL a frente leva só o Braille, e a fórmula fica gravada no verso: letras em relevo sob as bolinhas atrapalhariam a leitura tátil.
- O **Monocor STL** do Gerador Braille não mudou.

## [3.12.0] - 2026-12-25

Métricas de uso com Umami, para saber o que é baixado e quais páginas são usadas.

### Adicionado
- Contagem de visitas, páginas e duração com Umami Cloud, sem cookies.
- Evento a cada download (STL, 3MF e manual). O texto digitado no gerador Braille não é enviado.
- `?metricas=off` deixa o navegador fora da contagem do Umami; `?metricas=on` volta a contar.

### Alterado
- Os eventos dos Dados Radioativos passam do Vercel Analytics para o Umami.

### Segurança
- A CSP libera somente `cloud.umami.is` (script) e `gateway.umami.is` (envio).

## [3.11.0] - 2026-12-25

Peça colorida refeita: texto branco na frente, verso sem cor e arquivo separado em partes.

### Alterado
- **Placa Braille colorida.** O texto do verso continua gravado, mas sem cor. O mesmo texto agora aparece também na frente, na segunda cor, nivelado com a face reta da placa (0,65 mm de profundidade, sem relevo que atrapalhe a leitura tátil dos pontos). Com o texto no verso desligado, a peça colorida ainda leva o texto na frente.
- **Baixar Colorido 3MF** no lugar do OBJ. O corpo (com o verso gravado), o texto da frente e os pontos Braille são partes separadas, cada uma de uma cor só.
- **Blocos Iônicos coloridos** seguem a mesma regra: fórmula da frente e Braille na segunda cor, verso sem cor. Fórmula gravada na frente recebe um fundo colorido de 0,4 mm.
- **Segunda cor sempre branca**, também no tema roxo (antes, verde-limão). Só muda para cinza-escuro quando a própria peça é clara.
- O **Monocor STL** não mudou.

### Desempenho
- **Importação no Bambu Studio.** No OBJ, o programa junta tudo num objeto só e calcula e pinta a cor triângulo por triângulo. No 3MF, uma parte de cor única recebe o filamento inteiro, sem essa etapa.

### Corrigido
- **Malha fechada na peça colorida.** As emendas deixadas pelo corte das letras são costuradas, e as partes chegam ao fatiador sem arestas abertas.

### Manutenção
- Geração das partes em `src/gerador3d/partes.js` e do 3MF em `src/gerador3d/arquivo3mf.js` (com `fflate`, que já vinha junto do visualizador). Saem a classificação de triângulos por cor e o OBJ.

## [3.10.0] - 2026-12-24

Peças baixadas em pé, versão colorida em OBJ e um gerador Braille mais claro para quem chega.

### Adicionado
- **Baixar Colorido OBJ** (Gerador Braille e Blocos Iônicos): a mesma peça do STL, com os pontos Braille e as letras em outra cor. É um arquivo só, com a cor gravada em cada vértice, formato que o OrcaSlicer e o Bambu Studio leem ao abrir. O download de sempre passa a se chamar **Baixar Monocor STL**.
- **Switch Monocor/Colorida** no visualizador 3D, no estilo do switch azul/roxo da paleta. A segunda cor é escolhida para contrastar com a cor da peça.
- **Números sobrescritos** (⁰ a ⁹) no texto explicativo e como botões clicáveis, ao lado dos subscritos.

### Corrigido
- **"Como o gerador entendeu" mostra a equação inteira.** Antes os sinais (`+`, `=`) e as setas sumiam: "NaOH(s) + HCl(aq) → ..." aparecia sem o "+" e sem a "→". O Braille e a peça já saíam certos.
- **Texto Braille (Unicode) sem quebra que ninguém digitou.** A quebra automática em 25 celas existe para a peça caber na impressora e não entra mais no texto copiado.
- **Quadro 2D**: a seta de duas celas não se separa mais entre duas linhas, e a quebra automática é identificada ("linha 2 da peça", "Recuo").
- **Equipe**: David Fiocchi é graduando em Ciências Matemáticas e da Terra.

### Alterado
- **STL em pé.** Placas Braille e Blocos Iônicos voltam a ser baixados em pé, com o Braille virado para a frente da mesa, como no visualizador e nas Instruções (desde a 3.9.0 saíam deitados). Giroscópios e réguas continuam deitados.
- **Texto inicial** do gerador: "NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)" no lugar de "Fe(OH)2".
- **Texto em Relevo no Verso**: os parâmetros começam minimizados, com um botão "⌄" para abrir, e a fonte inicial é Arial Black.

### Manutenção
- Testes da posição em pé, das cores do OBJ, da leitura da equação e do Unicode sem quebra.

## [3.9.2] - 2026-12-21

### Corrigido
- **Menu "Materiais Didáticos" no celular.** Num toque, o menu abria e fechava na mesma hora (o toque contava como "passar o mouse" e depois como clique). Agora abrir passando o mouse vale só para mouse; no celular, um toque abre e outro fecha.
- **Página "sobrando" para o lado no celular.** O submenu fechado continuava ocupando espaço invisível e deixava a página 21 px mais larga que a tela de 360 px, com rolagem horizontal. Fechado, ele agora não ocupa espaço, e aberto não passa de 85% da largura da tela.

### Manutenção
- Teste no navegador em tamanho de celular: sem rolagem horizontal e menu abrindo com um toque.

## [3.9.1] - 2026-12-21

Correção urgente de endereços depois da publicação da 3.9.0.

### Corrigido
- **Páginas das cartas (QR code) e página 404 voltaram a abrir.** A opção "cleanUrls" da Vercel, ligada na 3.9.0, fazia os endereços das cartas e qualquer endereço errado darem a tela de erro da Vercel em vez do site. Agora cada página principal é entregue pelo seu próprio HTML (com título e descrição para o Google) e todo o resto vai para o site, que mostra a carta ou a página 404 temática.

### Manutenção
- Teste automático que confere se o `vercel.json` cobre todas as páginas do site.

## [3.9.0] - 2026-12-21

Revisão completa do Braille pela Grafia Química, celas nas medidas da norma, geração 3D sem travar a página, modo offline e as melhorias do diagnóstico de 20/12/2026.

### Corrigido
- **Braille da química reescrito pela Grafia Química Braille (3ª ed., 2017).** Íons com carga (NH₄⁺ saía errado), coeficientes (2H₂O), índices, grupos entre parênteses, estado físico `(aq) (s) (l) (g)`, elétron (e⁻) e equações agora seguem a norma (issues #6, #7 e #8).
- **Sinais de equação**: `+`, `=`, `→` (também digitado como `->`) e `⇌` (`<=>`), com uma cela vazia de cada lado; fórmula no meio do texto ganha duas celas vazias.
- **Português**: "à", "ü", hífen, aspas, asterisco e porcentagem passam a sair no Braille correto; caracteres sem equivalente são avisados em vez de sumirem.
- **Download antigo (issue #3).** Se você muda o texto ou as medidas depois de gerar, o botão de download vira "Você mudou a peça: gerar de novo"; não é mais possível baixar o modelo velho.
- **Peças baixadas deitadas.** O STL agora sai na posição de impressão (deitado, centralizado, apoiado na mesa), igual ao visualizador. Antes algumas peças vinham em pé.
- **Botão "Ouvir"** encontra a voz em português já no primeiro clique.
- **Textos**: "Constant", "Ministério", "Ciências Matemáticas", e-mail da Eduarda, link do GitHub no rodapé (V.3.0) e link da Grafia no README.
- **Sugestões químicas** conferem também fórmulas com grupos, como (NH₄)₂SO₄.

### Acessibilidade
- **Celas nas medidas das Normas Técnicas** por padrão: ponto de 2 mm, altura 0,65 mm, 2,7 mm entre pontos, 6,6 mm entre celas, 10,8 mm entre linhas. Botão "Voltar às medidas da norma".
- **Prévia falada**: o botão "Ouvir as celas" lê cada cela e seus pontos; opção "Ler ao gerar".
- **Paleta de acessibilidade**: bolinhas para protanopia (P), deuteranopia (D), tritanopia (T) e acromatopsia (A), e uma bolinha de alto contraste (óculos) para baixa visão, que reforça bordas, sublinha links e destaca o foco.
- "Como o gerador entendeu": mostra a interpretação da fórmula antes de gerar e avisa quando ela é ambígua.

### Desempenho
- **Geração 3D em segundo plano (Web Worker, issue #10).** A página não trava mais durante a geração, e há um botão Cancelar.
- **Geração mais rápida**: pontos Braille montados de uma vez só; um texto de 142 caracteres caiu de 7,8 s para 2,4 s (com quebra de linha).
- **Visualizador 3D carregado só depois de gerar a peça**, deixando a primeira abertura do site mais leve.
- **Logos coloridas e arquivos sem uso fora do site** (pasta `legado/`, 7,5 MB a menos no deploy).

### Adicionado
- **Quebra de linha automática** por largura, como numa reglete (padrão 25 celas, ajustável de 5 a 60), sem quebrar fórmulas; continuação de equação com recuo de 2 celas (issue #11).
- **Aviso laranja de tamanho**: peça maior que 25 cm avisa que pode não caber na mesa (Bambu Lab A1/P1S 25,6 cm, Anycubic Kobra X 26 cm). Estimativa do tamanho da placa antes de gerar.
- **Analisador de fórmulas** (ideia do David Fiocchi): reconhece coeficiente, elemento, índice, grupo, carga e estado físico; alimenta as sugestões e o nome do arquivo.
- **Nome do arquivo pela fórmula**, com transliteração segura (ideia do PR #23): `MatrizBraille_NH4+.stl`, `BlocoIonico_Fe(3+)_cation3.stl`.
- **Sinais rápidos** no gerador: ⁺ ⁻ ² ³ + = → ⇌.
- **Modo offline (PWA)**: depois da primeira visita, o site abre e gera peças sem internet; aviso quando a conexão cai.
- **Página 404 temática** ("Erro 404: teste negativo") com atalhos.
- **SEO**: título, descrição, imagem e endereço canônico próprios em cada página, `sitemap.xml` e `robots.txt`.
- **Parcerias**: bloco "Peça um Kit" (orçamento pelo WhatsApp, loja no Mercado Livre e Shopee em breve) e "Onde imprimir em 3D no Rio de Janeiro" (Casa Firjan, GETs, IFRJ, Naves do Conhecimento/JCC 2026, Fab Labs) com links do Google Maps.
- **Achou um Bug?**: bloco "Imprimiu? Mostre para a gente!" com formulário de relato de uso em sala de aula, para a pesquisa do projeto.
- **Dados Radioativos**: dois 3MF, monocor (Ender, Bambu sem AMS) e multicor (Bambu com AMS, Kobra X), com o tamanho no botão; botão do manual aparece quando o PDF estiver no site.
- **Saiba Mais**: parceria formalizada com o Instituto Benjamin Constant, validação com pessoas cegas e daltônicas em 2027 e revisão por professor de química do IBC.
- Ficha de revisão do Braille para o IBC (`docs/revisao-ibc.md`), `CONTRIBUTING.md` com o guia "como adicionar um material didático novo", modelos de issue e de pull request.

### Alterado
- Materiais em validação mostram um texto de prévia ("em teste em sala de aula") e ficam fora dos buscadores.
- Grade do visualizador 3D com 25 cm, o tamanho de referência da mesa.
- Área principal com altura mínima, evitando o rodapé "pulando" durante o carregamento.

### Removido
- Recurso de Realidade Aumentada escondido dos visitantes enquanto está em desenvolvimento.
- Código antigo do cabeçalho (logos coloridas) e o arquivo `downloads/dados-radioativos/dados-radioativos.3mf`, substituído pelas versões monocor e multicor.

### Manutenção
- Um contexto React por ferramenta (Gerador, Blocos Iônicos, Giroscópio, Réguas): as peças não somem ao trocar de aba.
- Arquivos sem uso movidos para `legado/` com nomes sem espaço e sem acento (tabela de correspondência em `legado/README.md`).
- 161 testes Vitest (78 casos difíceis de Braille) e testes de navegador com Playwright no CI (gerar e baixar, issue #3, aviso de 25 cm, 404, SEO, alto contraste, modo offline).

## [3.8.1] - 2026-12-20

As abas Parcerias, Equipe e Achou um Bug? voltam ao visual que tinham antes da 3.8.0.

### Alterado
- **Parcerias, Equipe e Achou um Bug? restauradas.** Essas três abas têm um estilo próprio (ícones grandes, texto centralizado, cartões da equipe separados) e ficam como estavam na versão 3.7.1, a pedido do autor. As demais abas continuam no padrão de "Sobre o Projeto".

## [3.8.0] - 2026-12-20

Todas as abas passam a seguir o mesmo padrão visual da aba "Sobre o Projeto".

### Alterado
- **Visual padronizado em todas as abas.** Gerador Braille, Blocos Iônicos, Dados Radioativos, Giroscópio Atômico, Réguas Químicas, Instruções, Saiba Mais, Parcerias, Equipe, Achou um Bug? e os materiais em desenvolvimento agora usam o mesmo cabeçalho (título grande + subtítulo na cor principal + linha divisória), o mesmo espaçamento interno, os mesmos subtítulos de seção e o mesmo texto de parágrafo (cinza-escuro, justificado, com entrelinha confortável).
- **Gerador Braille ganhou título visível** ("Gerador Braille 3D") e subtítulo; antes o título existia só para leitores de tela.
- **Parcerias e Achou um Bug? alinhadas à esquerda**, como as outras abas, sem os ícones grandes centralizados. O botão do PIX usa a cor principal do site.
- **Equipe em uma caixa só**: cabeçalho e cartões dos membros ficam dentro do mesmo painel.
- **Caixas de aviso** dos geradores (Blocos, Réguas, Giroscópio) usam a barra lateral na cor principal, igual às demais chamadas do site.
- Tamanhos de letra das Instruções igualados ao restante do site (o texto pequeno ficou no tamanho normal).
- Subtítulos das seções de Dados Radioativos e Blindagem de Chumbo com o mesmo tamanho e cor das outras abas.

### Corrigido
- **Materiais em desenvolvimento sem título.** Dados Iônicos, Kit Geometria Molecular, Carimbos Atômicos e Spinner Elementar mostravam a página sem o nome do material e sem a paleta de cores. Agora mostram o nome e seguem o padrão.
- Erro de digitação "proprios" → "próprios" nos Blocos Iônicos.

### Manutenção
- Novo `src/components/common/PainelAba.jsx` com as peças do padrão (`PainelAba`, `CabecalhoAba`, `SecaoAba`, `DestaqueAba`, `TEXTO_ABA`). Para mudar o visual de todas as abas, edite só esse arquivo.
- Novo `src/components/common/MaterialEmDesenvolvimento.jsx`, usado pelas quatro páginas de materiais ainda sem gerador.

## [3.7.1] - 2026-12-20

Correção do quadro 2D das Réguas Químicas, que ficava gigante.

### Corrigido
- **Quadro 2D e página das Réguas Químicas muito largos.** Com as 15 formas da "Régua base", a barra de formas esticava a página inteira (num celular de 390 px, a página passava de 1.500 px de largura), o quadro 2D ficava enorme e a seleção das formas ficava difícil de usar. A causa: os blocos do formulário são `<fieldset>`, que por padrão do navegador não encolhem abaixo da largura do conteúdo. Agora eles ficam limitados à largura da página e a barra rola para o lado.

### Alterado
- **No máximo 9 formas por linha na barra** (na Régua base, de Pentágono até Cicloexano barco); as outras aparecem rolando a barra para o lado. Em telas estreitas os quadrinhos não ficam menores que 64 px, então cabem menos por vez.

## [3.7.0] - 2026-12-20

Réguas Químicas a partir do modelo base do autor: escala em relevo positivo ou negativo e os recortes originais.

### Adicionado
- **Relevo da escala positivo ou negativo.** No positivo (novo padrão, igual ao modelo base), a faixa da escala é rebaixada e os traços, os números e uma borda elevada ficam em alto, na altura da régua, então a régua continua lisa para desenhar e a escala aparece bem com troca de filamento. No negativo, os traços e os números são gravados para dentro, como na versão 3.6.0. Rebaixo/profundidade de 0,2 a 1,5 mm (padrão 0,55 mm) e borda elevada de 0 a 2 mm (padrão 0,8 mm).
- **Categoria "Régua base" na barra de formas**, com os 15 recortes do modelo base nos contornos exatos do STL enviado pelo autor: pentágono, hexágono, heptágono, octógono, círculo, cicloexano cadeira e barco, hexágono alongado, paralelogramo, cadeia carbônica, ramificação, projeção de Fischer, etano em cunhas tracejadas, geometria trigonal (com os ângulos) e geometria octaédrica (com cunhas cheias e tracejadas).
- **"Voltar ao modelo base"** volta às medidas de 9 × 6 cm e coloca cada recorte na mesma posição do modelo base.

### Alterado
- **A régua padrão agora é o modelo base**: 9 × 6 cm, 1,8 mm de espessura, cantos com raio de 6 mm, escala de 0 a 8 cm com o zero a 5 mm da ponta, faixa de 10 mm, traços de 0,5 mm (2,95 mm por milímetro, 3,95 mm no meio centímetro e 5,45 mm no centímetro, contando da borda), números com 3,5 mm de altura e assinatura do verso a 0,5 mm de profundidade. O quadro 2D já abre com os recortes do modelo base.
- A área útil dos recortes vai até 1 mm da faixa da escala e das pontas (como no modelo base). Sem uma das escalas, ela se afasta dos cantos arredondados.
- A largura das marcações vai até 0,8 mm.

### Manutenção
- Contornos da régua base em `src/reguaFormasBase.js` (gerado a partir da face de cima do STL). Novos campos `relevoEscala` e `moldura` em `calcularMedidasRegua`.
- Testes: medidas do padrão (90 × 60 × 1,8 mm), medidas externas iguais nos dois relevos, rebaixo do positivo maior que a gravação do negativo e todos os recortes do modelo base dentro da área útil.

## [3.6.0] - 2026-12-20

Novo gerador: Réguas Químicas, com quadro 2D para montar os recortes.

### Adicionado
- **Réguas Químicas** (Materiais Didáticos → Réguas Químicas). Gera uma régua estêncil com escala milimétrica gravada e recortes vazados que atravessam a peça, para desenhar estruturas químicas, vidrarias e formas geométricas com caneta ou lápis. O modelo padrão segue a régua base das fotos: 8,5 × 5,5 cm, escala de 0 a 8 cm nas duas bordas.
  - **Medidas de 0,5 em 0,5 cm**: comprimento (X) e largura (Y) de 2 a 20 cm, sempre em passos de 0,5 cm, e espessura (Z) de 1,2 a 6 mm. O zero fica a 2,5 mm da ponta, então a escala sempre termina num traço de meio centímetro ou de centímetro, sem marcação quebrada.
  - **Escala tipo trena**: um traço por milímetro, traço médio a cada 0,5 cm e traço longo com número a cada centímetro. Escala na borda de cima e, opcionalmente, na de baixo (girada 180°, lê-se virando a régua). Largura e profundidade das marcações ajustáveis.
  - **Espessura das linhas**: largura das fendas vazadas (cadeias, ligações, anel aromático) de 0,6 a 3 mm, com atalhos para caneta 0,5 mm, 0,7 mm, 1,0 mm e lápis. As formas de traço mudam de tamanho junto, para o desenho continuar proporcional.
  - **Quadro 2D**: a régua desenhada em escala, com a área útil marcada. As formas são arrastadas da barra para o quadro (ou adicionadas com um clique/toque), movidas com o mouse ou o dedo e redimensionadas pela bolinha do canto. Ao clicar numa forma, ela ganha contorno pontilhado e mostra as medidas **X em vermelho e Y em verde** (as mesmas cores dos eixos da malha 3D). No painel da forma selecionada dá para digitar largura, altura e posição, manter a proporção, girar de 5 em 5°, duplicar, centralizar e remover. A tela avisa quando um recorte passa da área útil.
  - **Barra deslizante com formas prontas**: triângulo, quadrado, pentágono, hexágono (15 × 17,32 mm), heptágono, octógono, círculo; cadeia carbônica simples, ramificação, ligações dupla e tripla, anel aromático (estilo estêncil, com pontes para o miolo não cair), cicloexano em cadeira e em barco, seta de reação; Erlenmeyer, béquer, tubo de ensaio e balão volumétrico.
  - **Envio de silhuetas em PNG, JPG ou SVG**: as partes escuras (ou opacas, num PNG transparente) viram o recorte; opção "Inverter cores" para desenho claro em fundo escuro. A imagem é recortada rente à forma e entra na aba "Minhas imagens" da barra, para ser usada quantas vezes quiser. Scripts dentro de SVG são removidos.
  - **Sai deitada**: a pré-visualização mostra a régua deitada sobre a grade e o STL baixado já vem na posição de impressão (apoiada em Z = 0, escala para cima), sem risco de imprimir na orientação errada.
  - **Assinatura no verso**: "Criado por André Gaito" gravado em baixo-relevo na face de baixo, sob a faixa da escala (onde nunca há recortes), espelhado para ler certo ao virar a régua. O texto diminui sozinho em réguas curtas. Sempre sobra ao menos 0,4 mm de material entre as gravações da frente e do verso.

### Acessibilidade
- No quadro 2D cada recorte é focável pelo teclado: Tab escolhe, setas movem 0,5 mm (Shift + seta, 5 mm), Delete apaga, Esc tira a seleção. O leitor de tela anuncia nome, medidas e posição de cada recorte e avisa quando ele passa da área útil.

### Alterado
- `StlViewer3D` e `StlModel` aceitam `deitado` (mostra a peça deitada; as dimensões continuam nos eixos do arquivo STL) e `baixarModeloSTL` aceita `{ reorientar: false }`. As outras páginas não mudam.

### Manutenção
- Medidas e regras em `src/reguaLayout.js`; formas prontas em `src/reguaFormas.js`; geometria em `src/regua3d.js`; silhuetas (canvas) em `src/utils/silhueta.js`; estado em `src/hooks/useRegua.js`; quadro e barra em `src/components/regua/`.
- Novo `gerarTextoContorno2D` em `src/textoRelevo3d.js` (o contorno do texto sem extrudar), usado pelos números da escala e pela assinatura.
- Testes em `src/__tests__/regua.test.js`: passos de 0,5 cm, início e fim da escala em todos os comprimentos, números de 0 a 8 na régua padrão, gravações que não se encontram, peça deitada com as medidas certas, recorte passante, assinatura no verso e tamanho das formas.

## [3.5.0] - 2026-12-17

Texto gravado no verso dos Blocos Iônicos.

### Adicionado
- **Texto Gravado no Verso** nos Blocos Iônicos (novo item 5 do formulário), como já existe no Gerador Braille. A mesma fórmula é gravada para dentro (relevo negativo) na face de baixo do bloco, com a mesma fonte e o mesmo tamanho da frente. Assim os dois lados ficam escritos, e o verso não se desgasta com o uso: para apagar o texto seria preciso lixar o bloco inteiro até a profundidade da gravação, o que não acontece com o Braille e o texto em relevo da frente.
  - **Vem ligado por padrão**, com profundidade de **-0,65 mm**. A barra vai de **0 a -2 mm** (passo de 0,05 mm, também dá para digitar o valor). Em 0 mm nada é gravado.
  - O texto do verso fica espelhado de propósito: lê-se certo ao virar o bloco de cima para baixo (no eixo X), e o pino do cátion continua do lado direito, então a ordem cátion-ânion de um kit montado se mantém também pelo verso.
  - Sempre sobra ao menos 0,6 mm de material entre a gravação do verso e a face de cima (descontando a gravação da frente, se o texto da frente também for negativo). Acima disso a profundidade é limitada sozinha.
  - O verso não tem Braille, então o texto usa toda a área livre do bloco (no ânion, fora do rasgo). Se não couber, é reduzido só o necessário e a tela avisa.
  - A gravação fica rente à mesa de impressão: não precisa de suporte e não muda as medidas da peça.

### Manutenção
- Novos parâmetros `textoVersoAtivo` e `profundidadeVerso` em `geradorBlocoIonicoJSCAD` (que agora devolve também `verso`), padrão `PADROES_BLOCO_IONICO.profundidadeVerso` e `PAREDE_MINIMA_VERSO` em `src/blocoIonicoLayout.js`.
- Testes em `src/__tests__/blocoIonico.test.js`: ligado por padrão com 0,65 mm, medidas da peça iguais com e sem o verso, profundidade de 0 a -2 mm, limite de parede mínima e espelhamento (o alto do texto fica no Y menor do modelo). Nos testes, o texto vetorial é substituído por uma forma simples, porque ele depende do canvas do navegador.

## [3.4.0] - 2026-12-16

Novo gerador: Giroscópio Atômico.

### Adicionado
- **Giroscópio Atômico** (Materiais Didáticos → Giroscópios Atômicos). Gera um giroscópio que representa o átomo pelo modelo de camadas: no centro, o núcleo com o símbolo, o número atômico e a massa atômica em relevo; em volta, um anel para cada camada eletrônica (K, L, M, N, O, P, Q), com uma bolinha em relevo para cada elétron. A peça imprime de uma vez, já montada e sem suporte (print-in-place).
  - **Lista com os 118 elementos**, do Hidrogênio ao Oganessônio, que desce como o seletor de fontes de um editor de texto. Dá para filtrar digitando o nome, o símbolo ou o número atômico. Ao escolher um elemento, o símbolo, o número atômico, a massa e a distribuição por camada são preenchidos sozinhos.
  - **Tudo editável**: uma barra deslizante por camada (de 0 ao máximo da camada: K 2, L 8, M 18, N 32, O 32, P 18, Q 8), número de camadas, símbolo, número atômico e massa em texto livre. Serve para elementos fictícios, íons e estados excitados. Camada com 0 elétron não gera anel. Quando o total de elétrons difere de Z, a tela avisa que o modelo representa um cátion ou ânion e mostra a carga.
  - **Massas atômicas da IUPAC/CIAAW (tabela de 2024)**, com todas as casas publicadas (ex.: He = 4.002602) e as revisões de 2024 de Zr, Gd e Lu. Elementos publicados como intervalo usam o valor convencional da IUPAC (ex.: H = 1.008). Elementos sem massa padrão mostram o número de massa do isótopo mais estável entre colchetes (ex.: Tc = [97]). Opção de arredondar para 1 a 4 casas e de usar vírgula ou ponto.
  - **Distribuição eletrônica real** do estado fundamental, inclusive as exceções que o diagrama de Linus Pauling não prevê (Cr 2-8-13-1, Cu 2-8-18-1, Pd 2-8-18-18, La, Ce, Gd, actinídeos...).
  - Número atômico depois do símbolo, em cima (H¹, padrão), antes do símbolo, embaixo (₁H), ou sem número.
  - **Vista de cima ao vivo**: um desenho do giroscópio que muda na hora a cada ajuste, antes de gerar o 3D.
  - Medidas ajustáveis: raio do núcleo, largura dos anéis, espessura, folga entre anéis, tamanho das bolinhas, relevo e tamanho do texto. O texto é reduzido automaticamente quando não cabe no núcleo.
- **Como o giroscópio gira**: cada peça fica presa à de fora por dois pinos cônicos a 45° (imprimem deitados sem suporte), com eixos alternados (X, Y, X...). As faces de dentro e de fora das peças são trechos de esferas concêntricas, então a folga é a mesma em qualquer ângulo e cada anel dá a volta completa sem enroscar.

### Acessibilidade
- Elétrons em relevo (bolinhas) e texto em relevo, para leitura pelo tato.
- A lista de elementos segue o padrão combobox do WAI-ARIA: funciona só com o teclado (setas, Home/End, Page Up/Down, Enter, Esc) e é anunciada pelos leitores de tela. O desenho da vista de cima tem descrição em texto com os elétrons de cada camada.
- As barras de elétrons anunciam o valor como "elétrons" (nova opção `unidadeFalada` do `ConfigSlider`).

### Manutenção
- Tabela dos elementos em `src/data/elementosQuimicos.js`; medidas e regras em `src/giroscopioLayout.js`; geometria em `src/giroscopio3d.js`; estado em `src/hooks/useGiroscopio.js`; lista suspensa em `src/components/common/SeletorElemento.jsx`.
- Testes automáticos em `src/__tests__/giroscopio.test.js`: soma das camadas = Z nos 118 elementos, exceções de distribuição, massas revisadas, todos os elementos cabem com as medidas padrão, peças vizinhas não se tocam e os pinos entram na peça de dentro.

## [3.3.3] - 2026-12-16

Paleta de cores RGB no estilo "RGB gamer" e correção do ciclo que parava ao trocar de página.

### Corrigido
- **Ciclo RGB parava ao trocar de aba do site.** O efeito arco-íris rodava dentro do seletor de cores de cada página; ao navegar, o seletor era recriado, esquecia que o modo RGB estava ligado e o site ficava parado na última cor. Agora o ciclo roda no topo do site (`src/App.jsx`) e continua ao trocar de página, ao recarregar e ao voltar ao site depois (a escolha fica salva no navegador). Ele só para quando o visitante escolhe uma cor sólida da paleta, usa a "Cor Livre (RGB)" ou clica no switch azul-roxo.
- O ciclo segue o relógio, não um contador: se o navegador pausar a aba em segundo plano ou um quadro atrasar, a cor volta ao ponto certo do espectro em vez de pular ou travar.

### Alterado
- **Transição muito mais suave.** A cor era trocada a cada 0,8 s em saltos de 20° na roda de cores (18 cores por volta). Agora ela é atualizada a cada 80 ms em passos pequenos, e a transição de cor do CSS completa o movimento entre um passo e outro. Uma volta completa leva 14 s.
- **Espectro mais amplo e variado.** As cores são puras e saturadas, como LEDs RGB de computador: vermelho, laranja, amarelo, lima, verde, ciano, azul-celeste, azul, violeta, magenta e rosa. O ritmo do ciclo é medido no espaço de cor OKLab, que segue a percepção humana: antes o verde e o ciano demoravam e o laranja, o amarelo e o violeta passavam quase sem ser vistos; agora a cor muda sempre no mesmo ritmo percebido e cada faixa do espectro aparece por um tempo parecido.
- O botão "Arco-Íris (RGB)" da paleta passou a mostrar a roda de cores completa.

### Desempenho
- No modo RGB, a cor dos Blocos Iônicos segue a última cor sólida escolhida, para o modelo 3D não ser recriado a cada passo do ciclo.

### Acessibilidade
- Quem ativou "reduzir movimento" no sistema continua sem o efeito arco-íris, mesmo que ele tenha ficado salvo de uma visita anterior.

### Manutenção
- Cálculo das cores do ciclo em `src/utils/cicloRGB.js` e estado do modo RGB compartilhado por `src/context/ModoRGBContext.js`.
- Testes automáticos do ciclo (espectro completo, cores vivas, passos sem saltos, volta fechada) em `src/__tests__/cicloRGB.test.js`.

## [3.3.2] - 2026-12-16

Carga empilhada sobre o índice nos Blocos Iônicos.

### Alterado
- **Formatação química da carga.** Quando a fórmula termina com um número subscrito seguido da carga (ex.: SO₄²⁻, NH₄⁺, PO₄³⁻), a carga agora fica empilhada logo acima do subscrito, alinhada com ele, em vez de vir depois dele. Subscrito e carga ganham um pequeno afastamento vertical para sobrar um vão visível e imprimível entre os dois. Sem subscrito antes (ex.: Ca²⁺, H⁺), a carga continua ao lado da letra.
- **Ordem da carga.** Uma carga digitada com o sinal antes do número (ex.: SO₄⁻², Fe⁺³) é escrita no bloco na forma química, número e depois sinal (SO₄²⁻, Fe³⁺). O Braille é o mesmo nas duas formas de digitar.
- O empilhamento vale também para o texto em relevo no verso do Gerador Braille, que usa o mesmo desenho de texto.

### Manutenção
- Testes do empilhamento (posição de cada trecho) e da reordenação da carga.

## [3.3.1] - 2026-12-16

### Alterado
- **Texto em relevo no verso ligado por padrão** no Gerador Braille, já com os valores práticos de impressão (-0,60 mm de relevo e 6,30 mm de tamanho). Assim ninguém esquece de ligar a opção e, depois de impresso, cada bloco continua identificável por alunos e professores que não leem Braille. Quem não quiser o texto pode desmarcar a opção.

## [3.3.0] - 2026-12-16

Correção do texto e padronização das medidas dos Blocos Iônicos.

### Corrigido
- **Texto dos blocos quebrado.** Cada letra era montada a partir da fonte de traços do JSCAD, mas o código só desenhava o primeiro trecho de cada traço: um "O" (21 pontos) virava um risquinho, e quase todas as letras saíam incompletas. O texto agora usa o mesmo contorno vetorial do texto no verso do Gerador Braille, com letras completas e lisas.
- **Fonte escolhida era ignorada.** O seletor "Fonte do Texto no Bloco" não tinha efeito; agora a fonte escolhida é usada no modelo 3D.
- **Cargas sobrescritas.** ², ³ e ¹ saíam do tamanho das letras normais e os sinais ⁺/⁻ dependiam da fonte. Agora todo sobrescrito sai menor e elevado, e um + ou - digitado no fim da fórmula (ex.: H+, Cl-) também vira sobrescrito.
- **Braille virava furo.** Com o texto gravado para dentro (relevo negativo), os pontos Braille também eram escavados. Agora o Braille sai sempre em relevo.
- **Texto e Braille fora do bloco.** As posições eram fixas (ex.: Braille 10 mm abaixo do centro), então em blocos baixos ou fórmulas longas o conteúdo saía da peça ou se sobrepunha. Agora texto (em cima) e Braille (embaixo) são centralizados juntos na área livre do bloco, descontando o rasgo do ânion, com margem de 2,5 mm.
- **Valores das barras não batiam.** As barras de dimensão andavam de 0,5 em 0,5 mm, então os padrões 55,9 mm e 9,1 mm mudavam ao mexer na barra. O passo agora é 0,1 mm.

### Alterado
- **Medidas padronizadas.** Todo bloco tem o corpo com exatamente a largura e a altura × carga escolhidas. O pino do cátion sai com exatamente a largura e a altura do encaixe, e o rasgo do ânion tem o tamanho do pino mais a folga, em Y e em profundidade. Cátion e ânion encaixados medem 2 × largura. As medidas padrão continuam as mesmas (55,9 × 25 × 5 mm, encaixe 9,1 × 11 mm, folga 0,15 mm), então peças já impressas continuam encaixando.
- **Tamanho do texto fixo.** O texto passa a ter o mesmo tamanho em todos os blocos (altura da maiúscula, padrão 8 mm). Se a fórmula não couber, ela é reduzida só o necessário e a tela avisa o tamanho usado.
- Braille dos blocos com as mesmas medidas do Gerador Braille (ponto de 1,9 mm, 0,75 mm de altura, 2,5 mm entre pontos, 6 mm entre celas).

### Adicionado
- Campo **Folga do Encaixe** (0 a 1 mm) para ajustar o aperto do encaixe à impressora.
- Campo **Tamanho do Texto** (3 a 20 mm).
- Quadro **Peça final** com as medidas reais da peça (X × Y × Z) atualizadas ao vivo.
- Verificação das medidas: encaixe mais alto que a faixa de carga (sem 1,5 mm de parede acima e abaixo) ou mais largo que metade do bloco, e Braille mais largo que o bloco, mostram uma mensagem explicando o que ajustar, em vez de gerar uma peça defeituosa.
- No texto do verso do Gerador Braille, as cargas sobrescritas (⁺, ⁻, ², ³...) também passam a sair menores e elevadas.

### Manutenção
- Regras de medida e posicionamento dos blocos em `src/blocoIonicoLayout.js`, sem depender do navegador.
- Testes automáticos das medidas dos blocos, do volume do pino e do rasgo, da posição do texto/Braille e dos sobrescritos (`src/__tests__/blocoIonico.test.js`).

## [3.2.2] - 2026-12-16

Ajustes no Gerador Braille pedidos depois da 3.2.1.

### Alterado
- **Padrões do texto no verso.** Ao ligar "Texto em Relevo no Verso", os valores já começam em **-0,60 mm** de altura do relevo (gravado para dentro da peça) e **6,30 mm** de tamanho do texto, medidas práticas para impressão 3D. O usuário continua podendo mudar os dois livremente.

### Adicionado
- **Números subscritos (₀ ₁ ₂ ₃ ₄ ₅ ₆ ₇ ₈ ₉).** Novo aviso "Atenção à Formatação" abaixo do campo da fórmula, no mesmo estilo do aviso dos Blocos Iônicos, explicando que basta digitar ou colar os números subscritos (ex.: Fe(OH)₂, H₂SO₄). Botões "Inserir" colocam o subscrito na posição do cursor.
- No texto do verso, os subscritos saem menores e rebaixados, como numa fórmula química escrita. Eles são desenhados a partir dos dígitos normais da fonte, então funcionam mesmo em fontes que não têm esses caracteres.
- No Braille, nada muda: um índice digitado como subscrito ou como número comum gera as mesmas celas.

### Manutenção
- Testes para a separação dos subscritos e para a equivalência no Braille.

## [3.2.1] - 2026-12-15

Correção do texto em relevo no verso do Gerador Braille.

### Corrigido
- **Texto no verso pixelado.** As letras eram montadas com quadradinhos de 0,35 mm, então ficavam serrilhadas e quanto menor o texto, pior. Agora o contorno de cada letra é extraído como vetor (curvas lisas) a partir da fonte escolhida, com a mesma qualidade em qualquer tamanho, inclusive em 2-3 mm.
- **Tamanho do texto não mudava.** O texto era reduzido para caber na altura da placa, então qualquer valor acima de ~4 mm saía igual. Agora o "Tamanho do Texto" é a altura real da letra maiúscula, em mm, e é respeitado: se o texto não couber, a placa cresce e o Braille fica centralizado nela.

### Adicionado
- **Valores digitáveis.** Todas as barras deslizantes (Gerador Braille e Blocos Iônicos) ganharam um campo onde o valor pode ser digitado pelo teclado (aceita vírgula ou ponto, Enter confirma, setas ↑/↓ ajustam). Valores fora do intervalo são limitados ao mínimo/máximo da barra.

### Alterado
- O tamanho mínimo do texto no verso passou de 3 mm para 2 mm.
- A geração do texto ficou mais leve: um único sólido extrudado em vez de centenas de blocos unidos.

### Manutenção
- Testes automáticos para a vetorização das letras (`src/__tests__/textoRelevo3d.test.js`).

## [3.2.0] - 2026-12-09

Entrega das melhorias da auditoria técnica de 08/12/2026 ([PR #30](https://github.com/andregaito/Gerador-3D-de-Quimica-para-Braille---V.3.0/pull/30)).

### Corrigido
- **Download dos Dados Radioativos.** O botão "Baixar Arquivo 3MF" entregava uma página HTML com extensão `.3mf`, porque o link apontava para `/downloads/dados_radioativos.3mf` e o arquivo estava em `/Downloads/dados_radioativos/Dados Radioativos - Remix Andre Gaito.3mf` (a Vercel diferencia maiúsculas). Arquivo movido para `public/downloads/dados-radioativos/dados-radioativos.3mf`.
- **Galeria dos Dados Radioativos.** As imagens `/images/dados/instrucao_1.png` e `_2.png` não existiam. A galeria passou a mostrar a montagem do dado e a foto dos dados impressos, com textos alternativos descritivos.
- **Manual de Regras (PDF).** O botão foi mantido e aponta para `public/downloads/dados-radioativos/manual-regras.pdf` (arquivo a ser adicionado).
- **Texto em relevo no verso.** A opção existia na tela, mas nunca era enviada ao gerador 3D; a peça saía sem o texto. Ao ligar a opção, o gerador também travava (`scale` com fator negativo é recusado pelo JSCAD); o espelhamento agora usa `mirrorY`.
- **Tradutor reverso Braille → português.** Palavras com "á" depois de duas letras (ex.: "Olá") viravam "Ol[". O tradutor agora só trata as duas letras anteriores como elemento químico quando elas existem na tabela periódica.
- **Blocos Iônicos.** O botão de rotação automática do visualizador 3D não fazia nada.
- **Realidade Aumentada (ajuste mínimo).** O scanner apontava para uma pasta (`/marcadores/baralho.mind`) em vez de um arquivo de marcador, e para modelos `.glb` vazios ou renomeados. Cada carta agora usa o próprio marcador (`public/marcadores/<carta>.mind`); cartas sem modelo 3D mostram o aviso "modelo em produção". A solução definitiva da AR fica para uma próxima versão.
- **Páginas das cartas Hibridização e Mudança de pH** exibiam o título "Ligação Covalente".
- **Tema preto:** o título do cabeçalho ficava escuro sobre fundo escuro.

### Segurança
- A-Frame 1.5.0 e MindAR 1.2.5 deixaram de ser carregados de CDNs externas (`aframe.io`, `jsdelivr`) em todas as páginas. Agora ficam em `public/vendor/` e só são baixados quando alguém abre a câmera.
- Headers de segurança em `vercel.json`: `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` (câmera e microfone só para o próprio site) e `Cross-Origin-Opener-Policy`.
- O redirecionamento da Vercel não transforma mais um arquivo ausente em página HTML: arquivos inexistentes retornam erro 404.
- Dependências atualizadas: `react-router-dom` 6 → 7 (corrige 4 alertas de segurança), Vite 5 → 8, ESLint 8 → 10. `npm audit`: 0 vulnerabilidades.
- O visualizador 3D não baixa mais o mapa de iluminação HDR de uma CDN de terceiros.

### Acessibilidade
- O submenu "Materiais Didáticos" abre por clique, toque e teclado (Enter/Espaço) e fecha com Esc. Antes só abria com o mouse.
- Menu reescrito como lista de links com `aria-current="page"`, no lugar de papéis de "abas" que confundiam leitores de tela.
- Link "Pular para o conteúdo" no topo da página.
- O título da aba do navegador muda a cada página (ex.: "Gerador Braille | Química ao Alcance das Mãos") e o foco vai para o conteúdo, para o leitor de tela anunciar a troca.
- Mensagens de status e de erro anunciadas por regiões `aria-live`, sem janelas `alert()`. Ao gerar um modelo, o foco vai para a pré-visualização.
- Nomes acessíveis em botões só com ícone (microfone, paleta de cores, cores, interruptor de tema, rotação), sliders, campos de texto e seletores.
- O visualizador 3D deixou de esconder o botão de rotação dos leitores de tela; as dimensões da peça são lidas em texto.
- Contraste mínimo de 4,5:1 (WCAG AA) no texto do menu em todos os temas. Laranja, amarelo, ciano e lilás passam a usar texto escuro ou branco sólido.
- Textos de 9 a 11 px aumentados para no mínimo 12 px.
- Quem ativa "reduzir movimento" no sistema não vê o modo arco-íris nem animações.
- Cada cela Braille é anunciada com os pontos, ex.: "Letra F, pontos 1 2 4".

### Desempenho
- Cada página é baixada só quando é aberta (code splitting). JavaScript inicial: de 1.709 KB para 224 KB (77 KB compactado).
- O gerador 3D (JSCAD) só é baixado quando o visitante clica em "Visualizar STL".
- Logo do cabeçalho: de 1.253 KB para 34 KB. Favicon: de 888 KB (SVG) para 5 KB (PNG 48 px), com ícone para iPhone.
- O arquivo STL baixado agora é binário, cerca de 5 vezes menor que o STL em texto.
- Arquivos temporários dos modelos gerados são liberados da memória.
- Cache de longa duração para `/vendor/` e de 1 dia para downloads, marcadores e modelos.

### Adicionado
- Aviso quando o texto digitado tem caracteres sem representação em Braille (ex.: `→`), que antes sumiam da peça sem aviso.
- A cor escolhida para o site fica salva no navegador e volta na próxima visita.
- Página inicial com a lista de cartas.
- Aba "Achou um Bug?": link para abrir uma issue no GitHub (os três e-mails foram mantidos).
- Testes automáticos (Vitest, 41 casos): tradução Braille, tradutor reverso, sugestões químicas, rotas do menu e contraste das cores.
- CI no GitHub Actions: `lint`, `test` e `build` a cada envio e pull request.
- Este `CHANGELOG.md`.

### Alterado
- O endereço antigo da carta Blindagem de Chumbo redireciona para o atual.
- Páginas das cartas reescritas com Tailwind e as cores do tema.
- Metatags de compartilhamento (Open Graph/Twitter) apontam para o domínio atual `quimicaaoalcancedasmaos.vercel.app`; adicionadas descrição e URL canônica.
- README com instruções atualizadas (Node 20.19+, `npm ci`, comandos) e mapa das pastas.

### Removido
- Arquivos sem uso ou duplicados: `ligacao-covalenteTab.jsx`, `escudo-de-chumbo.jsx` (duplicava a Blindagem de Chumbo), `Materiais Didaticos.jsx` (vazio), `EmDesenvolvimentoTab.jsx`, `react.svg`, `vite.svg` e a função `baixarArquivoSTL`.
- Arquivos de 1 a 3 bytes usados como "pastas" em `public/` (`Downloads/Blocos`, `Blocos_Ionicos/Instruções`, `dados_radioativos/manual`, `Modelos-3D-Cartas/Estado-Inerte`, `ligacao-covalente.glb` vazio).
- Tags `<script>` de CDN no `index.html`.

### Manutenção
- `src/data/rotas.js` passa a ser a fonte única de rotas e menu: para criar uma página, basta editar esse arquivo.
- Pasta `src/tabs/Materiais Didaticos` renomeada para `src/tabs/materiais-didaticos`; imagens usadas no site renomeadas sem espaços nem acentos.
- `npm run lint` voltou a funcionar (configuração do ESLint 9+ com o pacote `globals`).
- `three-stdlib` declarado como dependência; `package-lock.json` versionado.
- Versão do `package.json`: 3.0.0 → 3.2.0.

## Versões anteriores

O histórico até a versão 3.1.87 está nas mensagens de commit do repositório.
