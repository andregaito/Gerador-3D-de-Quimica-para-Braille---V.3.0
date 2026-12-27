import { useEffect, useRef, useState } from 'react';
import { carregarBibliotecasAR } from '../utils/carregarAR';
import { usarLarguraDoAparelho } from '../utils/janelaCelular';
import './ARScanner.css';

// ============================================================================
// CARTAS COM REALIDADE AUMENTADA
// Cada carta tem o seu próprio marcador (.mind, gerado no compilador do MindAR
// a partir da arte da carta) e, opcionalmente, um modelo 3D (.glb).
// Para adicionar uma carta: coloque o .mind em public/marcadores/ e o .glb em
// public/Modelos-3D-Cartas/, e registre aqui.
// modelo: null => a carta é reconhecida, mas o modelo 3D ainda está em produção.
// ============================================================================
const CARTAS_AR = {
  'blindagem-de-chumbo': { nome: 'Blindagem de Chumbo', marcador: '/marcadores/blindagem-de-chumbo.mind', modelo: '/Modelos-3D-Cartas/blindagem-de-chumbo.glb' },
  'ligacao-covalente': { nome: 'Ligação Covalente', marcador: '/marcadores/ligacao-covalente.mind', modelo: null },
  'hibridizacao': { nome: 'Hibridização', marcador: '/marcadores/hibridizacao.mind', modelo: null },
  'mudanca-ph': { nome: 'Mudança de pH', marcador: '/marcadores/mudanca-ph.mind', modelo: null }
};

const ARScanner = ({ cartaId, aoFechar }) => {
  const carta = CARTAS_AR[cartaId];
  const [estado, setEstado] = useState('carregando'); // carregando | pronto | erro
  const [cartaEncontrada, setCartaEncontrada] = useState(false);
  const containerRef = useRef(null);
  const cenaRef = useRef(null);
  const botaoFecharRef = useRef(null);
  const aoFecharRef = useRef(aoFechar);
  useEffect(() => { aoFecharRef.current = aoFechar; }, [aoFechar]);

  // 1) Baixa A-Frame + MindAR só agora (não pesa nas outras páginas)
  useEffect(() => {
    let ativo = true;
    const restaurarLargura = usarLarguraDoAparelho();
    document.body.classList.add('ar-active');
    botaoFecharRef.current?.focus();

    carregarBibliotecasAR()
      .then(() => { if (ativo) setEstado('pronto'); })
      .catch((erro) => { console.error(erro); if (ativo) setEstado('erro'); });

    const fecharComEsc = (e) => { if (e.key === 'Escape') aoFecharRef.current(); };
    document.addEventListener('keydown', fecharComEsc);

    return () => {
      ativo = false;
      restaurarLargura();
      document.body.classList.remove('ar-active');
      document.removeEventListener('keydown', fecharComEsc);
    };
  }, []);

  // 2) Com a cena montada, escuta o reconhecimento da carta e libera a câmera ao sair
  useEffect(() => {
    if (estado !== 'pronto') return undefined;
    const cenaEl = cenaRef.current;
    const container = containerRef.current;
    if (!cenaEl) return undefined;

    const alvo = cenaEl.querySelector('[mindar-image-target]');
    const aoEncontrar = () => setCartaEncontrada(true);
    const aoPerder = () => setCartaEncontrada(false);
    alvo?.addEventListener('targetFound', aoEncontrar);
    alvo?.addEventListener('targetLost', aoPerder);

    return () => {
      alvo?.removeEventListener('targetFound', aoEncontrar);
      alvo?.removeEventListener('targetLost', aoPerder);

      const sistema = cenaEl.systems && cenaEl.systems['mindar-image-system'];
      if (sistema) { try { sistema.stop(); } catch { /* já parado */ } }

      // Desliga a câmera: só os vídeos criados pelo MindAR dentro deste scanner
      const videos = container ? container.querySelectorAll('video') : [];
      videos.forEach((video) => {
        if (video.srcObject) video.srcObject.getTracks().forEach((track) => track.stop());
        video.remove();
      });
    };
  }, [estado]);

  if (!carta) {
    return (
      <div className="ar-scanner-container flex items-center justify-center p-6" role="dialog" aria-modal="true" aria-label="Realidade Aumentada">
        <p className="text-white text-center">Esta carta ainda não tem Realidade Aumentada.</p>
        <button ref={botaoFecharRef} type="button" onClick={aoFechar} className="ar-close-button">✕ Fechar</button>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="ar-scanner-container" role="dialog" aria-modal="true" aria-label={`Câmera de Realidade Aumentada: carta ${carta.nome}`}>
      <button ref={botaoFecharRef} type="button" onClick={aoFechar} className="ar-close-button">
        ✕ Fechar Câmera AR
      </button>

      <p role="status" aria-live="polite" className="ar-status">
        {estado === 'carregando' && 'Carregando a Realidade Aumentada…'}
        {estado === 'erro' && 'Não foi possível carregar a Realidade Aumentada. Verifique a conexão e tente de novo.'}
        {estado === 'pronto' && !cartaEncontrada && `Aponte a câmera para a carta ${carta.nome}.`}
        {estado === 'pronto' && cartaEncontrada && (carta.modelo
          ? `Carta ${carta.nome} reconhecida.`
          : `Carta ${carta.nome} reconhecida! O modelo 3D desta carta ainda está em produção.`)}
      </p>

      {estado === 'pronto' && (
        <a-scene
          ref={cenaRef}
          mindar-image={`imageTargetSrc: ${carta.marcador}; autoStart: true; uiLoading: yes; uiError: yes; uiScanning: no;`}
          color-space="sRGB"
          renderer="colorManagement: true, physicallyCorrectLights"
          vr-mode-ui="enabled: false"
          device-orientation-permission-ui="enabled: false"
        >
          <a-camera position="0 0 0" look-controls="enabled: false"></a-camera>

          <a-entity mindar-image-target="targetIndex: 0">
            {carta.modelo && cartaEncontrada && (
              <a-gltf-model
                src={carta.modelo}
                position="0 0 0"
                scale="0.6 0.6 0.6"
                rotation="0 0 0"
                animation="property: rotation; to: 0 360 0; loop: true; dur: 6000"
              ></a-gltf-model>
            )}
          </a-entity>
        </a-scene>
      )}
    </div>
  );
};

export default ARScanner;
