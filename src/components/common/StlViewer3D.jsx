import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Bounds } from '@react-three/drei';
import StlModel from './StlModel';
import DimensionsOverlay from './DimensionsOverlay';
import IconeGiroscopio from '../icons/IconeGiroscopio';
import { corDosDetalhes } from '../../gerador3d/cores';
import { someNoVisualizador } from '../../data/theme';
import iconeRotacao from '../../assets/icone-rotacao.svg';

/**
 * Visualizador 3D interativo compartilhado pelas abas "Gerador Braille" e "Blocos Iônicos":
 * renderiza o STL, o overlay de dimensões e o botão de auto-rotação, com câmera/altura configuráveis por peça.
 *
 * `giro` (só no giroscópio) mostra, ao lado, o botão que gira os anéis por 7 segundos.
 *
 * Acessibilidade: só o <Canvas> fica oculto para leitores de tela; o botão de
 * rotação continua acessível e as dimensões são lidas em texto.
 * Iluminação feita só com luzes locais (sem baixar mapas HDR de CDNs externas).
 */
const StlViewer3D = ({
  url, cor, dimensions, onDimensionsParsed, mostrarDimensoes, onToggleDimensoes,
  autoRotate, onToggleAutoRotate, height = 350, cameraPosition = [0, 50, 100],
  deitado = false, emPe = false, partes = null, corDetalhes = null, giro = null,
  helpText = 'Arraste para girar • Role para aproximar • 2 cliques para ocultar dimensões'
}) => {
  // Giro dos anéis (giroscópio): guarda a peça que está girando; uma peça nova começa parada.
  const [urlGirando, setUrlGirando] = useState(null);
  const girando = !!giro && urlGirando === url;
  const corBotao = someNoVisualizador(cor) ? '#cbd5e1' : cor;
  return (
    <div
      className="w-full bg-slate-900 rounded-lg overflow-hidden relative cursor-move"
      style={{ height }}
      onDoubleClick={onToggleDimensoes}
    >
      {dimensions && (
        <p className="sr-only">
          Dimensões da peça: largura {dimensions.x} milímetros, altura {dimensions.y} milímetros, espessura {dimensions.z} milímetros.
        </p>
      )}
      <DimensionsOverlay dimensions={dimensions} isVisible={mostrarDimensoes} />

      <div className="botoes-girar absolute top-4 right-4 z-10 flex gap-2">
        {giro && (
          <button
            type="button"
            onClick={() => setUrlGirando(girando ? null : url)}
            aria-label={girando ? 'Parar o giro dos anéis do giroscópio' : 'Girar os anéis do giroscópio'}
            title={girando ? 'Parar os anéis' : 'Girar os anéis'}
            className="p-1 rounded-full shadow-lg transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{ backgroundColor: girando ? cor : 'transparent', border: `2px solid ${corBotao}`, color: girando ? corDosDetalhes(cor) : corBotao }}
          >
            <IconeGiroscopio aria-hidden="true" className="w-12 h-12" />
          </button>
        )}
        {onToggleAutoRotate && (
          <button
            type="button"
            onClick={onToggleAutoRotate}
            aria-label={autoRotate ? 'Parar rotação automática da peça' : 'Girar a peça automaticamente'}
            aria-pressed={!!autoRotate}
            className="p-1 rounded-full shadow-lg transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            style={{
              backgroundColor: autoRotate ? cor : 'transparent', // Fundo totalmente transparente quando inativo
              border: `2px solid ${corBotao}`
            }}
            title={autoRotate ? 'Parar rotação' : 'Iniciar rotação'}
          >
            <div
              aria-hidden="true"
              className="w-12 h-12 transition-all duration-500"
              style={{
                backgroundColor: autoRotate ? corDosDetalhes(cor) : corBotao, // Ícone na cor dos detalhes se ativo, pintado com a paleta se inativo
                maskImage: `url(${iconeRotacao})`,
                WebkitMaskImage: `url(${iconeRotacao})`,
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center'
              }}
            />
          </button>
        )}
      </div>

      <div aria-hidden="true" className="absolute inset-0">
        <Canvas shadows camera={{ position: cameraPosition, fov: 45 }}>
          <Suspense fallback={null}>
            <hemisphereLight args={['#ffffff', '#334155', 1.1]} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
            <directionalLight position={[-15, 10, -10]} intensity={0.6} />
            <Bounds fit clip observe margin={1.2}>
              <StlModel url={url} cor={cor} onDimensionsParsed={onDimensionsParsed} deitado={deitado} emPe={emPe} partes={partes} corDetalhes={corDetalhes}
                giro={giro} girando={girando} aoTerminarGiro={() => setUrlGirando(null)} />
            </Bounds>
          </Suspense>
          <axesHelper args={[30]} />
          {/* Grade de 25 x 25 cm (quadrados de 1 cm): o tamanho seguro da mesa da impressora. */}
          <gridHelper args={[250, 25, '#94a3b8', '#475569']} position={[0, 0, 0]} />
          <OrbitControls autoRotate={autoRotate} autoRotateSpeed={2.0} makeDefault enablePan={true} enableZoom={true} />
        </Canvas>
      </div>

      <p aria-hidden="true" className="ajuda-visualizador absolute bottom-3 left-0 w-full text-center text-xs text-slate-300 font-medium pointer-events-none drop-shadow-md">{helpText}</p>
    </div>
  );
};

export default StlViewer3D;
