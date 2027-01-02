import { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { STLLoader } from 'three-stdlib';
import { Box3, BufferAttribute, BufferGeometry } from 'three';
import PecasGiratorias from './PecasGiratorias';

/** Geometria do Three.js de uma parte da peça colorida, com faces planas como no STL. */
const geometriaDaParte = ({ vertices, indices }) => {
  const indexada = new BufferGeometry();
  indexada.setAttribute('position', new BufferAttribute(vertices, 3));
  indexada.setIndex(new BufferAttribute(indices, 1));
  const g = indexada.toNonIndexed();
  g.computeVertexNormals();
  return g;
};

const caixaDe = (geometrias) => geometrias.reduce((caixa, g) => {
  g.computeBoundingBox();
  return caixa.union(g.boundingBox);
}, new Box3());

// Renderiza uma malha STL centralizada na cena e reporta suas dimensões (X/Y/Z)
// via callback, para alimentar o DimensionsOverlay.
// `deitado`: o STL já vem na posição de impressão (Z para cima, como no
// fatiador). A cena do Three.js usa Y para cima, então a malha é girada para
// aparecer deitada sobre a grade. As dimensões são medidas antes do giro,
// nos eixos do arquivo STL.
// `emPe`: o STL vem em pé (Z para cima) e aparece em pé. O mesmo giro é feito
// antes de medir: largura, altura e espessura continuam em X, Y e Z na tela.
// `partes` + `corDetalhes`: mostra a peça colorida (as mesmas malhas do 3MF) no
// lugar do STL. Uma parte com `cor` própria (elementos das moléculas) usa a dela.
// `giro`: só no giroscópio (sem `deitado` nem `emPe`), as peças móveis, que giram com `girando` (ver pecasMoveis.js).
const StlModel = ({ url, cor, onDimensionsParsed, deitado = false, emPe = false, partes = null, corDetalhes = null, giro = null, girando = false, aoTerminarGiro }) => {
  const geometriaStl = useLoader(STLLoader, url);

  const { malhas, desvio } = useMemo(() => {
    const geometrias = partes ? partes.map(geometriaDaParte) : [geometriaStl.clone()];
    if (emPe) geometrias.forEach(g => g.rotateX(-Math.PI / 2));
    let { min, max } = caixaDe(geometrias);

    if (onDimensionsParsed) {
      onDimensionsParsed({ x: (max.x - min.x).toFixed(1), y: (max.y - min.y).toFixed(1), z: (max.z - min.z).toFixed(1) });
    }

    if (deitado) {
      geometrias.forEach(g => g.rotateX(-Math.PI / 2));
      ({ min, max } = caixaDe(geometrias));
    }
    const desvio = [-(max.x + min.x) / 2, -min.y, -(max.z + min.z) / 2];
    geometrias.forEach(g => g.translate(...desvio));
    const malhas = geometrias.map((geometria, i) => ({ geometria, detalhe: !!partes?.[i].detalhe, corPropria: partes?.[i].cor }));
    return { malhas, desvio };
  }, [geometriaStl, partes, onDimensionsParsed, deitado, emPe]);

  const geometriasDoGiro = useMemo(() => malhas.map(m => m.geometria), [malhas]);
  const triangulosDoGiro = useMemo(() => giro && (partes ? giro.triangulosDasPartes : [giro.triangulos]), [giro, partes]);

  const materialDe = ({ detalhe, corPropria }) => (
    <meshStandardMaterial color={corPropria || (detalhe && corDetalhes) || cor || '#0e52c2'} roughness={0.4} metalness={0.1} />
  );

  if (giro) {
    return (
      <PecasGiratorias
        key={url}
        geometrias={geometriasDoGiro} triangulos={triangulosDoGiro}
        materiais={malhas.map(materialDe)} eixos={giro.eixos} centro={[desvio[0], desvio[1], desvio[2] + giro.altura]} girando={girando} aoTerminar={aoTerminarGiro}
      />
    );
  }

  return malhas.map((malha) => (
    <mesh key={malha.geometria.uuid} geometry={malha.geometria} castShadow receiveShadow>{materialDe(malha)}</mesh>
  ));
};

export default StlModel;
