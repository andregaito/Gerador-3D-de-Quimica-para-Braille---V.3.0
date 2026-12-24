import { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { STLLoader } from 'three-stdlib';
import { BufferAttribute, Color } from 'three';

// Renderiza uma malha STL centralizada na cena e reporta suas dimensões (X/Y/Z)
// via callback, para alimentar o DimensionsOverlay.
// `deitado`: o STL já vem na posição de impressão (Z para cima, como no
// fatiador). A cena do Three.js usa Y para cima, então a malha é girada para
// aparecer deitada sobre a grade. As dimensões são medidas antes do giro,
// nos eixos do arquivo STL.
// `emPe`: o STL vem em pé (Z para cima) e aparece em pé. O mesmo giro é feito
// antes de medir: largura, altura e espessura continuam em X, Y e Z na tela.
// `coresTriangulos` + `corDetalhes`: peça colorida (Braille e letras noutra cor).
const StlModel = ({ url, cor, onDimensionsParsed, deitado = false, emPe = false, coresTriangulos = null, corDetalhes = null }) => {
  const originalGeom = useLoader(STLLoader, url);

  const geom = useMemo(() => {
    const clonedGeom = originalGeom.clone();
    if (emPe) clonedGeom.rotateX(-Math.PI / 2);
    clonedGeom.computeBoundingBox();
    const box = clonedGeom.boundingBox;

    if (onDimensionsParsed) {
      const sizeX = Math.abs(box.max.x - box.min.x);
      const sizeY = Math.abs(box.max.y - box.min.y);
      const sizeZ = Math.abs(box.max.z - box.min.z);
      onDimensionsParsed({ x: sizeX.toFixed(1), y: sizeY.toFixed(1), z: sizeZ.toFixed(1) });
    }

    if (deitado) {
      clonedGeom.rotateX(-Math.PI / 2);
      clonedGeom.computeBoundingBox();
    }
    const b = clonedGeom.boundingBox;
    const centerX = (b.max.x + b.min.x) / 2;
    const centerZ = (b.max.z + b.min.z) / 2;
    clonedGeom.translate(-centerX, -b.min.y, -centerZ);
    clonedGeom.computeBoundingBox();
    return clonedGeom;
  }, [originalGeom, onDimensionsParsed, deitado, emPe]);

  // Os vértices do STL vêm na ordem dos triângulos (3 por face), sem índice.
  const geomColorida = useMemo(() => {
    if (!coresTriangulos || !corDetalhes) return null;
    const g = geom.clone();
    const paleta = [new Color(cor || '#0e52c2'), new Color(corDetalhes)];
    const valores = new Float32Array(coresTriangulos.length * 9);
    coresTriangulos.forEach((c, t) => { for (let v = 0; v < 3; v++) paleta[c].toArray(valores, t * 9 + v * 3); });
    g.setAttribute('color', new BufferAttribute(valores, 3));
    return g;
  }, [geom, coresTriangulos, cor, corDetalhes]);

  return (
    <mesh geometry={geomColorida || geom} castShadow receiveShadow position={[0, 0, 0]}>
      {/* key: o material precisa ser recriado ao ligar ou desligar a cor por vértice */}
      <meshStandardMaterial key={geomColorida ? 'colorida' : 'monocor'} vertexColors={!!geomColorida} color={geomColorida ? '#ffffff' : (cor || "#0e52c2")} roughness={0.4} metalness={0.1} />
    </mesh>
  );
};

export default StlModel;
