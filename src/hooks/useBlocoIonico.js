import { useRef, useState } from 'react';
import { parseBraille } from '../utils/brailleParser';
import { getIonColorBasedOnTheme } from '../data/theme';
import { PADROES_BLOCO_IONICO, normalizarFormulaIonica } from '../blocoIonicoLayout';

/**
 * Encapsula todo o estado e as ações da aba "Blocos Iônicos": configuração
 * de tipo/valência/dimensões do bloco e geração da malha 3D com encaixes.
 */
export const useBlocoIonico = (corPrincipal) => {
  const [ionConfig, setIonConfig] = useState({
    tipo: 'cation',
    valencia: 1,
    ...PADROES_BLOCO_IONICO,
    formula: 'H⁺',
    espessuraTexto: 1.0,
    fonte: 'sans',
    incluirBraille: false,
    // Texto gravado (relevo negativo) no verso: ligado por padrão, -0,65 mm.
    textoVersoAtivo: true,
    profundidadeVerso: -PADROES_BLOCO_IONICO.profundidadeVerso,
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
  const [avisoTextoIon, setAvisoTextoIon] = useState('');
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
    setIsGeneratingIon(true); setIonStlUrl(null); setDimensoesIonico(null); setErroMensagemIon(''); setAvisoTextoIon('');
    setStatusMensagemIon('Gerando o bloco iônico, aguarde…');
    await new Promise(resolve => setTimeout(resolve, 50));

    try {
      // O gerador 3D só é baixado quando o visitante pede o primeiro modelo
      const { geradorBlocoIonicoJSCAD, gerarUrlSTL } = await import('../braille3d');
      const brailleGerado = ionConfig.incluirBraille ? parseBraille(normalizarFormulaIonica(ionConfig.formula)) : [];
      const { geometria, texto, verso } = geradorBlocoIonicoJSCAD({ ...ionConfig, cellsBraille: brailleGerado });
      const url = gerarUrlSTL(geometria);
      if (texto.reduzido) {
        setAvisoTextoIon(`A fórmula não cabia no bloco com ${texto.tamanhoPedido.toFixed(1).replace('.', ',')} mm e foi reduzida para ${texto.tamanhoFinal.toFixed(1).replace('.', ',')} mm. Para manter o tamanho, aumente a largura ou a altura da base.`);
      }
      if (verso && verso.reduzido) {
        setAvisoTextoIon(prev => `${prev ? prev + ' ' : ''}No verso, a fórmula foi reduzida para ${verso.tamanhoFinal.toFixed(1).replace('.', ',')} mm para caber no bloco.`);
      }
      if (ionStlUrlAnterior.current) URL.revokeObjectURL(ionStlUrlAnterior.current);
      ionStlUrlAnterior.current = url;
      setIonStlUrl(url);
      setStatusMensagemIon('Bloco iônico gerado. O botão Baixar Arquivo STL está disponível.');
    } catch (error) {
      console.error('Erro no bloco iônico:', error);
      setErroMensagemIon(error && error.name === 'ErroMedidasIonico'
        ? error.message
        : 'Ocorreu um erro ao modelar o bloco iônico. Revise a fórmula e as medidas.');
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
    statusMensagemIon, erroMensagemIon, avisoTextoIon
  };
};
