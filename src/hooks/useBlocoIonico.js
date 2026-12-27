import { useState } from 'react';
import { useModelo3D } from './useModelo3D';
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
    incluirBraille: true,
    posicaoBraille: 'centralizado', // ou 'abaixo' (embaixo da fórmula)
    // Texto gravado (relevo negativo) no verso: ligado por padrão, -0,65 mm.
    textoVersoAtivo: true,
    profundidadeVerso: -PADROES_BLOCO_IONICO.profundidadeVerso,
    corModelo: getIonColorBasedOnTheme(corPrincipal, 'cation'),
    corCustomizada: false
  });

  const [dimensoesIonico, setDimensoesIonico] = useState(null);
  const [mostrarDimensoesIonico, setMostrarDimensoesIonico] = useState(true);
  const [showOpcoesBrailleIon, setShowOpcoesBrailleIon] = useState(false);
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

  // A cor só muda a pré-visualização: não deixa o arquivo "desatualizado".
  const { corModelo: _cor, corCustomizada: _corPropria, ...pecaIon } = ionConfig;
  const modelo3D = useModelo3D(JSON.stringify(pecaIon));
  const [statusMensagemIon, setStatusMensagemIon] = useState('');
  const [pecaColoridaIon, setPecaColoridaIon] = useState(false); // só a visualização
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
    e?.preventDefault();
    setDimensoesIonico(null); setErroMensagemIon(''); setAvisoTextoIon('');
    setStatusMensagemIon('Gerando o bloco iônico, aguarde…');
    try {
      const celasBraille = ionConfig.incluirBraille ? parseBraille(normalizarFormulaIonica(ionConfig.formula)) : [];
      const r = await modelo3D.gerar('ionico', { ionConfig: pecaIon, celasBraille });
      if (!r) return;
      const { texto, verso } = r.info;
      const f = (n) => n.toFixed(1).replace('.', ',');
      if (texto && texto.reduzido) {
        setAvisoTextoIon(`A fórmula não cabia no bloco com ${f(texto.tamanhoPedido)} mm e foi reduzida para ${f(texto.tamanhoFinal)} mm. Para manter o tamanho, aumente a largura ou a altura da base.`);
      }
      if (verso && verso.reduzido) {
        setAvisoTextoIon(prev => `${prev ? prev + ' ' : ''}No verso, a fórmula foi reduzida para ${f(verso.tamanhoFinal)} mm para caber no bloco.`);
      }
      if (ionConfig.incluirBraille && ionConfig.posicaoBraille === 'centralizado' && !(verso && verso.ativo)) {
        setAvisoTextoIon(prev => `${prev ? prev + ' ' : ''}Sem o texto no verso, o Monocor STL sai só com o Braille. Ligue o texto no verso ou escolha o Braille abaixo do texto.`);
      }
      setStatusMensagemIon('Bloco iônico gerado. Os botões Baixar Monocor STL e Baixar Colorido 3MF estão disponíveis.');
    } catch (error) {
      if (error?.name === 'GeracaoCancelada') { setStatusMensagemIon('Geração cancelada.'); return; }
      console.error('Erro no bloco iônico:', error);
      setErroMensagemIon(error && error.name === 'ErroMedidasIonico'
        ? error.message
        : 'Ocorreu um erro ao modelar o bloco iônico. Revise a fórmula e as medidas.');
      setStatusMensagemIon('');
    }
  };

  const cancelarGeracaoIon = () => { modelo3D.cancelar(); setStatusMensagemIon('Geração cancelada.'); };

  return {
    ionConfig, setIonConfig, selecionarTipoValencia,
    ionStlUrl: modelo3D.stlUrl, isGeneratingIon: modelo3D.gerando, handleGenerateIon,
    medidasModeloIon: modelo3D.medidas, modeloIonDesatualizado: modelo3D.desatualizado,
    baixarModeloIon: modelo3D.baixar, baixarModeloColoridoIon: modelo3D.baixarColorido, partesModeloIon: modelo3D.partes,
    pecaColoridaIon, setPecaColoridaIon, cancelarGeracaoIon,
    dimensoesIonico, setDimensoesIonico,
    mostrarDimensoesIonico, setMostrarDimensoesIonico,
    showDimensoesFisicasIonico, setShowDimensoesFisicasIonico,
    showOpcoesBrailleIon, setShowOpcoesBrailleIon,
    statusMensagemIon, erroMensagemIon, avisoTextoIon
  };
};
