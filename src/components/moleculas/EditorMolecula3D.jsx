import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { BackSide, CanvasTexture, CylinderGeometry, Fog, Object3D, Quaternion, SphereGeometry, Vector3 } from 'three';
import { Maximize, Minus, Plus } from 'lucide-react';
import { corDosDetalhes } from '../../gerador3d/cores';
import { elemento } from '../../moleculas/elementos';
import { comprimentoIdeal, textoCarga } from '../../moleculas/quimica';
import { esticar, fatorDoComprimento, raioDaVareta, raioDoAtomo, varetas } from '../../moleculas/tracado';
import { distancia, soma, sub, unitario, vezes } from '../../moleculas/vetores';

// ============================================================================
// EDITOR 3D DE MOLÉCULAS
// Um dedo (ou o mouse) em um átomo monta ou move; no vazio, gira a molécula.
// Dois dedos ou a roda aproximam. A câmera é que gira em volta da molécula, e
// as posições dos átomos nunca mudam por causa da vista.
// Embaixo fica a mesa da impressora, com sombra, como no visualizador do STL.
// ============================================================================

const FUNDO = '#e8edf4'; // claro em todos os temas: o carbono é escuro e o hidrogênio, branco
const COR_ESCOLHIDO = '#c0189a';
const CAMPO = 35; // graus
const ESFERA = new SphereGeometry(1, 32, 20);
const CILINDRO = new CylinderGeometry(1, 1, 1, 16, 1, true);
const EIXO_Y = new Vector3(0, 1, 0);
// Vista inicial: a molécula deitada na mesa, vista de cima e um pouco de frente.
const VISTA_INICIAL = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 32 * Math.PI / 180);
const MESA = 250; // mm, em quadrados de 1 cm, igual à grade do visualizador

const texturas = new Map();
/** Imagem com o símbolo do átomo, na cor que se lê sobre a dele. */
function texturaDo(texto, cor) {
  const chave = `${texto} ${cor}`;
  if (!texturas.has(chave)) {
    const tela = document.createElement('canvas');
    tela.width = tela.height = 128;
    const c = tela.getContext('2d');
    c.font = `bold ${texto.length > 3 ? 44 : texto.length > 2 ? 56 : texto.length > 1 ? 72 : 88}px Arial, sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = corDosDetalhes(cor);
    c.fillText(texto, 64, 70);
    texturas.set(chave, new CanvasTexture(tela));
  }
  return texturas.get(chave);
}

const Vareta = ({ de, ate, raio, cor, opacidade = 1 }) => {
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

const Atomo = ({ atomo, raio, escolhido, simbolo, opacidade = 1 }) => {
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

/** Centro da molécula e raio da esfera que cabe em volta dela. */
const limites = ({ atomos }) => {
  const centro = atomos.length ? vezes(atomos.reduce((s, a) => soma(s, a.p), [0, 0, 0]), 1 / atomos.length) : [0, 0, 0];
  return { centro, raio: atomos.reduce((r, a) => Math.max(r, distancia(a.p, centro) + 0.6), 2.8) };
};

/** Luz com sombra, mesa quadriculada e neblina leve: o que dá a noção de profundidade. */
const Ambiente = ({ centro, raio, chao, escala }) => {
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

const EditorMolecula3D = ({
  mol: original, modo, zAtual, selecao, config, mostrarSimbolos, enquadrar, className = '',
  onTocarAtomo, onTocarLigacao, onTocarVazio, onLigarNovo, onLigar, onMover, onApagar, onLimparSelecao
}) => {
  // Aqui dentro as ligações já têm o comprimento escolhido; o que sai volta para Å de verdade.
  const mol = useMemo(() => esticar(original, config), [original, config]);
  const fator = fatorDoComprimento(config);
  const emAngstrom = (p) => vezes(p, 1 / fator);
  const caixaRef = useRef(null);
  const cenaRef = useRef(null); // { camera, invalidate } do Three.js
  const vista = useRef({ giro: VISTA_INICIAL.clone(), alvo: new Vector3(), distancia: 14 });
  const dedos = useRef(new Map());
  const gesto = useRef(null);
  // Durante o arraste: { tipo: 'ligar', de, para, p } ou { tipo: 'mover', id, p }
  const [previa, setPrevia] = useState(null);

  const aplicarVista = useCallback(() => {
    if (!cenaRef.current) return;
    const { camera, scene, invalidate } = cenaRef.current;
    const { giro, alvo, distancia: d } = vista.current;
    camera.position.set(0, 0, d).applyQuaternion(giro).add(alvo);
    camera.quaternion.copy(giro);
    camera.near = 0.1; camera.far = d + 200;
    scene.fog = new Fog(FUNDO, d, d * 2.6); // o que está atrás do centro clareia aos poucos
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    invalidate();
  }, []);

  const molRef = useRef(mol);
  useEffect(() => { molRef.current = mol; }, [mol]);

  /** Afasta a câmera o bastante para a molécula inteira aparecer. */
  const mostrarTudo = useCallback(() => {
    const { centro, raio } = limites(molRef.current);
    const caixa = caixaRef.current;
    const proporcao = caixa ? Math.min(1, caixa.clientWidth / caixa.clientHeight) : 1;
    vista.current.alvo.set(...centro);
    vista.current.distancia = (raio * 1.05) / Math.sin((CAMPO / 2) * Math.PI / 180) / proporcao;
    aplicarVista();
  }, [aplicarVista]);
  useEffect(() => {
    if (enquadrar.deFrente) vista.current.giro.copy(VISTA_INICIAL);
    mostrarTudo();
  }, [enquadrar, mostrarTudo]);

  // Ao alongar as ligações a câmera só se afasta se a molécula deixar de caber.
  const fatorAntes = useRef(fator);
  useEffect(() => {
    if (fatorAntes.current === fator) return;
    vista.current.alvo.multiplyScalar(fator / fatorAntes.current);
    fatorAntes.current = fator;
    const antes = vista.current.distancia;
    const alvo = vista.current.alvo.clone();
    mostrarTudo();
    if (vista.current.distancia < antes) { vista.current.distancia = antes; vista.current.alvo.copy(alvo); aplicarVista(); }
  }, [fator, mostrarTudo, aplicarVista]);

  const aproximar = useCallback((fator) => {
    vista.current.distancia = Math.min(150, Math.max(4, vista.current.distancia * fator));
    aplicarVista();
  }, [aplicarVista]);

  /** Gira a vista: dx e dy em pixels da tela. */
  const girarVista = (dx, dy) => {
    const passo = new Quaternion().setFromAxisAngle(EIXO_Y, -dx * 0.01)
      .multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -dy * 0.01));
    vista.current.giro.multiply(passo).normalize();
    aplicarVista();
  };

  // A roda do mouse aproxima em vez de rolar a página (precisa ser "não passivo").
  useEffect(() => {
    const caixa = caixaRef.current;
    const aoRolar = (e) => { e.preventDefault(); aproximar(e.deltaY > 0 ? 1.1 : 1 / 1.1); };
    caixa.addEventListener('wheel', aoRolar, { passive: false });
    return () => caixa.removeEventListener('wheel', aoRolar);
  }, [aproximar]);

  // --- O que está embaixo do dedo -------------------------------------------
  const naTela = (p) => {
    const { camera } = cenaRef.current;
    const r = caixaRef.current.getBoundingClientRect();
    const v = new Vector3(...p);
    const fundo = v.distanceTo(camera.position);
    v.project(camera);
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, fundo, porA: r.height / 2 / Math.tan((CAMPO / 2) * Math.PI / 180) / fundo };
  };
  // Dedo é menos preciso que mouse; no celular a página também é reduzida (janelaCelular.js).
  const folga = (e) => (e.pointerType === 'touch' ? 16 * Math.max(1, document.documentElement.clientWidth / (window.screen.width || Infinity)) : 6);

  const atomoEm = (e, menos = null) => {
    let melhor = null;
    mol.atomos.forEach(a => {
      if (a.id === menos) return;
      const t = naTela(a.p);
      const d = Math.hypot(t.x - e.clientX, t.y - e.clientY) - raioDoAtomo(a.z, config) * t.porA;
      if (d > folga(e)) return;
      // Dentro da bola ganha a da frente; fora dela, a mais próxima do dedo.
      const nota = d <= 0 ? t.fundo - 1e4 : d;
      if (!melhor || nota < melhor.nota) melhor = { id: a.id, nota };
    });
    return melhor?.id ?? null;
  };
  const ligacaoEm = (e) => {
    let melhor = null;
    mol.ligacoes.forEach(({ a, b }) => {
      const [p, q] = [a, b].map(id => naTela(mol.atomos.find(x => x.id === id).p));
      const [dx, dy] = [q.x - p.x, q.y - p.y];
      const t = Math.min(1, Math.max(0, ((e.clientX - p.x) * dx + (e.clientY - p.y) * dy) / (dx * dx + dy * dy || 1)));
      const d = Math.hypot(p.x + t * dx - e.clientX, p.y + t * dy - e.clientY);
      const limite = Math.max(folga(e), raioDaVareta(config) * p.porA * 1.5);
      if (d <= limite && (!melhor || d < melhor.d)) melhor = { a, b, d };
    });
    return melhor;
  };
  /**
   * Ponto do espaço embaixo do dedo. Com a mesa vista de cima, na mesma altura
   * de `ref` (o desenho fica deitado); vista de lado, na mesma profundidade.
   */
  const noEspaco = (e, ref) => {
    const { camera } = cenaRef.current;
    const r = caixaRef.current.getBoundingClientRect();
    const raio = new Vector3((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2, 0.5).unproject(camera).sub(camera.position).normalize();
    const frente = new Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const plano = Math.abs(frente.z) > 0.75 ? new Vector3(0, 0, 1) : frente;
    const t = new Vector3(...ref).sub(camera.position).dot(plano) / raio.dot(plano);
    return camera.position.clone().addScaledVector(raio, t).toArray();
  };

  // --- Gestos -----------------------------------------------------------------
  const aoApertar = (e) => {
    if (e.button > 0 || !cenaRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (dedos.current.size > 1) { gesto.current = { tipo: 'pinca' }; setPrevia(null); return; }
    const id = atomoEm(e);
    const tipo = id !== null && modo === 'montar' ? 'ligar' : id !== null && modo === 'ajustar' ? 'mover' : 'girar';
    gesto.current = { tipo, id, x: e.clientX, y: e.clientY, andou: false, limiar: Math.max(6, folga(e) * 0.6) };
  };

  const aoMover = (e) => {
    const antes = dedos.current.get(e.pointerId);
    const g = gesto.current;
    if (!antes || !g) return;
    const agora = { x: e.clientX, y: e.clientY };
    if (g.tipo === 'pinca') {
      const outro = [...dedos.current].find(([id]) => id !== e.pointerId)?.[1];
      dedos.current.set(e.pointerId, agora);
      if (!outro) return;
      const medida = (p) => Math.hypot(p.x - outro.x, p.y - outro.y) || 1;
      const porPixel = 1 / naTela(vista.current.alvo.toArray()).porA;
      const { giro, alvo } = vista.current;
      alvo.add(new Vector3(-(agora.x - antes.x) / 2 * porPixel, (agora.y - antes.y) / 2 * porPixel, 0).applyQuaternion(giro));
      aproximar(medida(antes) / medida(agora));
      return;
    }
    if (!g.andou && Math.hypot(e.clientX - g.x, e.clientY - g.y) < g.limiar) return;
    g.andou = true;
    dedos.current.set(e.pointerId, agora);
    if (g.tipo === 'girar') { girarVista(agora.x - antes.x, agora.y - antes.y); return; }
    const atomo = mol.atomos.find(a => a.id === g.id);
    if (!atomo) return;
    const p = noEspaco(e, atomo.p);
    if (g.tipo === 'mover') { setPrevia({ tipo: 'mover', id: g.id, p }); return; }
    const para = atomoEm(e, g.id);
    const direcao = unitario(sub(p, atomo.p));
    setPrevia({ tipo: 'ligar', de: g.id, para, direcao, p: para !== null ? mol.atomos.find(a => a.id === para).p : soma(atomo.p, vezes(direcao, comprimentoIdeal(atomo.z, zAtual, 1) * fator)) });
  };

  const aoSoltar = (e, cancelado = false) => {
    if (!dedos.current.delete(e.pointerId)) return;
    const g = gesto.current;
    if (g?.tipo === 'pinca') { if (!dedos.current.size) gesto.current = null; return; }
    gesto.current = null;
    setPrevia(null);
    if (!g || cancelado) return;
    if (!g.andou) {
      if (g.id !== null) { onTocarAtomo(g.id); return; }
      const l = ligacaoEm(e);
      if (l) onTocarLigacao(l.a, l.b);
      else onTocarVazio(emAngstrom(noEspaco(e, vista.current.alvo.toArray())));
      return;
    }
    if (g.tipo === 'girar' || !previa) return;
    if (previa.tipo === 'mover') onMover(previa.id, emAngstrom(previa.p));
    else if (previa.para !== null) onLigar(previa.de, previa.para);
    else {
      // Soltar em cima do próprio átomo desiste do arraste.
      const t = naTela(mol.atomos.find(a => a.id === g.id).p);
      if (Math.hypot(t.x - e.clientX, t.y - e.clientY) > g.limiar * 1.5) onLigarNovo(previa.de, previa.direcao);
    }
  };

  const aoTeclar = (e) => {
    const giros = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
    if (giros) girarVista(...giros);
    else if (e.key === '+' || e.key === '=') aproximar(1 / 1.15);
    else if (e.key === '-') aproximar(1.15);
    else if ((e.key === 'Delete' || e.key === 'Backspace') && selecao.length) onApagar(selecao[selecao.length - 1]);
    else if (e.key === 'Escape') onLimparSelecao();
    else return;
    e.preventDefault();
  };

  const visivel = useMemo(() => (previa?.tipo === 'mover'
    ? { ...mol, atomos: mol.atomos.map(a => (a.id === previa.id ? { ...a, p: previa.p } : a)) } : mol), [mol, previa]);
  // A mesa acompanha a molécula guardada, e não o arraste, para não tremer debaixo do dedo.
  const mesa = useMemo(() => ({
    ...limites(mol),
    chao: mol.atomos.length ? Math.min(...mol.atomos.map(a => a.p[2] - raioDoAtomo(a.z, config))) : -0.5
  }), [mol, config]);
  const linhas = useMemo(() => varetas(visivel, config), [visivel, config]);
  const origem = previa?.tipo === 'ligar' ? mol.atomos.find(a => a.id === previa.de) : null;

  const botao = 'p-2 rounded-md bg-[#ffffff] text-[#0f172a] border border-[#94a3b8] shadow hover:bg-[#e2e8f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0f172a]';
  return (
    <div className={`relative rounded-lg overflow-hidden border border-slate-300 ${className}`} style={{ backgroundColor: FUNDO }}>
      <div
        ref={caixaRef} data-editor-molecula
        role="application" tabIndex={0}
        aria-label="Área 3D da molécula. Setas giram, mais e menos aproximam, Delete apaga o átomo escolhido. Para montar sem o mouse, use a seção Átomos e ligações, abaixo."
        className="absolute inset-0 touch-none select-none cursor-crosshair focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#c0189a]"
        onPointerDown={aoApertar} onPointerMove={aoMover} onPointerUp={aoSoltar} onPointerCancel={(e) => aoSoltar(e, true)}
        onKeyDown={aoTeclar}
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <Canvas shadows frameloop="demand" camera={{ fov: CAMPO }} onCreated={(estado) => { cenaRef.current = estado; mostrarTudo(); }}>
            <Ambiente {...mesa} escala={config.escala} />
            {linhas.flatMap((v, i) => [
              <Vareta key={`a${i}`} de={v.p} ate={v.m} raio={v.raio} cor={elemento(v.za).cor} />,
              <Vareta key={`b${i}`} de={v.m} ate={v.q} raio={v.raio} cor={elemento(v.zb).cor} />
            ])}
            {visivel.atomos.map(a => {
              const ordem = selecao.indexOf(a.id);
              return (
                <Atomo key={a.id} atomo={a} raio={raioDoAtomo(a.z, config)} escolhido={ordem >= 0}
                  simbolo={modo === 'ajustar' && ordem >= 0 ? String(ordem + 1) : mostrarSimbolos} />
              );
            })}
            {origem && (
              <>
                <Vareta de={origem.p} ate={previa.p} raio={raioDaVareta(config)} cor={COR_ESCOLHIDO} opacidade={0.6} />
                {previa.para === null && <Atomo atomo={{ z: zAtual, q: 0, p: previa.p }} raio={raioDoAtomo(zAtual, config)} opacidade={0.6} />}
              </>
            )}
          </Canvas>
        </div>
      </div>
      <div className="absolute top-3 right-3 flex flex-col gap-2">
        <button type="button" onClick={() => aproximar(1 / 1.25)} aria-label="Aproximar" title="Aproximar" className={botao}><Plus className="w-5 h-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => aproximar(1.25)} aria-label="Afastar" title="Afastar" className={botao}><Minus className="w-5 h-5" aria-hidden="true" /></button>
        <button type="button" onClick={mostrarTudo} aria-label="Mostrar a molécula inteira" title="Mostrar a molécula inteira" className={botao}><Maximize className="w-5 h-5" aria-hidden="true" /></button>
      </div>
      {!mol.atomos.length && (
        <p className="absolute inset-x-16 top-1/2 -translate-y-1/2 text-center text-base font-semibold text-[#334155] pointer-events-none">
          Toque aqui para colocar o primeiro átomo ou abra um modelo pronto.
        </p>
      )}
    </div>
  );
};

export default EditorMolecula3D;
