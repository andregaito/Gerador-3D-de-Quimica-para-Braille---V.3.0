# Química ao Alcance das Mãos 🤲⚛️
**Gerador 3D de Química para Braille**

🌐 **Site:** https://quimicaaoalcancedasmaos.com.br

Uma plataforma web open-source desenvolvida para democratizar o ensino acessível. Este sistema permite a conversão instantânea de fórmulas químicas e textos convencionais em modelos 3D de matrizes Braille, prontos para impressão. 

O gerador segue rigorosamente as diretrizes oficiais da **[Grafia Química Braille para Uso no Brasil](https://www.gov.br/ibc/pt-br/pesquisa-e-tecnologia/materiais-especializados-1/livros-em-braille-1/o-sistema-braille-arquivos/grafia-quimica-braille-para-uso-no-brasil-pdf.pdf/@@display-file/file)**, garantindo precisão técnica para educadores e alunos.

---

📖 Manual de Instruções
Veja como extrair o máximo potencial do gerador digital e realizar a impressão 3D das suas matrizes em Braille.

1. Como Usar os Recursos do Site
Gerador Braille 3D: Digite qualquer fórmula química, palavra ou texto longo no campo principal. O sistema aplicará as normas de grafia instantaneamente e montará o modelo 3D em tempo real. Clicando em "Visualizar STL" você avalia o resultado e, em seguida, basta clicar em Baixar Monocor STL (uma cor) ou Baixar Colorido 3MF (Braille e texto da frente em outra cor) para levar à impressora.

Leitura Tátil 2D: Abaixo do modelo 3D, você verá um mapa bidimensional das celas geradas, em que as bolinhas pretas indicam os pontos em relevo. É uma forma simples e visual de validar o que foi escrito e ajudar alunos ou educadores a se familiarizarem com a grafia Braille num primeiro momento.

Texto Braille (Unicode): Essa caixa gera o seu texto utilizando a fonte Unicode oficial do Braille digital. O botão "Copiar Texto Braille" permite que você copie os símbolos e cole-os diretamente em e-mails, redes sociais, documentos do Word ou painéis de comunicação.

Tradutor Reverso e Áudio: Achou uma frase em Braille na internet e quer saber o que está escrito? Basta colar os caracteres em braille na caixa "Digite o texto Braille". O site fará a leitura reversa traduzindo para o português no mesmo instante. Também é possível clicar em "Ouvir" para o sistema ditar o texto em voz alta para você.


2. Customização Ergonômica da Matriz
Ao abrir o painel de "Opções Avançadas de Impressão 3D" logo abaixo do campo de texto, você desbloqueia o controle de toda a geometria matemática da peça gerada: altura e diâmetro dos pontos, espessura da base, arredondamento das bordas, etc.

Por que isso é útil?

Acessibilidade sob medida: Alguns alunos com perda de sensibilidade tátil podem preferir que os pontos Braille sejam ligeiramente mais altos ou mais espaçados para facilitar a distinção.

Calibração do Bico da Impressora: Se estiver usando impressoras com bicos maiores (0.6mm ou 0.8mm) para imprimir mais rápido, você pode aumentar o Diâmetro do Ponto para evitar que fiquem finos ou falhados demais.


3. Guia de Impressão 3D (Fatiamento no OrcaSlicer)
⚠️ REGRA DE OURO: IMPRESSÃO SEMPRE NA VERTICAL (EM PÉ)
Ao exportar o arquivo 3D .stl e jogá-lo no software para impressão (fatiador), certifique-se de que a placa de texto está posicionada na vertical ("em pé") sobre a mesa, orientada ao longo do eixo Z.

Passo 1: Impressora
Abra o OrcaSlicer e selecione sua impressora na lista de dispositivos. O programa tem perfis prontos para máquinas modernas.

Passo 2: Filamento e Posição
Arraste o seu .stl para dentro da plataforma. Perceba que a peça já é gerada em pé. Utilize PLA ou PETG. Evite usar filamento ABS em impressoras de câmara aberta, pois a peça longa certamente sofrerá Warping (encolhimento do plástico, fazendo a base descolar da mesa).

Passo 3: Fatiamento da Peça 3D
No canto superior direito, clique em "Pré-Visualizar" (ou aperte Ctrl + R) para gerar as camadas de impressão. Confira se os pontos subiram de forma perfeitamente lisa na visualização e, em seguida, clique em Exportar Arquivo G-code para imprimir.


💡 Dica Extra: Impressão Multimaterial (Colorida)
Caso possua uma máquina multicolorida, você pode pintar os pontos Braille de outra cor usando a ferramenta do próprio fatiador. Isso gera um excelente contraste e ajuda incrivelmente alunos com baixa visão ou professores com visão regular a identificar os caracteres braille!

Por que NÃO imprimir a peça deitada de barriga na mesa?
Se a placa for impressa deitada horizontalmente, a ponta esférica de cada pontinho do Braille será fatiada em "degraus" por causa do empilhamento do eixo Z da impressora (conhecido como efeito escada ou staircasing). Esses micrômetros de plástico serrilhado deixam a superfície do Braille extremamente áspera e desconfortável, podendo até arranhar e machucar as pontas dos dedos da pessoa cega após minutos de leitura contínua.

A vantagem absoluta de imprimir EM PÉ:
Na vertical, os motores dos eixos X e Y desenham perfeitamente o arco contínuo e orgânico das bolinhas laterais. A extrusora faz movimentos arredondados contínuos e sobe de forma muito mais suave. O resultado final são semiesferas perfeitamente lisas, sedosas ao toque, e que garantem 100% de conforto e segurança na leitura tátil.

Ainda não possui um software fatiador?
Caso seja o seu primeiro contato com impressão 3D ou se você está estruturando um laboratório maker na sua escola, recomendamos o download do OrcaSlicer. Pois é uma das ferramentas de fatiamento de código aberto mais robusta e amigável no momento, já contendo perfis prontos e perfeitamente calibrados para praticamente todas as marcas do mercado.
https://www.orcaslicer.com/download/


📜 Licença
Este projeto é software livre e está licenciado sob os termos da GNU Affero General Public License V 3.0 (AGPLv3).
Você tem a liberdade de usar, estudar, compartilhar e modificar este sistema, garantindo que ele permaneça sempre de código aberto e gratuito para a comunidade educacional. Para mais detalhes, consulte o arquivo [LICENSE](LICENSE) no repositório.


## 🚀 Como Rodar o Projeto Localmente
O projeto usa [Vite](https://vite.dev/) + React. É preciso ter o **Node.js 20.19 ou mais recente**.

1. Clone o repositório:
   ```bash
   git clone https://github.com/andregaito/Gerador-3D-de-Quimica-para-Braille---V.3.0.git
   cd Gerador-3D-de-Quimica-para-Braille---V.3.0
   ```
2. Instale as dependências (usa as versões exatas do `package-lock.json`):
   ```bash
   npm ci
   ```
3. Comandos disponíveis:

   | Comando | O que faz |
   | --- | --- |
   | `npm run dev` | Abre o site em modo de desenvolvimento (http://localhost:5173) |
   | `npm test` | Roda os testes automáticos (tradução Braille, sugestões químicas, menu e contraste de cores) |
   | `npm run lint` | Verifica erros comuns no código |
   | `npm run build` | Gera a versão de produção na pasta `dist/` |
   | `npm run preview` | Abre a versão de produção localmente, com os mesmos headers de segurança da Vercel |

A cada envio para o GitHub, o GitHub Actions roda `lint`, `test` e `build` automaticamente (`.github/workflows/ci.yml`).

## 🗂️ Organização do Código

| Pasta / arquivo | Conteúdo |
| --- | --- |
| `src/data/rotas.js` | **Fonte única das páginas**: cada item gera a rota e o item do menu. Para criar uma página nova, edite só aqui. |
| `src/tabs/` | Uma página por arquivo (Gerador, Blocos Iônicos, Sobre...). `materiais-didaticos/` e `cartas/` agrupam as subpáginas. |
| `src/hooks/` | Estado e ações das ferramentas (`useBrailleGerador`, `useBlocoIonico`) e `usePersistedState` (salva a cor escolhida). |
| `src/utils/` | Funções puras: tradução Braille, tradutor reverso, sugestões químicas, download do STL, carregamento da Realidade Aumentada. Testes em `src/utils/__tests__/`. |
| `src/gerador3d/montagem.js` | Monta a malha das placas face por face, já fechada (sem uniões e cortes 3D). |
| `src/braille3d.js`, `src/textoRelevo3d.js` | Geometria 3D (JSCAD): placas Braille, blocos iônicos e texto em relevo. Só é baixado quando o usuário gera um modelo. |
| `src/components/` | Peças reutilizáveis: menu, cabeçalho, visualizador 3D, scanner de Realidade Aumentada. |
| `public/downloads/` | Arquivos para download (ex.: `.3mf` dos Dados Radioativos). Use nomes em minúsculas, sem espaços nem acentos. |
| `public/marcadores/` e `public/Modelos-3D-Cartas/` | Marcadores `.mind` e modelos `.glb` de cada carta (registre a carta em `src/components/ARScanner.jsx`). |
| `public/vendor/` | A-Frame 1.5.0 e MindAR 1.2.5 (Realidade Aumentada), servidos pelo próprio site e carregados só ao abrir a câmera. |
| `vercel.json` | Rotas do site e headers de segurança (CSP, proteção contra iframe, cache). |
