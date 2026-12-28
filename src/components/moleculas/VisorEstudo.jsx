import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { BufferAttribute, BufferGeometry, Color, DoubleSide, Quaternion, Vector3 } from 'three';
import { Maximize, Minus, Plus } from 'lucide-react';
import { elemento } from '../../moleculas/elementos';
import { PADROES_MOLECULA, raioDoAtomo, varetas } from '../../moleculas/tracado';
import { norma, perpendicular, soma, sub, unitario, vetorial, vezes } from '../../moleculas/vetores';
import { CAMPO, CILINDRO, EIXO_Y, ESFERA, FUNDO, limites, texturaDo } from './cena';

// Visualizador de "Estude a molécula": a molécula com o orbital, o potencial,
// a vibração ou os elementos de simetria em volta dela.

const TRACO = { ...PADROES_MOLECULA, tamanhoAtomo: 80, vareta: 65 };
const AMPLITUDE = 0.35; // Å do átomo que mais se mexe: exagerada, para dar para ver
const VOLTA = 1.1; // segundos por vai e vem
const ROTULO = 0.55;

/** Átomos e ligações. Com `movimento`, vibram sem passar pelo React a cada quadro. */
const Bolas = ({ mol, movimento, tocando }) => {
  const esferas = useRef([]); const simbolos = useRef([]); const tubos = useRef([]);
  const tempo = useRef(0);
  const indice = useMemo(() => new Map(mol.atomos.map((a, i) => [a.id, i])), [mol]);
  const linhas = useMemo(() => varetas(mol, TRACO).map(v => {
    const [i, j] = [indice.get(v.a), indice.get(v.b)];
    const lado = sub(v.p, mol.atomos[i].p);
    return { ...v, i, j, lado, parte: norma(sub(v.m, v.p)) / (norma(sub(v.q, v.p)) || 1) };
  }), [mol, indice]);

  const posicionar = useCallback((fase, camera) => {
    const p = mol.atomos.map((a, i) => (movimento ? soma(a.p, vezes(movimento[i], AMPLITUDE * fase)) : a.p));
    p.forEach((q, i) => {
      esferas.current[i]?.position.set(...q);
      const s = simbolos.current[i];
      if (s) { const v = new Vector3(...q); s.position.copy(v).addScaledVector(camera.position.clone().sub(v).normalize(), raioDoAtomo(mol.atomos[i].z, TRACO) * 1.04); }
    });
    linhas.forEach((l, k) => {
      const [a, b] = [soma(p[l.i], l.lado), soma(p[l.j], l.lado)];
      const meio = soma(a, vezes(sub(b, a), l.parte));
      [[a, meio], [meio, b]].forEach(([de, ate], metade) => {
        const tubo = tubos.current[k * 2 + metade];
        if (!tubo) return;
        tubo.position.set(...vezes(soma(de, ate), 0.5));
        tubo.quaternion.setFromUnitVectors(EIXO_Y, new Vector3(...unitario(sub(ate, de))));
        tubo.scale.set(l.raio, norma(sub(ate, de)), l.raio);
      });
    });
  }, [mol, movimento, linhas]);

  const { camera, invalidate } = useThree();
  useLayoutEffect(() => { tempo.current = 0; posicionar(0, camera); invalidate(); }, [posicionar, camera, invalidate]);
  useFrame((estado, passo) => {
    if (movimento && tocando) tempo.current += Math.min(passo, 0.05);
    posicionar(Math.sin(tempo.current / VOLTA * 2 * Math.PI), estado.camera);
  });

  return (
    <>
      {linhas.flatMap((l, k) => [l.za, l.zb].map((z, metade) => (
        <mesh key={`${k} ${metade}`} ref={(m) => { tubos.current[k * 2 + metade] = m; }} geometry={CILINDRO}>
          <meshStandardMaterial color={elemento(z).cor} roughness={0.4} metalness={0.1} />
        </mesh>
      )))}
      {mol.atomos.map((a, i) => {
        const { cor, simbolo } = elemento(a.z); const raio = raioDoAtomo(a.z, TRACO);
        return (
          <group key={a.id}>
            <mesh ref={(m) => { esferas.current[i] = m; }} geometry={ESFERA} scale={raio}><meshStandardMaterial color={cor} roughness={0.3} metalness={0.1} /></mesh>
            <sprite ref={(m) => { simbolos.current[i] = m; }} scale={raio * 1.5}><spriteMaterial map={texturaDo(simbolo, cor)} transparent depthWrite={false} /></sprite>
          </group>
        );
      })}
    </>
  );
};

/** Superfície pronta do worker; `valores` pinta cada ponto conforme `corDe`. */
const Nuvem = ({ malha, cor, corDe, opacidade }) => {
  const geometria = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(malha.vertices, 3));
    g.setAttribute('normal', new BufferAttribute(malha.normais, 3));
    g.setIndex(new BufferAttribute(malha.indices, 1));
    if (corDe) {
      const cores = new Float32Array(malha.vertices.length);
      malha.valores.forEach((v, i) => new Color(corDe(v)).toArray(cores, i * 3));
      g.setAttribute('color', new BufferAttribute(cores, 3));
    }
    return g;
  }, [malha, corDe]);
  useEffect(() => () => geometria.dispose(), [geometria]);
  return (
    <mesh geometry={geometria} renderOrder={2}>
      <meshStandardMaterial color={corDe ? '#ffffff' : cor} vertexColors={!!corDe} transparent opacity={opacidade} roughness={0.45} metalness={0} />
    </mesh>
  );
};

const Reta = ({ de, ate, raio, cor }) => {
  const giro = useMemo(() => new Quaternion().setFromUnitVectors(EIXO_Y, new Vector3(...unitario(sub(ate, de)))), [de, ate]);
  return (
    <mesh geometry={CILINDRO} position={vezes(soma(de, ate), 0.5)} quaternion={giro} scale={[raio, norma(sub(ate, de)), raio]}>
      <meshStandardMaterial color={cor} roughness={0.6} />
    </mesh>
  );
};

/** Eixos (retas com o nome nas pontas), planos (discos translúcidos) e centro de inversão. */
const Simetria = ({ simetria, visiveis }) => {
  const { centro, raio, elementos } = simetria;
  const tamanho = raio + 1.1;
  return elementos.filter(e => visiveis.has(e.id)).flatMap(e => e.direcoes.map((d, i) => {
    const chave = `${e.id} ${i}`;
    const nome = (p) => <sprite position={p} scale={ROTULO * 1.6} renderOrder={4}><spriteMaterial map={texturaDo(e.nome, '#ffffff', e.cor)} transparent depthTest={false} /></sprite>;
    if (e.tipo === 'centro') return <group key={chave}><mesh geometry={ESFERA} position={centro} scale={0.16} renderOrder={3}><meshBasicMaterial color={e.cor} depthTest={false} transparent /></mesh>{nome(soma(centro, [0, 0, 0.7]))}</group>;
    if (e.tipo === 'plano') {
      const giro = new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), new Vector3(...d));
      const borda = new Vector3(Math.SQRT1_2, Math.SQRT1_2, 0).applyQuaternion(giro).multiplyScalar(tamanho).toArray();
      return (
        <group key={chave}>
          <mesh position={centro} quaternion={giro} renderOrder={2}><circleGeometry args={[tamanho, 64]} /><meshBasicMaterial color={e.cor} transparent opacity={0.22} side={DoubleSide} depthWrite={false} /></mesh>
          <mesh position={centro} quaternion={giro}><torusGeometry args={[tamanho, 0.025, 8, 96]} /><meshBasicMaterial color={e.cor} /></mesh>
          {nome(soma(centro, borda))}
        </group>
      );
    }
    // O eixo impróprio fica na mesma reta de um eixo comum: sai mais comprido e mais fino.
    const meia = tamanho * (e.tipo === 'improprio' ? 1.35 : 1.1);
    const [de, ate] = [soma(centro, vezes(d, -meia)), soma(centro, vezes(d, meia))];
    return <group key={chave}><Reta de={de} ate={ate} raio={e.tipo === 'improprio' ? 0.03 : 0.05} cor={e.cor} />{nome(soma(centro, vezes(d, meia + ROTULO * 0.6)))}</group>;
  }));
};

/** Setas com a direção e o tamanho do movimento de cada átomo. */
const Setas = ({ mol, movimento }) => mol.atomos.map((a, i) => {
  const t = norma(movimento[i]);
  if (t < 0.12) return null;
  const d = unitario(movimento[i]);
  const de = soma(a.p, vezes(d, raioDoAtomo(a.z, TRACO)));
  const ate = soma(de, vezes(d, 0.25 + t * 0.75));
  return (
    <group key={a.id}>
      <Reta de={de} ate={ate} raio={0.045} cor="#c0189a" />
      <mesh position={soma(ate, vezes(d, 0.1))} quaternion={new Quaternion().setFromUnitVectors(EIXO_Y, new Vector3(...d))}>
        <coneGeometry args={[0.12, 0.26, 16]} /><meshStandardMaterial color="#c0189a" />
      </mesh>
    </group>
  );
});

/** Etiquetas δ⁺ e δ⁻ logo para fora da superfície, ao lado de cada átomo com carga parcial. A molécula e a superfície escondem as que estão atrás delas. */
const Cargas = ({ mol, parciais, cores }) => mol.atomos.map((a, i) => {
  if (!parciais[i]) return null;
  // Para o lado oposto ao das ligações; cercado de vizinhos, por cima do plano deles.
  const ligados = mol.ligacoes.flatMap(l => (l.a === a.id ? [l.b] : l.b === a.id ? [l.a] : [])).map(id => unitario(sub(mol.atomos.find(x => x.id === id).p, a.p)));
  const fora = vezes(ligados.reduce(soma, [0, 0, 0]), -1);
  let direcao = unitario(fora);
  if (norma(fora) < 0.5) {
    const normal = ligados.length > 1 ? vetorial(ligados[0], ligados[1]) : [0, 0, 1];
    direcao = norma(normal) > 0.1 ? unitario(normal) : perpendicular(ligados[0]);
    if (direcao[2] < 0) direcao = vezes(direcao, -1);
  }
  return (
    <sprite key={a.id} position={soma(a.p, vezes(direcao, elemento(a.z).vdw + 0.45))} scale={0.75} renderOrder={4}>
      <spriteMaterial map={texturaDo(parciais[i] > 0 ? 'δ+' : 'δ−', '#ffffff', cores[parciais[i] > 0 ? 1 : 0])} transparent alphaTest={0.5} />
    </sprite>
  );
});

const Camera = ({ controles, centro, raio, vez }) => {
  const { camera, size, invalidate } = useThree();
  const proporcao = Math.min(1, size.width / size.height);
  useEffect(() => {
    const d = raio / Math.sin((CAMPO / 2) * Math.PI / 180) / proporcao;
    camera.up.set(0, 0, 1);
    camera.position.set(centro[0] + d * 0.12, centro[1] - d * 0.72, centro[2] + d * 0.68);
    controles.current?.target.set(...centro);
    controles.current?.update();
    invalidate();
    // Só muda a vista ao trocar de molécula, de tipo de estudo ou no botão.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vez, camera, proporcao]);
  // Uma nuvem maior que a vista (o 6s do césio, por exemplo) afasta a câmera, sem mudar o giro.
  useEffect(() => {
    const c = controles.current; const d = raio / Math.sin((CAMPO / 2) * Math.PI / 180) / proporcao;
    if (!c || camera.position.distanceTo(c.target) >= d) return;
    camera.position.sub(c.target).setLength(d).add(c.target);
    c.update(); invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raio]);
  return null;
};

const TOQUE = { tempo: 350, movimento: 10, entre: 40 }; // ms do toque e do intervalo; px que o dedo pode andar em um toque e entre os dois
/** Chama `aoTocar` com dois toques (ou dois cliques) rápidos no mesmo lugar; girar e aproximar com os dedos não contam. */
function useDoisToques(aoTocar) {
  const dedos = useRef(new Map()); const anterior = useRef(null);
  if (!aoTocar) return {};
  const soltar = (e) => { const d = dedos.current.get(e.pointerId); dedos.current.delete(e.pointerId); return d; };
  return {
    onPointerDown: (e) => {
      dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp });
      if (dedos.current.size > 1) { anterior.current = null; dedos.current.forEach(d => { d.varios = true; }); }
    },
    onPointerCancel: soltar,
    onPointerUp: (e) => {
      const d = soltar(e); const a = anterior.current;
      anterior.current = null;
      if (!d || d.varios || e.button > 0 || e.timeStamp - d.t > TOQUE.tempo || Math.hypot(e.clientX - d.x, e.clientY - d.y) > TOQUE.movimento) return;
      if (a && d.t - a.t < TOQUE.tempo && Math.hypot(d.x - a.x, d.y - a.y) < TOQUE.entre) aoTocar();
      else anterior.current = { x: d.x, y: d.y, t: e.timeStamp };
    }
  };
}

const alcance = ({ vertices }, centro) => { let r = 0; for (let i = 0; i < vertices.length; i += 3) r = Math.max(r, Math.hypot(vertices[i] - centro[0], vertices[i + 1] - centro[1], vertices[i + 2] - centro[2])); return r; };

/**
 * `orbital` { positiva, negativa }, `potencial` { malha, corDe, parciais, coresDasCargas } (`parciais` nulo esconde as etiquetas), `vibracao`
 * { movimento, tocando, setas } ou `simetria` { simetria, visiveis }.
 */
const VisorEstudo = ({ mol, orbital, cores, potencial, vibracao, simetria, descricao, vez, onEnquadrar, onDoisToques, className = '' }) => {
  const controles = useRef(null);
  const { centro, raio } = limites(mol, 1.2);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const nuvem = useMemo(() => (orbital ? Math.max(alcance(orbital.positiva, centro), alcance(orbital.negativa, centro)) : 0), [orbital]);
  const folga = simetria ? raio * 1.05 + 1.6 : Math.max(raio + (potencial ? 1.8 : 1.3), nuvem * 1.05);
  const toques = useDoisToques(onDoisToques);

  const aproximar = (fator) => {
    const c = controles.current;
    if (!c) return;
    c.object.position.sub(c.target).multiplyScalar(fator).add(c.target);
    c.update();
  };
  const aoTeclar = (e) => {
    const c = controles.current;
    const giro = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key];
    if (giro && c) { c.setAzimuthalAngle(c.getAzimuthalAngle() + giro[0]); c.setPolarAngle(Math.min(3.1, Math.max(0.05, c.getPolarAngle() + giro[1]))); c.update(); }
    else if (e.key === '+' || e.key === '=') aproximar(1 / 1.15);
    else if (e.key === '-') aproximar(1.15);
    else return;
    e.preventDefault();
  };

  const botao = 'p-2 rounded-md bg-[#ffffff] text-[#0f172a] border border-[#94a3b8] shadow hover:bg-[#e2e8f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0f172a]';
  return (
    <div className={`relative rounded-lg overflow-hidden border border-slate-300 ${className}`} style={{ backgroundColor: FUNDO }} data-visor-estudo>
      <div role="application" tabIndex={0} aria-label={`${descricao} Setas giram; mais e menos aproximam.`} onKeyDown={aoTeclar} {...toques}
        className="absolute inset-0 touch-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#c0189a]">
        <div aria-hidden="true" className="absolute inset-0">
          <Canvas frameloop={vibracao?.tocando ? 'always' : 'demand'} camera={{ fov: CAMPO, near: 0.1, far: 500 }}>
            <hemisphereLight args={['#ffffff', '#64748b', 1.1]} position={[0, 0, 1]} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[-6, -8, 14]} intensity={1.6} />
            <directionalLight position={[8, 10, -6]} intensity={0.5} />
            <OrbitControls ref={controles} enablePan={false} minDistance={3} maxDistance={150} makeDefault />
            <Camera controles={controles} centro={centro} raio={folga} vez={vez} />
            <Bolas mol={mol} movimento={vibracao?.movimento} tocando={vibracao?.tocando} />
            {vibracao?.setas && vibracao.movimento && <Setas mol={mol} movimento={vibracao.movimento} />}
            {orbital && <Nuvem malha={orbital.positiva} cor={cores[0]} opacidade={0.72} />}
            {orbital && <Nuvem malha={orbital.negativa} cor={cores[1]} opacidade={0.72} />}
            {potencial && <Nuvem malha={potencial.malha} corDe={potencial.corDe} opacidade={0.82} />}
            {potencial?.parciais && <Cargas mol={mol} parciais={potencial.parciais} cores={potencial.coresDasCargas} />}
            {simetria && <Simetria {...simetria} />}
          </Canvas>
        </div>
      </div>
      <div className="absolute top-3 right-3 flex flex-col gap-2">
        <button type="button" onClick={() => aproximar(1 / 1.25)} aria-label="Aproximar o estudo" title="Aproximar" className={botao}><Plus className="w-5 h-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => aproximar(1.25)} aria-label="Afastar o estudo" title="Afastar" className={botao}><Minus className="w-5 h-5" aria-hidden="true" /></button>
        <button type="button" onClick={onEnquadrar} aria-label="Voltar o estudo à vista inicial" title="Vista inicial" className={botao}><Maximize className="w-5 h-5" aria-hidden="true" /></button>
      </div>
    </div>
  );
};

export default VisorEstudo;
