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
| `quimicards/simbolo-rara-carta-de-habilidade.webp` | `src/assets/QuimiCards/Simbolo-Rara-Carta-de-Habilidade.webp` |
| `quimicards/simbolo-ataque-carta-de-habilidade.webp` | `src/assets/QuimiCards/Simbolo-Ataque-Carta-de-Habilidade.webp` |
| `quimicards/simbolo-rara-carta-de-habilidade.png` | `src/assets/QuimiCards/Simbolo Rara Carta de Habilidade.png` |
| `quimicards/simbolo-estrategia-carta-de-habilidade.webp` | `src/assets/QuimiCards/Simbolo-Estrategia-Carta-de-Habilidade.webp` |
| `quimicards/simbolo-ataque-carta-de-habilidade.png` | `src/assets/QuimiCards/Simbolo Ataque Carta de Habilidade.png` |
| `quimicards/simbolo-cartas-de-estrategia.png` | `src/assets/QuimiCards/Simbolo Cartas de Estrategia.png` |
| `quimicards/simbolo-defesa-carta-de-habilidade.webp` | `src/assets/QuimiCards/Simbolo-Defesa-Carta-de-Habilidade.webp` |
| `quimicards/simbolo-defesa-carta-de-habilidade.png` | `src/assets/QuimiCards/Simbolo Defesa Carta de Habilidade.png` |
| `quimicards/simbolo-estrategia-carta-de-habilidade.png` | `src/assets/QuimiCards/Simbolo Estrategia Carta de Habilidade.png` |
| `quimicards/cartas-habilidade/nova-carta-rara-v3-salto-eletronico.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Rara V3 - Salto Eletrônico.png` |
| `quimicards/cartas-habilidade/nova-carta-ataque-v3-estado-inerte.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Ataque V3 - Estado Inerte.png` |
| `quimicards/cartas-habilidade/nova-carta-ataque-v3-mudanca-de-ph.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Ataque V3 - Mudança de pH.png` |
| `quimicards/cartas-habilidade/nova-carta-ataque-v3-ligacao-covalente.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Ataque V3 - Ligação Covalente.png` |
| `quimicards/cartas-habilidade/nova-carta-defesa-v3-inibidor-enzimatico.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Defesa V3 - Inibidor Enzimático.png` |
| `quimicards/cartas-habilidade/nova-carta-estrategia-v3.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Estrategia V3 -.png` |
| `quimicards/cartas-habilidade/nova-carta-defesa-v3-blindagem-de-chumbo.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Defesa V3 - Blindagem de Chumbo.png` |
| `quimicards/cartas-habilidade/nova-carta-defesa-v3-sublimacao.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Defesa V3 - Sublimação.png` |
| `quimicards/cartas-habilidade/nova-carta-ataque-v3-instabilidade-nuclear.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Ataque V3 - Instabilidade Nuclear.png` |
| `quimicards/cartas-habilidade/nova-carta-estrategia-v3-alotropo-variacao-nova.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Estrategia V3 - Alotropo variacao nova.png` |
| `quimicards/cartas-habilidade/nova-carta-estrategia-v3-hibridizacao.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Estrategia V3 - Hibridização.png` |
| `quimicards/cartas-habilidade/nova-carta-ataque-v3-gama.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Ataque V3 - Gama.png` |
| `quimicards/cartas-habilidade/ataque` | `src/assets/QuimiCards/Cartas Habilidade/Ataque` |
| `quimicards/cartas-habilidade/nova-carta-rara-v3-isotopo-raro.png` | `src/assets/QuimiCards/Cartas Habilidade/Nova Carta Rara V3 - Isotopo Raro.png` |
| `imagens/icone-rotacao.webp` | `src/assets/icone-rotacao.webp` |
