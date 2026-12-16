import { useRef, useState } from 'react';
import { parseBraille as parseBrailleTexto, cellsToBrailleUnicode, caracteresIgnorados } from '../utils/brailleParser';
import { translateBrailleToText } from '../utils/brailleTranslator';
import { checarSugestaoQuimica } from '../utils/chemSuggestions';

const CONFIG_3D_PADRAO = {
  alturaPonto: 0.75, diametroPonto: 1.9, espessuraPlaca: 5.0, borda: 0.0,
  distPontos: 2.5, distCelas: 6.0, distLinhas: 10.0, margem: 2.0
};

const TEXTO_INICIAL = 'Fe(OH)2';

/**
 * Encapsula todo o estado e as ações da aba "Gerador Braille": digitação/reconhecimento de fórmulas,
 * geração da malha 3D, tradutor reverso Braille -> português e leitura por voz.
 *
 * O gerador 3D (JSCAD, ~500 KB) só é baixado quando o visitante clica em
 * "Visualizar STL", para que as outras páginas do site abram mais rápido.
 */
export const useBrailleGerador = () => {
  const [input, setInput] = useState(TEXTO_INICIAL);
  const [cells, setCells] = useState(() => parseBrailleTexto(TEXTO_INICIAL));
  const [isGenerating, setIsGenerating] = useState(false);
  const [stlUrl, setStlUrl] = useState(null);
  const stlUrlAnterior = useRef(null);

  const [dimensoesGerador, setDimensoesGerador] = useState(null);
  const [mostrarDimensoesGerador, setMostrarDimensoesGerador] = useState(true);

  const [copiado, setCopiado] = useState(false);
  const [brailleInput, setBrailleInput] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [config3D, setConfig3D] = useState(CONFIG_3D_PADRAO);

  // Mensagens para leitores de tela (aria-live) e erros visíveis
  const [statusMensagem, setStatusMensagem] = useState('');
  const [erroMensagem, setErroMensagem] = useState('');

  // Configuração do texto em relevo no verso da placa
  const [configTextoVerso, setConfigTextoVerso] = useState({
    ativo: true, // Ligado por padrão: a peça já sai com a fórmula legível para quem não lê Braille
    // Padrões práticos para impressão 3D (gravado 0,6 mm para dentro, letra de 6,3 mm).
    espessura: -0.6,
    tamanho: 6.3,
    fonte: 'sans'
  });

  const sugestaoQuimica = checarSugestaoQuimica(input);
  const ignorados = caracteresIgnorados(input);

  const parseBraille = (rawText) => {
    const result = parseBrailleTexto(rawText);
    setCells(result);
    return result;
  };

  const handleAplicarSugestao = (novaFormula) => {
    setInput(novaFormula);
    parseBraille(novaFormula);
    setStatusMensagem(`Sugestão aplicada: ${novaFormula}`);
  };

  const handleInputChange = (novoValor) => {
    setInput(novoValor);
    parseBraille(novoValor);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    const blocosGerados = parseBraille(input);
    if (!blocosGerados || blocosGerados.length === 0) return;

    setIsGenerating(true); setStlUrl(null); setDimensoesGerador(null); setErroMensagem('');
    setStatusMensagem('Gerando o modelo 3D, aguarde…');
    // Dá tempo do navegador desenhar o estado "Processando" antes do cálculo pesado
    await new Promise(resolve => setTimeout(resolve, 50));

    try {
      const { gerarModeloJSCAD, gerarUrlSTL } = await import('../braille3d');
      const textoVerso = configTextoVerso.ativo ? { ...configTextoVerso, texto: input } : null;
      const modelo3D = gerarModeloJSCAD(blocosGerados, config3D, textoVerso);
      const url = gerarUrlSTL(modelo3D);

      // Libera da memória o arquivo STL da geração anterior
      if (stlUrlAnterior.current) URL.revokeObjectURL(stlUrlAnterior.current);
      stlUrlAnterior.current = url;

      setStlUrl(url);
      const celas = blocosGerados.filter(c => !c.isNewline).length;
      setStatusMensagem(`Modelo 3D gerado com ${celas} celas Braille. O botão Baixar Arquivo STL está disponível.`);
    } catch (error) {
      console.error('Erro ao gerar modelo:', error);
      setErroMensagem('Ocorreu um erro ao gerar a malha 3D. Tente um texto menor ou outras configurações.');
      setStatusMensagem('');
    } finally {
      setIsGenerating(false);
    }
  };

  const brailleUnicodeText = cellsToBrailleUnicode(cells);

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
      const newText = input ? `${input} ${transcript}` : transcript;
      handleInputChange(newText);
      setStatusMensagem(`Texto ditado: ${transcript}`);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleSpeak = () => {
    if (!translatedText) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(translatedText);
    utterance.lang = 'pt-BR'; utterance.rate = 0.92; utterance.pitch = 1.0;
    const vozes = window.speechSynthesis.getVoices();
    const vozNatural = vozes.find(v => v.lang.includes('pt') && (v.name.includes('Natural') || v.name.includes('Online') || v.name.includes('Google') || v.name.includes('Luciana') || v.name.includes('Francisca') || v.name.includes('Antonio'))) || vozes.find(v => v.lang.includes('pt'));
    if (vozNatural) { utterance.voice = vozNatural; }
    window.speechSynthesis.speak(utterance);
  };

  const celasFisicas = cells.filter(c => !c.isNewline);

  return {
    input, setInput: handleInputChange, cells, isGenerating, stlUrl,
    dimensoesGerador, setDimensoesGerador, mostrarDimensoesGerador, setMostrarDimensoesGerador,
    copiado, brailleInput, translatedText, isListening, showAdvanced, setShowAdvanced,
    config3D, setConfig3D,
    configTextoVerso, setConfigTextoVerso,
    sugestaoQuimica, caracteresIgnorados: ignorados, handleAplicarSugestao, handleGenerate,
    brailleUnicodeText, handleCopy, handleCopyTraducao, handleBrailleTranslate, handleClearTranslator,
    handleDictation, handleSpeak, celasFisicas,
    statusMensagem, erroMensagem
  };
};
