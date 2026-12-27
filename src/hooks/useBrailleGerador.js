import { useMemo, useState } from 'react';
import {
  traduzirParaBraille, cellsToBrailleUnicode, quebrarLinhas, descreverCelasParaVoz
} from '../utils/brailleParser';
import { translateBrailleToText } from '../utils/brailleTranslator';
import { checarSugestaoQuimica } from '../utils/chemSuggestions';
import { trocarTrecho } from '../utils/notasDeLeitura';
import { falar } from '../utils/voz';
import { MEDIDAS_BRAILLE_NORMA, estimarPlacaBraille } from '../brailleMedidas';
import { usePersistedState } from './usePersistedState';
import { useModelo3D } from './useModelo3D';

// Medidas da cela pela norma técnica (ABNT NBR 9050 / Normas Técnicas do IBC).
export const CONFIG_3D_PADRAO = {
  ...MEDIDAS_BRAILLE_NORMA,
  espessuraPlaca: 5.0, borda: 0.0, margem: 2.0
};

// Quebra automática: 25 celas por linha, como uma linha curta de reglete.
export const QUEBRA_PADRAO = { ativa: true, maxCelas: 25 };

// Neutralização clássica: mostra de cara índices, estados físicos, sinais e seta.
const TEXTO_INICIAL = 'NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l)';

/**
 * Encapsula todo o estado e as ações da aba "Gerador Braille": digitação/reconhecimento de fórmulas,
 * geração da malha 3D (num Web Worker), tradutor reverso Braille -> português e leitura por voz.
 *
 * O gerador 3D (JSCAD) só é baixado quando o visitante clica em "Visualizar STL",
 * para que as outras páginas do site abram mais rápido.
 */
export const useBrailleGerador = () => {
  const [input, setInputBruto] = useState(TEXTO_INICIAL);
  const [config3D, setConfig3D] = useState(CONFIG_3D_PADRAO);
  const [quebra, setQuebra] = useState(QUEBRA_PADRAO);
  const [lerAoGerar, setLerAoGerar] = usePersistedState('qam:lerCelasAoGerar', false);

  // Celas Braille 2D: abertas por padrão; a escolha vale para a próxima visita.
  const [mostrarCelas2D, setMostrarCelas2D] = usePersistedState('qam:mostrarCelas2D', true);

  const [dimensoesGerador, setDimensoesGerador] = useState(null);
  const [mostrarDimensoesGerador, setMostrarDimensoesGerador] = useState(true);

  const [copiado, setCopiado] = useState(false);
  const [brailleInput, setBrailleInput] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Mensagens para leitores de tela (aria-live) e erros visíveis
  const [statusMensagem, setStatusMensagem] = useState('');
  const [erroMensagem, setErroMensagem] = useState('');

  // Configuração do texto em relevo no verso da placa
  const [configTextoVerso, setConfigTextoVerso] = useState({
    ativo: true, // Ligado por padrão: a peça já sai com a fórmula legível para quem não lê Braille
    // Padrões práticos para impressão 3D (gravado 0,6 mm para dentro, letra de 6,3 mm).
    espessura: -0.6,
    tamanho: 6.3,
    fonte: 'arial' // Arial Black: traço grosso, sai bem na impressão
  });
  const [showTextoVerso, setShowTextoVerso] = useState(false);
  // Visualizador: peça de uma cor só ou colorida (não muda a malha).
  const [pecaColorida, setPecaColorida] = useState(true); // só a visualização: começa colorida

  // Tradução do que foi digitado (recalculada só quando o texto muda).
  const traducao = useMemo(() => traduzirParaBraille(input), [input]);
  const cells = useMemo(
    () => (quebra.ativa ? quebrarLinhas(traducao.celas, quebra.maxCelas) : traducao.celas),
    [traducao, quebra]
  );
  const sugestaoQuimica = useMemo(() => checarSugestaoQuimica(input), [input]);
  const estimativa = useMemo(() => estimarPlacaBraille(cells, config3D), [cells, config3D]);

  // Tudo o que muda a peça: se mudar depois de gerar, o download fica bloqueado.
  const chave = JSON.stringify([input, config3D, configTextoVerso, quebra]);
  const modelo3D = useModelo3D(chave);

  const setInput = (novoValor) => setInputBruto(novoValor);

  const handleAplicarSugestao = (novaFormula) => {
    setInputBruto(novaFormula);
    setStatusMensagem(`Sugestão aplicada: ${novaFormula}`);
  };

  // Troca um trecho digitado (C-14) pela escrita sugerida (¹⁴C), sem mexer no resto do texto.
  const handleTrocarTrecho = ({ de, para }) => {
    setInputBruto(atual => trocarTrecho(atual, de, para));
    setStatusMensagem(`${de} trocado por ${para}`);
  };

  const ouvirCelas = (celas = cells) => {
    const frases = descreverCelasParaVoz(celas);
    if (!frases.length) return;
    falar(frases.join('. '), { velocidade: 0.95 }).then(ok => {
      if (!ok) setStatusMensagem('Seu navegador não tem leitura em voz alta.');
    });
  };

  const handleGenerate = async (e) => {
    e?.preventDefault();
    if (!cells.length) return;
    setDimensoesGerador(null); setErroMensagem('');
    setStatusMensagem('Gerando o modelo 3D, aguarde…');
    try {
      // Vai mesmo desligado: a peça colorida leva o texto também na frente.
      const textoVerso = { ...configTextoVerso, texto: input, quebrarLinhas: quebra.ativa };
      const r = await modelo3D.gerar('braille', { celas: cells, config3D, textoVerso }, chave);
      if (!r) return;
      const n = cells.filter(c => !c.isNewline).length;
      setStatusMensagem(`Modelo 3D gerado com ${n} celas Braille. Os botões Baixar Monocor STL e Baixar Colorido 3MF estão disponíveis.`);
      if (lerAoGerar) ouvirCelas(cells);
    } catch (error) {
      if (error?.name === 'GeracaoCancelada') { setStatusMensagem('Geração cancelada.'); return; }
      console.error('Erro ao gerar modelo:', error);
      setErroMensagem('Ocorreu um erro ao gerar a malha 3D. Tente um texto menor ou outras configurações.');
      setStatusMensagem('');
    }
  };

  const cancelarGeracao = () => { modelo3D.cancelar(); setStatusMensagem('Geração cancelada.'); };

  // O texto para copiar é o que foi digitado: a quebra automática de linhas
  // existe só para a peça caber na impressora e não entra aqui.
  const brailleUnicodeText = useMemo(() => cellsToBrailleUnicode(traducao.celas), [traducao]);

  const copiarTexto = async (texto, mensagem) => {
    try {
      await navigator.clipboard.writeText(texto);
      setStatusMensagem(mensagem);
      return true;
    } catch {
      setStatusMensagem('Não foi possível copiar. Selecione o texto e copie manualmente.');
      return false;
    }
  };

  const handleCopy = async () => {
    if (await copiarTexto(brailleUnicodeText, 'Texto Braille copiado.')) {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    }
  };

  const handleCopyTraducao = () => copiarTexto(translatedText, 'Tradução copiada.');

  const handleBrailleTranslate = (text) => {
    setBrailleInput(text);
    setTranslatedText(translateBrailleToText(text));
  };

  const handleClearTranslator = () => { setBrailleInput(''); setTranslatedText(''); setStatusMensagem('Tradutor limpo.'); };

  const handleDictation = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setStatusMensagem('Seu navegador não suporta digitação por voz.'); setErroMensagem('Seu navegador não suporta digitação por voz nativamente.'); return; }
    if (isListening) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR'; recognition.interimResults = false;
    recognition.onstart = () => { setIsListening(true); setStatusMensagem('Ouvindo. Fale o texto.'); };
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInputBruto(prev => (prev ? `${prev} ${transcript}` : transcript));
      setStatusMensagem(`Texto ditado: ${transcript}`);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleSpeak = () => {
    if (!translatedText) return;
    falar(translatedText).then(ok => {
      if (!ok) setStatusMensagem('Seu navegador não tem leitura em voz alta.');
    });
  };

  const celasFisicas = cells.filter(c => !c.isNewline);

  return {
    input, setInput, cells, isGenerating: modelo3D.gerando, stlUrl: modelo3D.stlUrl,
    medidasModelo: modelo3D.medidas, modeloDesatualizado: modelo3D.desatualizado,
    baixarModelo: modelo3D.baixar, baixarModeloColorido: modelo3D.baixarColorido, partesModelo: modelo3D.partes, cancelarGeracao,
    pecaColorida, setPecaColorida, showTextoVerso, setShowTextoVerso,
    estimativa, quebra, setQuebra, lerAoGerar, setLerAoGerar, ouvirCelas, mostrarCelas2D, setMostrarCelas2D,
    interpretacoes: traducao.interpretacoes, leitura: traducao.leitura, notas: traducao.notas, handleTrocarTrecho,
    dimensoesGerador, setDimensoesGerador, mostrarDimensoesGerador, setMostrarDimensoesGerador,
    copiado, brailleInput, translatedText, isListening, showAdvanced, setShowAdvanced,
    config3D, setConfig3D,
    configTextoVerso, setConfigTextoVerso,
    sugestaoQuimica, caracteresIgnorados: traducao.ignorados, handleAplicarSugestao, handleGenerate,
    brailleUnicodeText, handleCopy, handleCopyTraducao, handleBrailleTranslate, handleClearTranslator,
    handleDictation, handleSpeak, celasFisicas,
    statusMensagem, erroMensagem
  };
};
