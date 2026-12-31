# Química ao Alcance das Mãos 🤲⚛️

**Gerador 3D de Química para Braille**

Criado e desenvolvido por **[André Vinnicios S. Gaito](https://github.com/andregaito)**, licenciando em Química na Universidade Federal do Rio de Janeiro (UFRJ).

🌐 **Site:** https://quimicaaoalcancedasmaos.com.br

Plataforma web gratuita e de código aberto que transforma fórmulas químicas e textos em modelos 3D com Braille, prontos para impressão. A escrita segue a **[Grafia Química Braille para Uso no Brasil](https://www.gov.br/ibc/pt-br/pesquisa-e-tecnologia/materiais-especializados-1/livros-em-braille-1/o-sistema-braille-arquivos/grafia-quimica-braille-para-uso-no-brasil-pdf.pdf/@@display-file/file)**, e as celas seguem as medidas das Normas Técnicas para a Produção de Textos em Braille.

## Índice

- [Sobre o projeto](#sobre-o-projeto)
- [Autoria e equipe](#autoria-e-equipe)
- [O que o site faz](#o-que-o-site-faz)
- [Como usar o gerador Braille](#como-usar-o-gerador-braille)
- [Guia de impressão 3D](#guia-de-impressão-3d)
- [Como citar](#como-citar)
- [Para programadores](#para-programadores)
- [Licença e direitos autorais](#licença-e-direitos-autorais)

## Sobre o projeto

O projeto começou entre o fim de 2023 e o início de 2024, como um hobby de André Gaito que unia impressão 3D e ensino de química. Deu origem ao seu Trabalho de Conclusão de Curso, sobre impressão 3D, ludicidade e acessibilidade no ensino de química, e hoje é um projeto formal, com parcerias com o Instituto Benjamin Constant (IBC) e o Instituto Federal do Rio de Janeiro (IFRJ).

O objetivo é que qualquer professor, escola ou laboratório maker possa fabricar o próprio material tátil de química, sob demanda e com baixo custo. A história completa está em [Sobre o Projeto](https://quimicaaoalcancedasmaos.com.br/sobre).

## Autoria e equipe

**André Vinnicios S. Gaito** é o criador e coordenador geral do projeto, responsável pela idealização, programação, modelagem, impressão 3D e aplicação dos materiais didáticos.

Também fazem parte da equipe Fernanda das Neves Costa (coordenação institucional da parceria com o IBC), Ricardo Cunha Michel, Raissa Ecard da Costa Cruz, Hugo Costa Reis, Pedro Faria Xavier, Maria Eduarda Gonçalves Carvalho e David Raphael Loureiro Fiocchi. O papel de cada pessoa está na [página da Equipe](https://quimicaaoalcancedasmaos.com.br/equipe).

## O que o site faz

| Ferramenta | Para que serve |
| --- | --- |
| [Gerador Braille](https://quimicaaoalcancedasmaos.com.br/gerador) | Placas 3D em Braille a partir de fórmulas, palavras ou textos |
| [Gerador de Moléculas](https://quimicaaoalcancedasmaos.com.br/moleculas) | Editor 3D para montar moléculas, ver orbitais, potencial eletrostático, vibrações e simetria, com 315 moléculas prontas, cada uma com o contexto dela (histórico, medicinal, agrícola e outros), e baixar a peça em uma cor ou colorida |
| [Blocos Iônicos](https://quimicaaoalcancedasmaos.com.br/ionicos) | Blocos de encaixe para ensinar ligação iônica, valência e balanceamento |
| [Dados Radioativos](https://quimicaaoalcancedasmaos.com.br/dados-radioativos) | Jogo de dados para ensinar decaimento radioativo e meia-vida |
| [Giroscópios Atômicos](https://quimicaaoalcancedasmaos.com.br/giroscopios) | Modelo atômico com anéis, impresso já montado, com argola de chaveiro opcional |
| [Réguas Químicas](https://quimicaaoalcancedasmaos.com.br/reguas) | Réguas com escala e recortes de vidrarias e moléculas |

Os arquivos são gratuitos, para impressoras de uma cor ou multicoloridas.

## Como usar o gerador Braille

1. **Digite** uma fórmula química, palavra ou texto no campo principal. O site aplica as normas de grafia na hora.
2. **Clique em "Visualizar STL"** para ver a peça em 3D.
3. **Baixe** em **Monocor STL** (uma cor) ou **Colorido 3MF** (Braille e texto da frente em outra cor).

A mesma página também oferece:

- **Leitura tátil 2D:** mapa das celas geradas, em que as bolinhas pretas são os pontos em relevo. Ajuda a conferir a escrita e a conhecer o Braille.
- **Texto Braille (Unicode):** o botão "Copiar Texto Braille" copia os símbolos para usar em e-mails, documentos e redes sociais.
- **Tradutor reverso e áudio:** cole um texto em Braille para ler em português ou clique em "Ouvir".

### Ajustes da peça

Em **Opções Avançadas de Impressão 3D** você controla altura e diâmetro dos pontos, espessura da base, arredondamento das bordas e outras medidas. Isso é útil para:

- **Sensibilidade tátil:** algumas pessoas preferem pontos um pouco mais altos ou mais espaçados.
- **Bico da impressora:** com bicos maiores (0,6 mm ou 0,8 mm), aumente o diâmetro do ponto para ele não sair fino ou falhado.

## Guia de impressão 3D

> ⚠️ **Regra de ouro: imprima as placas em Braille sempre na vertical (em pé)**, ao longo do eixo Z.

1. **Impressora:** abra o [OrcaSlicer](https://www.orcaslicer.com/download/) e selecione a sua impressora na lista. O programa é gratuito, de código aberto e já traz perfis prontos.
2. **Posição e filamento:** arraste o arquivo para a plataforma. A placa já vem em pé. Use PLA ou PETG e evite ABS em impressoras de câmara aberta, porque a peça pode empenar e descolar da mesa.
3. **Fatiamento:** clique em "Pré-Visualizar" (ou Ctrl + R), confira se os pontos ficaram lisos e exporte o G-code.

**Por que em pé?** Com a placa deitada, a ponta de cada ponto é fatiada em degraus (efeito escada), e a superfície fica áspera e desconfortável para a leitura. Em pé, a impressora desenha o arco dos pontos com movimentos contínuos, e eles saem mais lisos ao toque.

**Impressão colorida:** o arquivo Colorido 3MF já traz o Braille e o texto da frente como partes separadas. O contraste ajuda pessoas com baixa visão e professores que enxergam a identificar os caracteres.

## Como citar

Use o botão **"Cite this repository"**, no topo desta página, ou copie a referência em ABNT, APA ou BibTeX na página [Produções Científicas](https://quimicaaoalcancedasmaos.com.br/producoes-cientificas), já com a versão e a data de acesso.

> GAITO, André Vinnicios S. **Química ao Alcance das Mãos**: gerador 3D de química para Braille. Rio de Janeiro, 2026. Disponível em: https://quimicaaoalcancedasmaos.com.br.

## Para programadores

O projeto usa [Vite](https://vite.dev/) e React. É preciso ter o **Node.js 20.19 ou mais recente**.

```bash
git clone https://github.com/andregaito/Gerador-3D-de-Quimica-para-Braille---V.3.0.git
cd Gerador-3D-de-Quimica-para-Braille---V.3.0
npm ci
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site em modo de desenvolvimento (http://localhost:5173) |
| `npm test` | Roda os testes automáticos |
| `npm run test:e2e` | Testa o site em um navegador de verdade |
| `npm run lint` | Verifica erros comuns no código |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Abre a versão de produção localmente |

O GitHub Actions roda `lint`, `test`, `build` e os testes de navegador em cada pull request (`.github/workflows/ci.yml`).

### Organização do código

| Pasta / arquivo | Conteúdo |
| --- | --- |
| `src/data/rotas.js` | **Fonte única das páginas**: cada item gera a rota e o item do menu |
| `src/data/paginas.js` | Título e descrição de cada página para os buscadores |
| `src/tabs/` | Uma página por arquivo; `materiais-didaticos/` agrupa as subpáginas |
| `src/components/` | Peças reutilizáveis: menu, cabeçalho, visualizador 3D |
| `src/hooks/` | Estado e ações das ferramentas |
| `src/utils/` | Funções puras: tradução Braille, tradutor reverso, sugestões químicas, download dos arquivos |
| `src/gerador3d/`, `src/braille3d.js`, `src/textoRelevo3d.js` | Geometria das peças 3D, baixada só quando alguém gera um modelo |
| `src/moleculas/`, `src/molecula3d.js` | Gerador de Moléculas: regras químicas, geometria e peça 3D (com a biblioteca [Manifold](https://github.com/elalish/manifold), Apache 2.0) |
| `src/moleculas/contextos/` | Contextos das moléculas prontas: modelo de cada categoria, textos e fontes |
| `src/moleculas/simetria.js`, `src/moleculas/estudo/` | "Estude a molécula": simetria (código próprio) e orbitais, potencial e vibrações calculados no navegador com o MOPAC 7 (domínio público), pelo pacote [mopac7-wasm](https://github.com/cheminfo/mopac7-wasm) (MIT); o que ele não tem (metais, gases nobres, átomos sozinhos) segue pelo método de Hückel estendido, com código e dados próprios para os 118 elementos (`scripts/gerar-atomos.py`) |
| `build/` | Páginas para os buscadores, modo offline e versão do rodapé |
| `public/downloads/` | Arquivos para download. Use nomes em minúsculas, sem espaços nem acentos |
| `vercel.json` | Rotas do site e headers de segurança |

Quer ajudar? Leia o [CONTRIBUTING.md](CONTRIBUTING.md). As mudanças de cada versão estão no [CHANGELOG.md](CHANGELOG.md).

## Licença e direitos autorais

© André Vinnicios S. Gaito

Software livre sob a **GNU Affero General Public License v3.0 (AGPL-3.0)**. Você pode usar, estudar, compartilhar e modificar o projeto, desde que mantenha os avisos de autoria e que as versões modificadas, inclusive as que rodam em um site, continuem com o código aberto sob a mesma licença. O texto completo está em [LICENSE](LICENSE).
