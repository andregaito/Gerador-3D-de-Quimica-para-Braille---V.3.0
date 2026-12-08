import { useRef, useState } from 'react';
import { parseBraille } from '../utils/brailleParser';
import { getIonColorBasedOnTheme } from '../data/theme';

/**
 * Encapsula todo o estado e as ações da aba "Blocos Iônicos": configuração
 * de tipo/valência/dimensões do bloco e geração da malha 3D com encaixes.
 */
export const useBlocoIonico = (corPrincipal) => {
  const [ionConfig, setIonConfig] = useState({
    tipo: 'cation',
    valencia: 1,
    largura: 55.9,
    altura: 25.0,
    espessura: 5.0,
    larguraEncaixe: 9.1,
    alturaEncaixe: 11.0,
    formula: 'H⁺',
    espessuraTexto: 1.0,
    fonte: 'sans',
    incluirBraille: false,
    corModelo: getIonColorBasedOnTheme(corPrincipal, 'cation'),
    corCustomizada: false
  });

  const [ionStlUrl, setIonStlUrl] = useState(null);
  const [isGeneratingIon, setIsGeneratingIon] = useState(false);
  const [dimensoesIonico, setDimensoesIonico] = useState(null);
  const [mostrarDimensoesIonico, setMostrarDimensoesIonico] = useState(true);
  const [showDimensoesFisicasIonico, setShowDimensoesFisicasIonico] = useState(true);

  // Quando o tema muda, a cor do bloco acompanha (a menos que o usuário tenha
  // escolhido uma cor própria). Ajuste feito durante a renderização, como
  // recomenda o React, em vez de um useEffect que renderiza duas vezes.
  const [corTemaAnterior, setCorTemaAnterior] = useState(corPrincipal);
  if (corTemaAnterior !== corPrincipal) {
    setCorTemaAnterior(corPrincipal);
    if (!ionConfig.corCustomizada) {
      setIonConfig(prev => ({ ...prev, corModelo: getIonColorBasedOnTheme(corPrincipal, prev.tipo) }));
    }
  }

  const ionStlUrlAnterior = useRef(null);
  const [statusMensagemIon, setStatusMensagemIon] = useState('');
  const [erroMensagemIon, setErroMensagemIon] = useState('');

  const selecionarTipoValencia = (tipo, valencia) => {
    setIonConfig(prev => ({
      ...prev,
      tipo,
      valencia,
      corModelo: prev.corCustomizada ? prev.corModelo : getIonColorBasedOnTheme(corPrincipal, tipo)
    }));
  };

  const handleGenerateIon = async (e) => {
    e.preventDefault();
    setIsGeneratingIon(true); setIonStlUrl(null); setDimensoesIonico(null); setErroMensagemIon('');
    setStatusMensagemIon('Gerando o bloco iônico, aguarde…');
    await new Promise(resolve => setTimeout(resolve, 50));

    try {
      // O gerador 3D só é baixado quando o visitante pede o primeiro modelo
      const { geradorBlocoIonicoJSCAD, gerarUrlSTL } = await import('../braille3d');
      const brailleGerado = ionConfig.incluirBraille ? parseBraille(ionConfig.formula) : [];
      const modeloIon = geradorBlocoIonicoJSCAD({ ...ionConfig, cellsBraille: brailleGerado });
      const url = gerarUrlSTL(modeloIon);
      if (ionStlUrlAnterior.current) URL.revokeObjectURL(ionStlUrlAnterior.current);
      ionStlUrlAnterior.current = url;
      setIonStlUrl(url);
      setStatusMensagemIon('Bloco iônico gerado. O botão Baixar Arquivo STL está disponível.');
    } catch (error) {
      console.error('Erro no bloco iônico:', error);
      setErroMensagemIon('Ocorreu um erro ao modelar o bloco iônico. Revise a fórmula e as medidas.');
      setStatusMensagemIon('');
    }
    finally { setIsGeneratingIon(false); }
  };

  return {
    ionConfig, setIonConfig, selecionarTipoValencia,
    ionStlUrl, isGeneratingIon, handleGenerateIon,
    dimensoesIonico, setDimensoesIonico,
    mostrarDimensoesIonico, setMostrarDimensoesIonico,
    showDimensoesFisicasIonico, setShowDimensoesFisicasIonico,
    statusMensagemIon, erroMensagemIon
  };
};
