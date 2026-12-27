import { useState } from 'react';
import { useModelo3D } from './useModelo3D';
import { useCorDaPeca } from './useCorDaPeca';
import { PADROES_REGUA, calcularMedidasRegua } from '../reguaLayout';
import { formaPorId, FORMAS_REGUA } from '../reguaFormas';

let proximoId = 1;
const novoId = () => `el${proximoId++}`;
const arred = (n) => Math.round(n * 100) / 100;

/** Elemento de forma pré-carregada, centralizado em (x, y) mm. */
export function criarElementoForma(formaId, x, y, traco) {
  const forma = formaPorId(formaId);
  if (!forma) return null;
  const [w, h] = forma.tamanho(traco);
  return { id: novoId(), tipo: 'forma', forma: formaId, nome: forma.nome, x: arred(x), y: arred(y), w, h, rot: 0, proporcional: true };
}

/** Elemento de imagem enviada pelo usuário (silhueta já processada). */
export function criarElementoImagem(imagem, x, y, larguraMM = 15) {
  const w = larguraMM; const h = arred(larguraMM / imagem.proporcao);
  return { id: novoId(), tipo: 'imagem', imagemId: imagem.id, src: imagem.src, nome: imagem.nome, x: arred(x), y: arred(y), w, h, rot: 0, proporcional: true };
}

/** Disposição do modelo base do autor (régua de 9 x 6 cm), recorte por recorte. */
function elementosIniciais(traco) {
  return FORMAS_REGUA.filter(fm => fm.posicaoBase)
    .map(fm => criarElementoForma(fm.id, fm.posicaoBase[0], fm.posicaoBase[1], traco))
    .filter(Boolean);
}

/**
 * Estado e ações da aba "Réguas Químicas": medidas, elementos do quadro 2D,
 * imagens enviadas e geração do STL. Fica no App para não perder o desenho
 * ao trocar de aba.
 */
export const useRegua = (corPrincipal, modoRGB) => {
  const [config, setConfig] = useState(() => ({ ...PADROES_REGUA }));
  const [elementos, setElementos] = useState(() => elementosIniciais(PADROES_REGUA.tracoCaneta));
  const [selecionadoId, setSelecionadoId] = useState(null);
  const [imagens, setImagens] = useState([]); // { id, nome, src, proporcao }

  const [dimensoes, setDimensoes] = useState(null);
  const [mostrarDimensoes, setMostrarDimensoes] = useState(true);
  const [pecaColorida, setPecaColorida] = useState(true); // só a visualização: começa colorida
  const [statusMensagem, setStatusMensagem] = useState('');
  const [erroMensagem, setErroMensagem] = useState('');
  // A cor fica fora do config: ela só muda a pré-visualização. As imagens entram pelo id (o conteúdo
  // de cada imagem enviada não muda), sem copiar o arquivo inteiro na chave.
  const [corModelo, setCorModelo] = useCorDaPeca(corPrincipal, modoRGB);
  const modelo3D = useModelo3D(JSON.stringify([config, elementos.map(({ src: _src, ...el }) => el)]));
  const [preparando, setPreparando] = useState(false);

  const atualizar = (campos) => setConfig(prev => ({ ...prev, ...campos }));

  /**
   * Muda a espessura dos traços: as formas de traço (cadeias, ligações)
   * mudam de tamanho junto, para manter o desenho proporcional.
   */
  const setTraco = (novo) => {
    const antigo = config.tracoCaneta;
    setConfig(prev => ({ ...prev, tracoCaneta: novo }));
    setElementos(prev => prev.map(el => {
      const forma = el.tipo === 'forma' ? formaPorId(el.forma) : null;
      if (!forma || forma.tipo !== 'traco') return el;
      return { ...el, w: arred(Math.max(el.w + (novo - antigo), novo * 2)), h: arred(Math.max(el.h + (novo - antigo), novo * 2)) };
    }));
  };

  const adicionarElemento = (el) => {
    if (!el) return;
    setElementos(prev => [...prev, el]);
    setSelecionadoId(el.id);
  };

  const atualizarElemento = (id, campos) => setElementos(prev => prev.map(el => (el.id === id ? { ...el, ...campos } : el)));

  const removerElemento = (id) => {
    setElementos(prev => prev.filter(el => el.id !== id));
    setSelecionadoId(s => (s === id ? null : s));
  };

  const duplicarElemento = (id) => {
    const el = elementos.find(e => e.id === id);
    if (!el) return;
    adicionarElemento({ ...el, id: novoId(), x: arred(el.x + 3), y: arred(el.y + 3) });
  };

  const limparQuadro = () => { setElementos([]); setSelecionadoId(null); };
  /** Volta às medidas e aos recortes do modelo base (9 x 6 cm). */
  const restaurarExemplo = () => {
    setConfig(prev => ({ ...prev, comprimentoCm: PADROES_REGUA.comprimentoCm, larguraCm: PADROES_REGUA.larguraCm }));
    setElementos(elementosIniciais(config.tracoCaneta));
    setSelecionadoId(null);
  };

  const adicionarImagem = (imagem) => {
    const nova = { ...imagem, id: `img${proximoId++}` };
    setImagens(prev => [...prev, nova]);
    return nova;
  };

  const removerImagem = (id) => {
    setImagens(prev => prev.filter(i => i.id !== id));
    setElementos(prev => prev.filter(el => el.imagemId !== id));
  };

  const gerar = async (ev) => {
    ev?.preventDefault();
    setDimensoes(null); setErroMensagem('');
    setStatusMensagem('Gerando a régua, aguarde…');
    try {
      // As silhuetas das imagens precisam do canvas da página: são lidas
      // aqui e só os contornos (números) vão para o gerador 3D no Worker.
      setPreparando(true);
      const { contornosDoElemento } = await import('../utils/silhueta');
      const recortes = [];
      for (const el of elementos) recortes.push({ contornos: await contornosDoElemento(el, config.tracoCaneta) });
      setPreparando(false);
      const r = await modelo3D.gerar('regua', { config, recortes });
      if (!r) return;
      setStatusMensagem('Régua gerada. Os botões Baixar Monocor STL e Baixar Colorido 3MF estão disponíveis.');
    } catch (error) {
      setPreparando(false);
      if (error?.name === 'GeracaoCancelada') { setStatusMensagem('Geração cancelada.'); return; }
      console.error('Erro na régua:', error);
      setErroMensagem(error && (error.name === 'ErroMedidasRegua' || error.name === 'ErroSilhueta')
        ? error.message
        : 'Ocorreu um erro ao modelar a régua. Revise as medidas e as imagens do quadro.');
      setStatusMensagem('');
    }
  };

  const cancelar = () => { modelo3D.cancelar(); setStatusMensagem('Geração cancelada.'); };

  const medidas = calcularMedidasRegua(config);

  return {
    config, corModelo, setCorModelo, atualizar, setTraco, medidas,
    elementos, selecionadoId, setSelecionadoId,
    adicionarElemento, atualizarElemento, removerElemento, duplicarElemento, limparQuadro, restaurarExemplo,
    imagens, adicionarImagem, removerImagem,
    stlUrl: modelo3D.stlUrl, gerando: modelo3D.gerando || preparando, gerar, cancelar,
    medidasModelo: modelo3D.medidas, desatualizado: modelo3D.desatualizado, baixar: modelo3D.baixar,
    baixarColorido: modelo3D.baixarColorido, partes: modelo3D.partes, pecaColorida, setPecaColorida,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes,
    statusMensagem, erroMensagem
  };
};
