# Arquivos legados

Esta pasta guarda imagens que **não são mais usadas pelo site**, mas que fazem
parte da história e da identidade visual do projeto Química ao Alcance das Mãos
(por exemplo, as logos coloridas que mudavam com a cor do tema, até a versão 3.8).

- **Não vão para o site.** O Vite só publica o que está em `public/` e o que é
  importado pelo código em `src/`. Esta pasta fica só no GitHub: não pesa no
  deploy da Vercel nem no download de quem visita o site.
- **Nomes sem espaços nem acentos.** Os nomes antigos foram trocados por nomes
  simples (letras minúsculas, números e hífens), que funcionam em qualquer
  sistema, link ou ferramenta. A tabela abaixo mostra de onde veio cada arquivo.
- **Compactar em .zip não ajuda:** WebP, PNG, JPG e GIF já são comprimidos; o
  .zip ficaria quase do mesmo tamanho e ainda esconderia as imagens da
  pré-visualização do GitHub.

## Para voltar a usar uma imagem

1. Copie o arquivo para `src/assets/` (se for importado pelo código) ou para
   `public/` (se for acessado por um endereço fixo, como `/minha-imagem.webp`).
2. Prefira WebP e um tamanho perto do que será exibido na tela.

## De onde veio cada arquivo

| Arquivo nesta pasta | Caminho antigo |
| --- | --- |
| `logos-coloridas/logo-quimica-ao-alcance-azul.webp` | `src/assets/Quimica-ao-Alcanse-das-maos-logo-1-transparente-AZUL.webp` |
| `logos-coloridas/logo-quimica-ao-alcance-amarelo.webp` | `src/assets/Quimica-ao-Alcanse-das-maos-logo-transparente-AMARELO.webp` |
| `logos-coloridas/logo-quimica-ao-alcance-laranja.webp` | `src/assets/Quimica-ao-Alcanse-das-maos-logo-transparente-LARANJA.webp` |
| `logos-coloridas/logo-quimica-ao-alcance-rosa.webp` | `src/assets/Quimica-ao-Alcanse-das-maos-logo-transparente-ROSA.webp` |
| `logos-coloridas/logo-quimica-ao-alcance-roxo.webp` | `src/assets/Quimica-ao-Alcanse-das-maos-logo-transparente-ROXO.webp` |
| `logos-coloridas/logo-quimica-ao-alcance-verde.webp` | `src/assets/Quimica-ao-Alcanse-das-maos-logo-transparente-VERDE.webp` |
| `logos-coloridas/logo-quimica-ao-alcance-vermelho.webp` | `src/assets/Quimica-ao-Alcanse-das-maos-logo-transparente-VERMELHO.webp` |
| `imagens/logo-atomizando-ufrj-1.webp` | `src/assets/Logo-Atomizando-UFRJ-1.webp` |
| `imagens/logo-atomizando.webp` | `src/assets/Logo-Atomizando.webp` |
| `imagens/fotomembro-hugoreis-2.gif` | `src/assets/FotoMembro-HugoReis 2.gif` |
| `imagens/fotomembro-raissaecard.gif` | `src/assets/FotoMembro-RaissaEcard.gif` |
| `public-antigo/logo-atomizando-ufrj-1-public.webp` | `public/Logo-Atomizando-UFRJ-1.webp` |
| `public-antigo/logo-atomizando-public.webp` | `public/Logo-Atomizando.webp` |
| `public-antigo/quimica-ao-alcanse-das-maos-logo-1-transparente.png` | `public/Quimica ao Alcanse das maos logo 1 transparente.png` |
| `public-antigo/quimica-ao-alcanse-das-maos-logo-1.png` | `public/Quimica ao Alcanse das maos logo 1.png` |
| `public-antigo/quimica-ao-alcanse-das-maos-logo-2.png` | `public/Quimica ao Alcanse das maos logo 2.png` |
| `public-antigo/quimica-ao-alcanse-das-maos-logo-1-transparente.jpg` | `public/Quimica-ao-Alcanse-das-maos-logo-1-transparente.jpg` |
| `public-antigo/favicon.svg` | `public/favicon.svg` |
| `public-antigo/icone-rotacao.jpeg` | `public/icone-rotacao.jpg.jpeg` |
| `public-antigo/icone-rotacao.png` | `public/icone-rotacao.png.png` |
| `public-antigo/icons.svg` | `public/icons.svg` |
| `public-antigo/simbolo-acessibilidade.png` | `public/simbolo acessibilidade.png` |
| `imagens/icone-rotacao.webp` | `src/assets/icone-rotacao.webp` |
