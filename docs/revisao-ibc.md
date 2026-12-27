# Ficha de revisão do Braille (para o professor de química do IBC)

Esta ficha reúne o que o site gera hoje (versão 3.9.0), para a revisão técnica dos materiais em Braille: a escrita no site (2D), as peças impressas em 3D e os materiais impressos. Basta marcar **OK** ou escrever a forma correta.

Referências usadas pelo site:
- *Grafia Química Braille para Uso no Brasil*, 3ª edição (2017).
- *Normas Técnicas para a Produção de Textos em Braille* (medidas das celas).
- *Grafia Braille para a Língua Portuguesa* (letras acentuadas e pontuação).

## 1. Medidas das celas nas peças 3D (padrão do site)

| Medida | Valor no site | OK? / Correção |
|---|---|---|
| Diâmetro do ponto | 2,0 mm | |
| Altura do ponto | 0,65 mm | |
| Distância entre centros de pontos da mesma cela | 2,7 mm | |
| Distância entre celas (centro a centro) | 6,6 mm | |
| Distância entre linhas | 10,8 mm | |
| Celas por linha (quebra automática) | 25 | |

## 2. Escrita química

| Entrada | Celas geradas | OK? | Forma correta |
|---|---|---|---|
| `H2O` | ⠨⠓⠆⠨⠕ | | |
| `NH4+` | ⠨⠝⠨⠓⠲⠐⠖ | | |
| `SO4²⁻` | ⠨⠎⠨⠕⠲⠐⠼⠃⠤ | | |
| `Fe³⁺` | ⠨⠋⠑⠐⠼⠉⠖ | | |
| `(NH4)2SO4` | ⠣⠨⠝⠨⠓⠲⠜⠆⠨⠎⠨⠕⠲ | | |
| `Ca(OH)2` | ⠨⠉⠁⠣⠨⠕⠨⠓⠜⠆ | | |
| `NaCl(aq)` | ⠨⠝⠁⠨⠉⠇⠣⠁⠟⠜ | | |
| `CO2(g)` | ⠨⠉⠨⠕⠆⠣⠛⠜ | | |
| `e⁻` (elétron) | ⠑⠐⠤ | | |
| `2H2 + O2 → 2H2O` | ⠼⠃⠨⠓⠆⠀⠖⠀⠨⠕⠆⠀⠒⠗⠀⠼⠃⠨⠓⠆⠨⠕ | | |
| `N2 + 3H2 ⇌ 2NH3` | ⠨⠝⠆⠀⠖⠀⠼⠉⠨⠓⠆⠀⠲⠒⠓⠀⠼⠃⠨⠝⠨⠓⠒ | | |

Sinais incluídos na versão 3.22.0:

| Entrada | Celas geradas | OK? | Forma correta |
|---|---|---|---|
| `¹⁴C` | ⠡⠼⠁⠙⠨⠉ | | |
| `C-14` | ⠨⠉⠤⠼⠁⠙ | | |
| `CH3-CH2-OH` | ⠨⠉⠨⠓⠒⠐⠂⠨⠉⠨⠓⠆⠐⠂⠨⠕⠨⠓ | | |
| `H2C=CH2` | ⠨⠓⠆⠨⠉⠰⠆⠨⠉⠨⠓⠆ | | |
| `HC≡CH` | ⠨⠓⠨⠉⠸⠇⠨⠉⠨⠓ | | |
| `CuSO4·5H2O` | ⠨⠉⠥⠨⠎⠨⠕⠲⠄⠼⠑⠨⠓⠆⠨⠕ | | |
| `H2↑` | ⠨⠓⠆⠸⠁ | | |
| `AgCl↓` | ⠨⠁⠛⠨⠉⠇⠸⠄ | | |

## 3. Texto em português com fórmula

| Entrada | Celas geradas | OK? | Forma correta |
|---|---|---|---|
| `Água à temperatura ambiente` | ⠨⠷⠛⠥⠁⠀⠫⠀⠞⠑⠍⠏⠑⠗⠁⠞⠥⠗⠁⠀⠁⠍⠃⠊⠑⠝⠞⠑ | | |
| `Ácido sulfúrico: H2SO4` | ⠨⠷⠉⠊⠙⠕⠀⠎⠥⠇⠋⠾⠗⠊⠉⠕⠒⠀⠀⠨⠓⠆⠨⠎⠨⠕⠲ | | |

## 4. Pontos para a revisão confirmar

1. **Parênteses e estado físico usam as mesmas celas** (⠣ … ⠜). O site lê `(aq)`, `(s)`, `(l)` e `(g)` como estado físico e o resto como parênteses de agrupamento. A forma está certa nos dois casos?
2. **Espaços ao redor dos sinais de equação**: o site deixa uma cela vazia de cada lado de `+`, `=`, `→` e `⇌`, e duas celas vazias antes de uma fórmula no meio do texto.
3. **Continuação de equação**: quando uma equação passa da linha, a linha seguinte começa com 2 celas de recuo.
4. **Blocos Iônicos**: com as medidas da norma, alguns íons (por exemplo NO₃⁻ e SO₄²⁻) não cabem na base padrão e o site pede para alargar a base. Vale a pena manter a medida da norma também nessas peças?
5. **Hidratos**: a 3ª edição da Grafia Química não traz exemplo de água de hidratação. O site usa o ponto (3), que a norma usa em produtos como T·ΔS e que a signografia da ONCE usa nos hidratos. Está certo?
6. **Setas de gás e precipitado**: a 3ª edição recomenda (g) e (s) e não define celas para as setas. O site usa as da edição anterior (456 1 e 456 3), coladas na fórmula. Está certo?

Revisor(a): ____________________  Data: ___/___/______
