import { forwardRef, useMemo } from 'react';
import { BufferAttribute, BufferGeometry } from 'three';
import { DOBRADICAS } from './pecasDado';

const geometria = (posicoes, indices) => {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(posicoes, 3));
  g.setIndex(new BufferAttribute(indices, 1));
  return g;
};

/** Geometrias do Three.js de todas as malhas, criadas uma vez e usadas pelos cinco tipos de dado. */
const useGeometrias = (pecas) => useMemo(() => Object.fromEntries(
  Object.entries(pecas).map(([nome, { posicoes, corpo, simbolo }]) => [nome, {
    corpo: geometria(posicoes, corpo),
    simbolo: simbolo.length ? geometria(posicoes, simbolo) : null,
  }])
), [pecas]);

/**
 * Dado em seis partes ligadas por dobradiças. O ref recebe o grupo de fora, que
 * quem anima passa para aplicarPose a cada quadro (as partes são achadas pelo nome).
 */
const DadoMontavel = forwardRef(function DadoMontavel({ pecas, tipo }, ref) {
  const geometrias = useGeometrias(pecas);

  const parte = (nome) => {
    const { corpo, simbolo } = geometrias[`${nome}-${tipo.marcadas.includes(nome) ? 'marcada' : 'lisa'}`];
    return (
      <>
        <mesh geometry={corpo} castShadow receiveShadow>
          <meshStandardMaterial color={tipo.cor} roughness={0.55} metalness={0} flatShading />
        </mesh>
        {simbolo && (
          <mesh geometry={simbolo}>
            <meshStandardMaterial color={tipo.simbolo} roughness={0.7} metalness={0} flatShading />
          </mesh>
        )}
      </>
    );
  };

  // O grupo de fora leva a origem para a dobradiça; o de dentro desfaz o deslocamento.
  const dobravel = (nome, filhos = null) => {
    const [x, y, z] = DOBRADICAS[nome].pivo;
    return (
      <group position={[x, y, z]}>
        <group name={nome}>
          <group position={[-x, -y, -z]}>
            {parte(nome)}
            {filhos}
          </group>
        </group>
      </group>
    );
  };

  return (
    <group ref={ref}>
      <group name="conjunto">
        {parte('base')}
        {dobravel('fundo')}
        {dobravel('esquerda')}
        {dobravel('direita')}
        {dobravel('frente', dobravel('tampa'))}
      </group>
    </group>
  );
});

export default DadoMontavel;
