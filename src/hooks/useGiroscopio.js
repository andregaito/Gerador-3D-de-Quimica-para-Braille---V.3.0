import { useState } from 'react';
import { useModelo3D } from './useModelo3D';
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

  const [dimensoes, setDimensoes] = useState(null);
  const [mostrarDimensoes, setMostrarDimensoes] = useState(true);
  const [mostrarMedidas, setMostrarMedidas] = useState(false);
  const [statusMensagem, setStatusMensagem] = useState('');
  const [avisoTexto, setAvisoTexto] = useState('');
  const [erroMensagem, setErroMensagem] = useState('');
  // A cor só muda a pré-visualização: não deixa o arquivo "desatualizado".
  const { corModelo: _cor, corCustomizada: _corPropria, ...peca } = config;
  const modelo3D = useModelo3D(JSON.stringify(peca));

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
    setDimensoes(null); setErroMensagem(''); setAvisoTexto('');
    setStatusMensagem('Gerando o giroscópio, aguarde…');
    try {
      const r = await modelo3D.gerar('giroscopio', { config: peca });
      if (!r) return;
      const { texto } = r.info;
      if (texto && texto.reduzido) {
        const f = (n) => n.toFixed(1).replace('.', ',');
        setAvisoTexto(`O texto não cabia no núcleo e foi reduzido (símbolo com ${f(texto.tamanhoSimbolo)} mm e massa com ${f(texto.tamanhoMassa)} mm). Para manter o tamanho, aumente o raio do núcleo.`);
      }
      setStatusMensagem('Giroscópio gerado. O botão Baixar STL está disponível.');
    } catch (error) {
      if (error?.name === 'GeracaoCancelada') { setStatusMensagem('Geração cancelada.'); return; }
      console.error('Erro no giroscópio:', error);
      setErroMensagem(error && error.name === 'ErroMedidasGiroscopio'
        ? error.message
        : 'Ocorreu um erro ao modelar o giroscópio. Revise os textos e as medidas.');
      setStatusMensagem('');
    }
  };

  const cancelar = () => { modelo3D.cancelar(); setStatusMensagem('Geração cancelada.'); };

  return {
    config, atualizar, selecionarElemento, setEletrons, setFormatoMassa,
    stlUrl: modelo3D.stlUrl, gerando: modelo3D.gerando, gerar, cancelar,
    medidasModelo: modelo3D.medidas, desatualizado: modelo3D.desatualizado, baixar: modelo3D.baixar,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes,
    mostrarMedidas, setMostrarMedidas,
    statusMensagem, avisoTexto, erroMensagem
  };
};
