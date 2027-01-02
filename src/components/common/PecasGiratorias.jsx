import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferAttribute, BufferGeometry } from 'three';
import {
  angulosDoGiro, avancarGiro, giroParado, giroTerminou, iniciarGiro, pararGiro
} from '../../gerador3d/pecasMoveis';

const semMovimento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** Separa uma malha (3 vértices por triângulo) em uma geometria por peça móvel. */
function separar(geometria, triangulos, total) {
  const quantos = Array(total).fill(0);
  triangulos.forEach(k => { quantos[k]++; });
  const fatias = ['position', 'normal'].map(nome => {
    const origem = geometria.getAttribute(nome).array;
    const destinos = quantos.map(n => new Float32Array(n * 9));
    const fim = Array(total).fill(0);
    triangulos.forEach((k, t) => {
      destinos[k].set(origem.subarray(t * 9, t * 9 + 9), fim[k]);
      fim[k] += 9;
    });
    return destinos;
  });
  return quantos.map((n, k) => {
    if (!n) return null;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(fatias[0][k], 3));
    g.setAttribute('normal', new BufferAttribute(fatias[1][k], 3));
    return g;
  });
}

/**
 * Giroscópio do visualizador, com uma malha por peça móvel. Cada peça fica
 * dentro do grupo da peça de fora e gira em volta dos pinos que as unem,
 * como na peça impressa. `centro`: o centro comum das peças na cena. As peças
 * são esferas cortadas: girando, nenhuma passa do raio do anel de fora.
 */
const PecasGiratorias = ({ geometrias, triangulos, materiais, eixos, centro, girando, aoTerminar }) => {
  const total = eixos.length;
  const gruposRef = useRef([]);
  const estadoRef = useRef(giroParado(total));

  // Uma lista de geometrias por malha; a cor pode mudar sem separar tudo de novo.
  const separadas = useMemo(
    () => geometrias.map((g, i) => separar(g, triangulos[i], total)),
    [geometrias, triangulos, total]
  );
  useEffect(() => () => separadas.flat().forEach(g => g?.dispose()), [separadas]);

  useEffect(() => {
    estadoRef.current = girando ? iniciarGiro(estadoRef.current, semMovimento()) : pararGiro(estadoRef.current);
  }, [girando]);

  useFrame((_, delta) => {
    if (giroTerminou(estadoRef.current)) return;
    // Depois de um tempo parada, o primeiro delta vem enorme: limita o salto.
    const giro = avancarGiro(estadoRef.current, Math.min(delta, 0.1));
    estadoRef.current = giro;
    angulosDoGiro(giro).forEach((angulo, k) => { gruposRef.current[k].rotation[eixos[k]] = angulo; });
    if (giroTerminou(giro)) aoTerminar?.();
  });

  // De dentro para fora: o anel k leva junto tudo o que está dentro dele.
  const montado = eixos.reduce((dentro, _, k) => (
    <group ref={(g) => { gruposRef.current[k] = g; }}>
      {dentro}
      <group position={centro.map(n => -n)}>
        {separadas.map((lista, i) => lista[k] && (
          <mesh key={lista[k].uuid} geometry={lista[k]} castShadow receiveShadow>{materiais[i]}</mesh>
        ))}
      </group>
    </group>
  ), null);

  return <group position={centro}>{montado}</group>;
};

export default PecasGiratorias;
