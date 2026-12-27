import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import DadoMontavel from './DadoMontavel';
import { aplicarPose, passoDaMontagem, poseDaMontagem } from './pecasDado';

const DURACAO_MONTAGEM = 5; // segundos
const DURACAO_VIRADA = 0.8;
const ZOOM_MONTADO = 0.5;   // o dado fechado é bem menor que a peça plana

const semMovimento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const aproximar = (valor, alvo, passo) => (valor < alvo ? Math.min(alvo, valor + passo) : Math.max(alvo, valor - passo));

const Animacao = ({ pecas, tipo, montado, virado, aoMudarPasso }) => {
  const dadoRef = useRef(null);
  const estadoRef = useRef({ p: 0, virada: 0, passo: 0, zoom: 1, altura: 0 });
  const invalidate = useThree(s => s.invalidate);

  // A cena só é redesenhada quando algo muda (frameloop="demand").
  useEffect(() => { invalidate(); }, [montado, virado, tipo, pecas, invalidate]);

  useFrame(({ camera, controls, size }, delta) => {
    const estado = estadoRef.current;
    const alvoP = montado ? 1 : 0; const alvoV = virado ? 1 : 0;
    // Depois de um tempo parada, o primeiro delta vem enorme: limita o salto.
    const dt = semMovimento() ? Infinity : Math.min(delta, 0.05);
    // Desvira antes de começar a montar ou desmontar.
    estado.virada = aproximar(estado.virada, alvoV, dt / DURACAO_VIRADA);
    if (estado.virada === alvoV) estado.p = aproximar(estado.p, alvoP, dt / DURACAO_MONTAGEM);

    const pose = poseDaMontagem(estado.p, estado.virada);
    aplicarPose(dadoRef.current, pose);

    // A câmera acompanha o dado sem perder o giro e o zoom escolhidos pela pessoa.
    if (controls) {
      // Em área estreita (celular, coluna) a câmera recua para a peça caber na largura.
      const recuo = Math.max(1, size.height / size.width);
      const zoom = recuo * (1 + (ZOOM_MONTADO - 1) * pose.fechado);
      const deslocamento = camera.position.clone().sub(controls.target).multiplyScalar(zoom / estado.zoom);
      controls.target.y += pose.altura - estado.altura;
      estado.altura = pose.altura;
      camera.position.copy(controls.target).add(deslocamento);
      estado.zoom = zoom;
      controls.update();
    }

    const passo = passoDaMontagem(estado.p);
    if (passo !== estado.passo) { estado.passo = passo; aoMudarPasso(passo); }
    if (estado.p !== alvoP || estado.virada !== alvoV) invalidate();
  });

  return <DadoMontavel ref={dadoRef} pecas={pecas} tipo={tipo} />;
};

/** Cena 3D da montagem: dado, luzes, grade de 1 cm e controle de câmera. */
const CenaMontagem = (props) => (
  <Canvas shadows flat frameloop="demand" camera={{ position: [-36, 46, 50], fov: 40, near: 1, far: 600 }}>
    <hemisphereLight args={['#ffffff', '#94a3b8', 1.5]} />
    <ambientLight intensity={0.5} />
    <directionalLight position={[-20, 45, 30]} intensity={1.7} castShadow
      shadow-mapSize={[1024, 1024]} shadow-camera-left={-35} shadow-camera-right={35}
      shadow-camera-top={35} shadow-camera-bottom={-35} shadow-normalBias={0.05} />
    <directionalLight position={[25, 15, -20]} intensity={0.7} />
    {/* Ilumina os símbolos quando a peça é vista por baixo. */}
    <directionalLight position={[0, -40, 10]} intensity={0.8} />
    <Animacao {...props} />
    <gridHelper args={[120, 12, '#94a3b8', '#475569']} position={[0, -0.05, 0]} />
    <OrbitControls makeDefault enablePan={false} minDistance={18} maxDistance={200} />
  </Canvas>
);

export default CenaMontagem;
