# Como contribuir

Obrigado por querer ajudar o **Química ao Alcance das Mãos**! O projeto é mantido por André Gaito e qualquer pessoa pode contribuir: professores, estudantes, pessoas cegas ou com baixa visão, makers e programadores.

## Formas de ajudar sem programar

- **Achou um erro no Braille ou na química?** Abra uma issue com o modelo "Erro no Braille ou na química". Diga o que digitou, o que o site gerou e o que deveria sair, de preferência com a página da Grafia Química Braille.
- **Imprimiu uma peça?** Conte como foi pela aba "Achou um Bug?" do site (formulário "Imprimiu? Mostre para a gente!"). Os relatos ajudam a pesquisa do projeto.
- **Tem uma ideia de material didático?** Abra uma issue com o modelo "Sugestão".

## Preparar o ambiente

Requisitos: Node.js 20.19 ou mais novo.

```bash
npm ci            # instala as dependências
npm run dev       # site em http://localhost:5173
npm run lint      # confere o estilo do código
npm test          # testes rápidos (Vitest): Braille, química, peças 3D
npm run build     # build de produção em dist/
npm run test:e2e  # testes no navegador (Playwright); antes: npx playwright install chromium
```

O CI do GitHub roda lint, testes, build e os testes no navegador em cada pull request. A Vercel publica o site quando a `main` muda.

## Regras do projeto

1. **Braille segue a norma.** A escrita química segue a *Grafia Química Braille para Uso no Brasil* (3ª ed., 2017) e as medidas das celas seguem as *Normas Técnicas para a Produção de Textos em Braille*. Toda mudança em `src/utils/brailleParser.js`, `src/data/brailleMap.js` ou `src/brailleMedidas.js` precisa de um teste em `src/utils/__tests__/braille.test.js` mostrando a entrada e as celas esperadas.
2. **O que se vê é o que se baixa.** O que aparece no visualizador 3D é exatamente o arquivo baixado (monocor: o STL; colorida: o 3MF com o corpo e os detalhes em partes separadas, ver `src/gerador3d/partes.js` e `arquivo3mf.js`). Placas Braille e blocos iônicos saem em pé; giroscópios e réguas, deitados. A geração roda num Web Worker (`src/workers/gerador3d.worker.js`) para não travar a página.
3. **Visual das abas.** Abas novas usam `src/components/common/PainelAba.jsx` (o mesmo visual de "Sobre o Projeto"). Parcerias, Equipe e Achou um Bug? têm estilo próprio e não devem ser padronizadas.
4. **Acessibilidade.** Todo botão tem texto ou `aria-label`; imagens têm `alt`; nada depende só de cor.
5. **Arquivos.** Nomes sem espaço e sem acento. Arquivos grandes de download ficam em `public/downloads/`. Arquivos antigos que não são usados vão para `legado/`, fora do site.
6. **CHANGELOG.** Toda entrega atualiza o `CHANGELOG.md` (em português, por categoria) e a versão no `package.json`.

## Como adicionar um material didático novo

Exemplo: um material chamado "Tabela Tátil" no endereço `/tabela-tatil`.

1. **Crie a aba** em `src/tabs/materiais-didaticos/TabelaTatilTab.jsx` usando `PainelAba`, `CabecalhoAba` e `SecaoAba` de `src/components/common/PainelAba.jsx`. Copie a estrutura de `DadosRadioativosTab.jsx` (arquivos prontos) ou de `GiroscopiosTab.jsx` (peça gerada no site).
2. **Registre a rota** em `src/data/rotas.js`: um `lazy(() => import(...))` e uma linha em `ROTAS` com `path`, `label`, `pagina` e `grupo: 'materiais'`. A rota e o item do menu aparecem sozinhos.
3. **Descreva a página** em `src/data/paginas.js` (título e descrição para o Google e para as prévias de links). Use `indexar: false` enquanto o material estiver em validação.
4. **Se a peça é gerada no site:**
   - escreva o gerador JSCAD em `src/` (como `src/giroscopio3d.js`) devolvendo um `geom3`;
   - registre-o em `GERADORES` de `src/gerador3d/executar.js`;
   - crie um hook em `src/hooks/` que use `useModelo3D` (ele cuida do Web Worker, do cancelamento e do aviso de "modelo desatualizado");
   - crie o contexto em `src/context/FerramentasContext.js` para a peça não sumir ao trocar de aba;
   - na aba, use `GerandoModelo`, `Visualizador3D`, `BotaoBaixarSTL` e `AvisoTamanhoMesa`;
   - acrescente um teste em `src/__tests__/` que gere a peça e confira as medidas.
5. **Se são arquivos prontos (3MF, PDF):** coloque em `public/downloads/<material>/` com nomes sem espaço e mostre o tamanho no botão.
6. **Rode** `npm run lint && npm test && npm run build`, registre no `CHANGELOG.md` e abra o pull request.

## Como adicionar uma molécula pronta e os contextos dela

1. **A molécula** é uma linha em `src/moleculas/listaModelos.js`: id, nome, seção (ou seções, separadas por `|`), fórmula em SMILES e outros nomes para a busca. Com 24 átomos ou mais, rode `ATUALIZAR_POSICOES=1 npx vitest run posicoes`.
2. **Escolha as categorias de contexto.** Elas e os tópicos de cada uma estão em `src/moleculas/contextos/categorias.js`. Toda molécula precisa de pelo menos uma, e algumas seções já pedem a sua: agrotóxico tem o Contexto Agrícola, e medicamento, o Medicinal.
3. **Escreva o texto** em `src/moleculas/contextos/textos/<categoria>.js`, com o mesmo id: um campo por tópico, na ordem do modelo, e as `fontes`. Duas a quatro frases curtas por tópico bastam.
4. **Atualize o índice** com `ATUALIZAR_CONTEXTOS=1 npx vitest run contextos` e rode `npm test`.

Regras dos textos, que são lidos por estudantes:

- Só entra o que está em uma fonte citada. Tópico sem fonte fica de fora: não preencha por suposição.
- "Alternativas" mostra os dois lados, a favor e contra, antes de dizer se vale a pena.
- Armas e explosivos: só estrutura, história e saúde. Nada de preparo, precursores ou modo de emprego.
- Remédios e venenos: sem dose, sem recomendação de uso e sem quantidade perigosa para pessoas.
- Lei brasileira com o número e o ano, conferida na data em que o texto é escrito.

## Pull requests

- Um assunto por PR, com descrição do que mudou e como testar.
- Prints de tela quando a mudança for visual.
- Para mudanças no Braille, cite a página da Grafia Química ou das Normas Técnicas.
