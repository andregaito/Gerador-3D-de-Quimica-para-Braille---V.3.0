import { useRef, useState } from 'react';
import { elementoPorNumero } from '../data/elementosQuimicos';
import { PADROES_GIROSCOPIO, formatarMassa, normalizarCamadas } from '../giroscopioLayout';

/** Dados de um elemento da tabela no formato da tela (símbolo, Z, massa, camadas). */
export const dadosDoElemento = (numero, casasMassa = 'todas', separador = '.') => {
  const e = elementoPorNumero(numero);
  if (!e) return null;
  return {
    elemento: e.numero,
    simbolo: e.simbolo,
    numeroAtomico: String(e.numero),
    massa: formatarMassa(e.massa, casasMassa, separador),
    numCamadas: e.camadas.length,
    camadas: normalizarCamadas(e.camadas)
  };
};

/**
 * Estado e ações da aba "Giroscópios Atômicos": elemento escolhido (ou
 * personalizado), elétrons por camada, textos do núcleo, medidas e geração
 * da malha 3D. Fica no App para não perder o que foi feito ao trocar de aba.
 */
export const useGiroscopio = (corPrincipal) => {
  const [config, setConfig] = useState(() => ({
    ...PADROES_GIROSCOPIO,
    ...dadosDoElemento(1),
    casasMassa: 'todas',
    separadorMassa: '.',
    posicaoNumero: 'sobrescrito',
    fonte: 'sans',
    corModelo: corPrincipal,
    corCustomizada: false
  }));

  const [stlUrl, setStlUrl] = useState(null);
  const [gerando, setGerando] = useState(false);
  const [dimensoes, setDimensoes] = useState(null);
  const [mostrarDimensoes, setMostrarDimensoes] = useState(true);
  const [mostrarMedidas, setMostrarMedidas] = useState(false);
  const [statusMensagem, setStatusMensagem] = useState('');
  const [avisoTexto, setAvisoTexto] = useState('');
  const [erroMensagem, setErroMensagem] = useState('');
  const urlAnterior = useRef(null);

  // A cor do modelo acompanha o tema, a menos que o usuário tenha escolhido outra.
  const [corTemaAnterior, setCorTemaAnterior] = useState(corPrincipal);
  if (corTemaAnterior !== corPrincipal) {
    setCorTemaAnterior(corPrincipal);
    if (!config.corCustomizada) setConfig(prev => ({ ...prev, corModelo: corPrincipal }));
  }

  /** Preenche tudo com os dados do elemento (1 a 118). */
  const selecionarElemento = (numero) => {
    setConfig(prev => ({ ...prev, ...dadosDoElemento(numero, prev.casasMassa, prev.separadorMassa) }));
  };

  /** Muda campos sem perder o elemento de referência (a tela mostra "modificado"). */
  const atualizar = (campos) => setConfig(prev => ({ ...prev, ...campos }));

  const setEletrons = (indice, valor) => setConfig(prev => {
    const camadas = [...prev.camadas];
    camadas[indice] = valor;
    return { ...prev, camadas: normalizarCamadas(camadas) };
  });

  /** Troca as casas decimais ou o separador e, se houver elemento, reescreve a massa. */
  const setFormatoMassa = (campos) => setConfig(prev => {
    const novo = { ...prev, ...campos };
    const e = elementoPorNumero(prev.elemento);
    if (e) novo.massa = formatarMassa(e.massa, novo.casasMassa, novo.separadorMassa);
    return novo;
  });

  const gerar = async (ev) => {
    ev?.preventDefault();
    setGerando(true); setStlUrl(null); setDimensoes(null); setErroMensagem(''); setAvisoTexto('');
    setStatusMensagem('Gerando o giroscópio, aguarde…');
    await new Promise(resolve => setTimeout(resolve, 50));
    try {
      // O gerador 3D só é baixado quando o visitante pede o primeiro modelo.
      const [{ geradorGiroscopioJSCAD }, { gerarUrlSTL }] = await Promise.all([
        import('../giroscopio3d'), import('../braille3d')
      ]);
      const { geometria, texto } = geradorGiroscopioJSCAD(config);
      const url = gerarUrlSTL(geometria);
      if (texto.reduzido) {
        const f = (n) => n.toFixed(1).replace('.', ',');
        setAvisoTexto(`O texto não cabia no núcleo e foi reduzido (símbolo com ${f(texto.tamanhoSimbolo)} mm e massa com ${f(texto.tamanhoMassa)} mm). Para manter o tamanho, aumente o raio do núcleo.`);
      }
      if (urlAnterior.current) URL.revokeObjectURL(urlAnterior.current);
      urlAnterior.current = url;
      setStlUrl(url);
      setStatusMensagem('Giroscópio gerado. O botão Baixar STL está disponível.');
    } catch (error) {
      console.error('Erro no giroscópio:', error);
      setErroMensagem(error && error.name === 'ErroMedidasGiroscopio'
        ? error.message
        : 'Ocorreu um erro ao modelar o giroscópio. Revise os textos e as medidas.');
      setStatusMensagem('');
    } finally {
      setGerando(false);
    }
  };

  return {
    config, atualizar, selecionarElemento, setEletrons, setFormatoMassa,
    stlUrl, gerando, gerar,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes,
    mostrarMedidas, setMostrarMedidas,
    statusMensagem, avisoTexto, erroMensagem
  };
};
