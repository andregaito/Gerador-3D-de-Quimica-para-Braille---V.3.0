import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { BackSide, Object3D, Quaternion, Vector3 } from 'three';
import { elemento } from '../../moleculas/elementos';
import { textoCarga } from '../../moleculas/quimica';
import { distancia, soma, sub, unitario, vezes } from '../../moleculas/vetores';
import { CILINDRO, COR_ESCOLHIDO, EIXO_Y, ESFERA, MESA, texturaDo } from './cena';

// Peças das cenas 3D de moléculas, usadas no editor e em "Estude a molécula".

export const Vareta = ({ de, ate, raio, cor, opacidade = 1 }) => {
  const { posicao, giro, tamanho } = useMemo(() => ({
    posicao: vezes(soma(de, ate), 0.5),
    giro: new Quaternion().setFromUnitVectors(EIXO_Y, new Vector3(...unitario(sub(ate, de)))),
    tamanho: distancia(de, ate)
  }), [de, ate]);
  return (
    <mesh geometry={CILINDRO} position={posicao} quaternion={giro} scale={[raio, tamanho, raio]} castShadow={opacidade === 1} receiveShadow>
      <meshStandardMaterial color={cor} roughness={0.4} metalness={0.1} transparent={opacidade < 1} opacity={opacidade} />
    </mesh>
  );
};

export const Atomo = ({ atomo, raio, escolhido, simbolo, opacidade = 1 }) => {
  const { cor, simbolo: nome } = elemento(atomo.z);
  const rotulo = useRef(null);
  // O símbolo fica sempre na frente do átomo, virado para quem olha.
  useFrame(({ camera }) => {
    if (!rotulo.current) return;
    const p = new Vector3(...atomo.p);
    rotulo.current.position.copy(p).addScaledVector(camera.position.clone().sub(p).normalize(), raio * 1.04);
  });
  return (
    <>
      <mesh geometry={ESFERA} position={atomo.p} scale={raio} castShadow={opacidade === 1} receiveShadow>
        <meshStandardMaterial color={cor} roughness={0.3} metalness={0.1} transparent={opacidade < 1} opacity={opacidade} />
      </mesh>
      {escolhido && (
        <mesh geometry={ESFERA} position={atomo.p} scale={raio + 0.1}>
          <meshBasicMaterial color={COR_ESCOLHIDO} side={BackSide} />
        </mesh>
      )}
      {simbolo && (
        <sprite ref={rotulo} scale={raio * 1.5}>
          <spriteMaterial map={texturaDo(simbolo === true ? nome + textoCarga(atomo.q) : simbolo, cor)} transparent depthWrite={false} />
        </sprite>
      )}
    </>
  );
};

/** Luz com sombra, mesa quadriculada e neblina leve: o que dá a noção de profundidade. */
export const Ambiente = ({ centro, raio, chao, escala }) => {
  const [alvo] = useState(() => new Object3D());
  const meia = raio * 1.5;
  const mesa = MESA / escala;
  return (
    <>
      <hemisphereLight args={['#ffffff', '#64748b', 1]} position={[0, 0, 1]} />
      <ambientLight intensity={0.35} />
      <primitive object={alvo} position={centro} />
      <directionalLight target={alvo} position={soma(centro, vezes([-0.45, 0.4, 1], raio * 3))} intensity={1.7}
        castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} shadow-bias={-0.0005}>
        <orthographicCamera attach="shadow-camera" args={[-meia, meia, meia, -meia, 0.1, raio * 8]} />
      </directionalLight>
      <directionalLight position={[8, -12, -6]} intensity={0.5} />
      <mesh position={[centro[0], centro[1], chao - 0.01]} scale={Math.max(mesa, raio * 6)} receiveShadow>
        <planeGeometry />
        <shadowMaterial opacity={0.28} />
      </mesh>
      <gridHelper args={[mesa, MESA / 10, '#7c8ba1', '#b6c2d2']} position={[centro[0], centro[1], chao]} rotation={[Math.PI / 2, 0, 0]} />
    </>
  );
};
