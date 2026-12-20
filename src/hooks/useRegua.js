import { useRef, useState } from 'react';
import { PADROES_REGUA, calcularMedidasRegua } from '../reguaLayout';
import { formaPorId } from '../reguaFormas';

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

/** Disposição inicial (inspirada na régua base das fotos), para a régua padrão. */
function elementosIniciais(traco) {
  return [
    criarElementoForma('cadeia', 18, 15.5, traco),
    criarElementoForma('cadeira', 45, 15.5, traco),
    criarElementoForma('ramificada', 70, 16, traco),
    criarElementoForma('hexagono', 12, 34.5, traco),
    criarElementoForma('pentagono', 30, 35, traco),
    criarElementoForma('circulo', 44, 35, traco),
    criarElementoForma('aromatico', 59, 34.5, traco),
    criarElementoForma('erlenmeyer', 75, 35, traco)
  ].filter(Boolean);
}

/**
 * Estado e ações da aba "Réguas Químicas": medidas, elementos do quadro 2D,
 * imagens enviadas e geração do STL. Fica no App para não perder o desenho
 * ao trocar de aba.
 */
export const useRegua = (corPrincipal) => {
  const [config, setConfig] = useState(() => ({ ...PADROES_REGUA, corModelo: corPrincipal, corCustomizada: false }));
  const [elementos, setElementos] = useState(() => elementosIniciais(PADROES_REGUA.tracoCaneta));
  const [selecionadoId, setSelecionadoId] = useState(null);
  const [imagens, setImagens] = useState([]); // { id, nome, src, proporcao }

  const [stlUrl, setStlUrl] = useState(null);
  const [gerando, setGerando] = useState(false);
  const [dimensoes, setDimensoes] = useState(null);
  const [mostrarDimensoes, setMostrarDimensoes] = useState(true);
  const [statusMensagem, setStatusMensagem] = useState('');
  const [erroMensagem, setErroMensagem] = useState('');
  const urlAnterior = useRef(null);

  const [corTemaAnterior, setCorTemaAnterior] = useState(corPrincipal);
  if (corTemaAnterior !== corPrincipal) {
    setCorTemaAnterior(corPrincipal);
    if (!config.corCustomizada) setConfig(prev => ({ ...prev, corModelo: corPrincipal }));
  }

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
  const restaurarExemplo = () => { setElementos(elementosIniciais(config.tracoCaneta)); setSelecionadoId(null); };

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
    setGerando(true); setStlUrl(null); setDimensoes(null); setErroMensagem('');
    setStatusMensagem('Gerando a régua, aguarde…');
    await new Promise(resolve => setTimeout(resolve, 50));
    try {
      const [{ geradorReguaJSCAD }, { gerarUrlSTL }, { contornosDoElemento }] = await Promise.all([
        import('../regua3d'), import('../braille3d'), import('../utils/silhueta')
      ]);
      const recortes = [];
      for (const el of elementos) recortes.push({ contornos: await contornosDoElemento(el, config.tracoCaneta) });
      const { geometria } = geradorReguaJSCAD(config, recortes);
      const url = gerarUrlSTL(geometria);
      if (urlAnterior.current) URL.revokeObjectURL(urlAnterior.current);
      urlAnterior.current = url;
      setStlUrl(url);
      setStatusMensagem('Régua gerada. O botão Baixar STL está disponível.');
    } catch (error) {
      console.error('Erro na régua:', error);
      setErroMensagem(error && (error.name === 'ErroMedidasRegua' || error.name === 'ErroSilhueta')
        ? error.message
        : 'Ocorreu um erro ao modelar a régua. Revise as medidas e as imagens do quadro.');
      setStatusMensagem('');
    } finally {
      setGerando(false);
    }
  };

  const medidas = calcularMedidasRegua(config);

  return {
    config, atualizar, setTraco, medidas,
    elementos, selecionadoId, setSelecionadoId,
    adicionarElemento, atualizarElemento, removerElemento, duplicarElemento, limparQuadro, restaurarExemplo,
    imagens, adicionarImagem, removerImagem,
    stlUrl, gerando, gerar,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes,
    statusMensagem, erroMensagem
  };
};
