import { useMemo } from 'react';
import { traduzirParaBraille } from '../../utils/brailleParser';

// Medidas da norma, em mm (as mesmas das peças): ponto 2, entre pontos 2,7, entre celas 6,6.
const RAIO = 1;
const PONTO = 2.7;
const CELA = 6.6;
const posicao = (ponto) => ({ x: ponto > 3 ? PONTO : 0, y: ((ponto - 1) % 3) * PONTO });

/** Desenha uma frase em Braille, em uma linha, com o tradutor do próprio gerador. */
const LinhaBraille = ({ texto, cor, className = '' }) => {
  const celas = useMemo(() => traduzirParaBraille(texto).celas, [texto]);
  const largura = (celas.length - 1) * CELA + PONTO + 2 * RAIO;
  const altura = 2 * PONTO + 2 * RAIO;
  return (
    <svg viewBox={`${-RAIO} ${-RAIO} ${largura} ${altura}`} className={className} fill={cor} role="img" aria-label="A mesma frase em Braille">
      {celas.flatMap((cela, c) => cela.dots.map(ponto => {
        const { x, y } = posicao(ponto);
        return <circle key={`${c}-${ponto}`} cx={c * CELA + x} cy={y} r={RAIO} />;
      }))}
    </svg>
  );
};

export default LinhaBraille;
