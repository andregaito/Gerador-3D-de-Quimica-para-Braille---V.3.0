import { Fragment, useEffect, useRef } from 'react';
import { Settings, Box, Copy, Check, Grip, Languages, Trash2, Mic, MicOff, Volume2, Sliders, ChevronDown, ChevronUp, Eye, EyeOff, RefreshCw, Type, AlertTriangle, Info, WrapText, Ear } from 'lucide-react';
import { PainelAba, CabecalhoAba, DestaqueAba, TEXTO_ABA } from '../components/common/PainelAba';
import { corLegivelNaCaixa } from '../data/theme';
import ConfigSlider from '../components/common/ConfigSlider';
import AlertaSugestao from '../components/common/AlertaSugestao';
import BrailleCell from '../components/common/BrailleCell';
import Visualizador3D from '../components/common/Visualizador3D';
import AvisoTamanhoMesa from '../components/common/AvisoTamanhoMesa';
import GerandoModelo from '../components/common/GerandoModelo';
import BotaoBaixarSTL from '../components/common/BotaoBaixarSTL';
import SwitchPecaColorida from '../components/common/SwitchPecaColorida';
import { corDosDetalhes } from '../gerador3d/cores';
import { FONTES_TEXTO_3D } from '../data/fontes';
import { nomeArquivoSeguro } from '../utils/formulaQuimica';
import { CONFIG_3D_PADRAO } from '../hooks/useBrailleGerador';
import { useGeradorBraille } from '../context/FerramentasContext';

const SUBSCRITOS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
const SOBRESCRITOS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
// Sinais da Grafia Química que não estão no teclado (carga, setas, igualdade).
const SINAIS = [
  { char: '⁺', nome: 'carga positiva (sobrescrito)' },
  { char: '⁻', nome: 'carga negativa (sobrescrito)' },
  { char: ' + ', mostrar: '+', nome: 'sinal de mais' },
  { char: ' = ', mostrar: '=', nome: 'sinal de igual' },
  { char: ' → ', mostrar: '→', nome: 'seta de reação' },
  { char: ' ⇌ ', mostrar: '⇌', nome: 'seta de equilíbrio' },
  { char: '≡', nome: 'ligação tripla' },
  { char: '°', nome: 'grau' },
  { char: '↓', nome: 'seta para baixo (precipitado)' },
  { char: '↑', nome: 'seta para cima (gás)' }
];
const LETRAS_GREGAS = [
  ['α', 'alfa'], ['β', 'beta'], ['γ', 'gama'], ['δ', 'delta'], ['ε', 'épsilon'], ['ζ', 'zeta'], ['η', 'eta'], ['θ', 'teta'],
  ['ι', 'iota'], ['κ', 'capa'], ['λ', 'lambda'], ['μ', 'mi'], ['ν', 'ni'], ['ξ', 'csi'], ['ο', 'ômicron'], ['π', 'pi']
];
const mm = (n) => String(n).replace('.', ',');

/**
 * Organiza as celas para o quadro 2D: linhas da peça e, em cada linha, sinais.
 * As celas de um mesmo sinal (a seta tem duas) ficam juntas na tela.
 */
const organizarCelas = (celas) => {
  const linhas = [{ automatica: false, sinais: [] }];
  celas.forEach(c => {
    if (c.isNewline) { linhas.push({ automatica: !!c.automatica, sinais: [] }); return; }
    const { sinais } = linhas[linhas.length - 1];
    const ultimo = sinais[sinais.length - 1];
    if (c.grupo && ultimo && ultimo[0].grupo === c.grupo) ultimo.push(c); else sinais.push([c]);
  });
  return linhas;
};

const GeradorBrailleTab = ({ theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate }) => {
  const gerador = useGeradorBraille();
  const {
    input, setInput, cells, isGenerating, stlUrl,
    medidasModelo, modeloDesatualizado, baixarModelo, baixarModeloColorido, partesModelo, cancelarGeracao,
    pecaColorida, setPecaColorida, showTextoVerso, setShowTextoVerso,
    estimativa, quebra, setQuebra, lerAoGerar, setLerAoGerar, ouvirCelas, mostrarCelas2D, setMostrarCelas2D, interpretacoes, leitura, notas, handleTrocarTrecho,
    dimensoesGerador, setDimensoesGerador, mostrarDimensoesGerador, setMostrarDimensoesGerador,
    copiado, brailleInput, translatedText, isListening, showAdvanced, setShowAdvanced,
    config3D, setConfig3D, configTextoVerso, setConfigTextoVerso, sugestaoQuimica, handleAplicarSugestao, handleGenerate,
    brailleUnicodeText, handleCopy, handleCopyTraducao, handleBrailleTranslate, handleClearTranslator,
    handleDictation, handleSpeak, celasFisicas, caracteresIgnorados, statusMensagem, erroMensagem
  } = gerador;

  // Ao gerar um novo modelo, leva o foco até a pré-visualização (leitores de tela anunciam o resultado)
  const tituloPreviewRef = useRef(null);
  useEffect(() => {
    if (stlUrl) tituloPreviewRef.current?.focus();
  }, [stlUrl]);

  // Insere um número subscrito, sobrescrito ou um sinal na posição do cursor do campo de fórmula.
  const campoFormulaRef = useRef(null);
  const inserirCaractere = (char) => {
    const campo = campoFormulaRef.current;
    const inicio = campo ? campo.selectionStart : input.length;
    const fim = campo ? campo.selectionEnd : input.length;
    setInput(input.slice(0, inicio) + char + input.slice(fim));
    requestAnimationFrame(() => {
      if (!campo) return;
      campo.focus();
      campo.setSelectionRange(inicio + char.length, inicio + char.length);
    });
  };

  // Nome do arquivo com a fórmula legível (SO4(2-), Fe(OH)2, água...).
  const nomeArquivo = `MatrizBraille_${nomeArquivoSeguro(input, { padrao: 'texto' })}`;
  const corDetalhes = corDosDetalhes(theme.corPrincipal);
  const handleDownload = () => baixarModelo(`${nomeArquivo}.stl`);
  const handleDownloadColorido = () => baixarModeloColorido(`${nomeArquivo}_colorido.3mf`, theme.corPrincipal, corDetalhes);

  const ambiguas = interpretacoes.filter(i => i.ambigua);

  return (
    <div id="painel-gerador" className="space-y-6 fade-in">
      {/* Região anunciada por leitores de tela a cada mudança de estado */}
      <p role="status" aria-live="polite" className="sr-only">{statusMensagem}</p>
      
      <PainelAba theme={theme}>
        <CabecalhoAba
          theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
          titulo="Gerador Braille 3D"
          subtitulo="Tecnologia assistiva para levar a química à leitura tátil, de forma rápida e gratuita."
        />
        <p className={TEXTO_ABA}>
          Converte fórmulas químicas em arquivos 3D (STL) para impressão 3D e leitura tátil, seguindo as normas estabelecidas pela <a href="https://www.gov.br/ibc/pt-br/pesquisa-e-tecnologia/materiais-especializados-1/livros-em-braille-1/o-sistema-braille-arquivos/grafia-quimica-braille-para-uso-no-brasil-pdf.pdf/@@display-file/file" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline transition-colors" style={{ color: theme.corTexto }}>Grafia Química Braille para Uso no Brasil (3ª edição, 2017)</a>.
        </p>
        <DestaqueAba theme={theme}>
          <p className="text-justify">Uma ferramenta de tecnologia assistiva desenvolvida por <a href="https://www.linkedin.com/in/andre-gaito-2a58151b1/" target="_blank" rel="noopener noreferrer" className="hover:underline cursor-pointer font-semibold text-slate-700">André Vinnicios S. Gaito</a> para facilitar a inclusão no ensino de ciências e tornar a química ao alcance de todos.</p>
        </DestaqueAba>
      </PainelAba>

      <div className="p-6 rounded-xl shadow-sm transition-colors duration-500" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <div className="campo-e-botao flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <label htmlFor="ionInput" className="block text-sm font-medium text-slate-700 mb-1">Digite a fórmula do Íon, Composto Químico ou Texto</label>
              <textarea id="ionInput" ref={campoFormulaRef} value={input} onChange={(e) => setInput(e.target.value)} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 outline-none text-lg fonte-formula resize-y min-h-[80px] pr-12 transition-colors duration-500" style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }} rows={2} placeholder="Ex: NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l) ou qualquer texto multilinhas..." />
              <button type="button" onClick={handleDictation} title="Ditar por voz" aria-label={isListening ? 'Ouvindo, fale o texto' : 'Ditar texto por voz'} aria-pressed={isListening} className={`absolute bottom-3 right-3 p-2 rounded-full transition-all duration-300 ${isListening ? 'bg-red-100 text-red-600 animate-pulse ring-2 ring-red-400' : 'bg-white/50 text-slate-600 hover:text-slate-800 backdrop-blur'}`}>
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            </div>
            <div className="flex items-end">
              <button type="submit" disabled={isGenerating} className={`w-full sm:w-auto px-6 py-3 font-medium rounded-lg shadow-sm transition-all flex items-center justify-center space-x-2 h-[52px] ${isGenerating ? 'bg-slate-500 cursor-not-allowed' : 'hover:opacity-90'}`} style={!isGenerating ? { backgroundColor: theme.btnVisualizar, color: theme.textoBtnVis, border: `2px solid ${theme.borderBtnVis}` } : {}}>
                <Settings className={`w-5 h-5 inline-block ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? 'Gerando…' : 'Visualizar STL'}</span>
              </button>
            </div>
          </div>

          <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-lg text-xs sm:text-sm text-blue-900 flex flex-col gap-2 shadow-sm">
            <p className="flex items-start gap-2 leading-relaxed">
              <Info className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" aria-hidden="true" />
              <span><strong>Atenção à Formatação:</strong> Para que a fórmula química saia correta no texto do verso, digite ou cole os índices utilizando números subscritos (₀, ₁, ₂, ₃, ₄, ₅, ₆, ₇, ₈, ₉) e as cargas utilizando números sobrescritos (⁰, ¹, ², ³, ⁴, ⁵, ⁶, ⁷, ⁸, ⁹) antes do sinal (⁺ ou ⁻). O número de massa vai sobrescrito antes do símbolo (<strong>¹⁴C</strong>). Exemplo: <strong>Fe(OH)₂</strong>, <strong>H₂SO₄</strong> ou <strong>SO₄²⁻</strong>. No Braille, o índice sai igual com número comum ou subscrito. Já <strong>C-14</strong>, com traço e número comuns, sai como está escrito, e <strong>C⁻¹⁴</strong> é carga negativa.</span>
            </p>
            <div className="grupo-de-teclas flex items-center gap-1.5 pl-6" role="group" aria-label="Inserir número subscrito na fórmula">
              <span className="text-xs font-semibold mr-1 w-20 flex-shrink-0">Subscritos:</span>
              <div className="teclas flex flex-wrap gap-1.5">
                {SUBSCRITOS.map((char, n) => (
                  <button key={char} type="button" onClick={() => inserirCaractere(char)} aria-label={`Inserir ${n} subscrito`} className="w-8 h-8 rounded-md bg-white border border-blue-200 hover:bg-blue-100 fonte-formula text-lg text-slate-800 transition-colors">{char}</button>
                ))}
              </div>
            </div>
            <div className="grupo-de-teclas flex items-center gap-1.5 pl-6" role="group" aria-label="Inserir número sobrescrito na fórmula">
              <span className="text-xs font-semibold mr-1 w-20 flex-shrink-0">Sobrescritos:</span>
              <div className="teclas flex flex-wrap gap-1.5">
                {SOBRESCRITOS.map((char, n) => (
                  <button key={char} type="button" onClick={() => inserirCaractere(char)} aria-label={`Inserir ${n} sobrescrito`} className="w-8 h-8 rounded-md bg-white border border-blue-200 hover:bg-blue-100 fonte-formula text-lg text-slate-800 transition-colors">{char}</button>
                ))}
              </div>
            </div>
            <div className="grupo-de-teclas flex items-center gap-1.5 pl-6" role="group" aria-label="Inserir sinal de carga ou de equação">
              <span className="text-xs font-semibold mr-1 w-20 flex-shrink-0">Sinais:</span>
              <div className="teclas flex flex-wrap gap-1.5">
                {SINAIS.map(({ char, mostrar, nome }) => (
                  <button key={nome} type="button" onClick={() => inserirCaractere(char)} aria-label={`Inserir ${nome}`} title={nome} className="min-w-8 h-8 px-1.5 rounded-md bg-white border border-blue-200 hover:bg-blue-100 fonte-formula text-lg text-slate-800 transition-colors">{mostrar || char}</button>
                ))}
              </div>
            </div>
            <div className="grupo-de-teclas flex items-center gap-1.5 pl-6" role="group" aria-label="Inserir letra grega">
              <span className="text-xs font-semibold mr-1 w-20 flex-shrink-0">Letras gregas:</span>
              <div className="teclas teclas-em-duas-linhas flex flex-wrap gap-1.5">
                {LETRAS_GREGAS.map(([char, nome]) => (
                  <button key={char} type="button" onClick={() => inserirCaractere(char)} aria-label={`Inserir ${nome}`} title={nome} className="w-8 h-8 rounded-md bg-white border border-blue-200 hover:bg-blue-100 fonte-formula text-lg text-slate-800 transition-colors">{char}</button>
                ))}
              </div>
            </div>
            <p className="pl-6 text-xs leading-relaxed">Equações também podem ser digitadas com o teclado: <strong className="font-mono">-&gt;</strong> vira →, <strong className="font-mono">&lt;=&gt;</strong> vira ⇌. Exemplo: <strong className="font-mono">2H2 + O2 -&gt; 2H2O</strong>.</p>
          </div>

          {(interpretacoes.length > 0 || notas.length > 0) && (
            <div className="text-sm text-slate-700 bg-white/70 border border-slate-200 rounded-lg p-3" aria-live="polite">
              <p><span className="font-semibold">Como o gerador entendeu:</span>{' '}
                <span className="fonte-formula text-base whitespace-pre-wrap">{leitura}</span>
              </p>
              {ambiguas.length > 0 && (
                <p className="text-xs text-slate-600 mt-1 text-justify">
                  Em <strong className="fonte-formula">{ambiguas.map(i => i.formatada).join(', ')}</strong> o último algarismo foi lido como índice e a carga como 1. Se a carga tiver número, escreva-o antes do sinal (ex.: <strong className="fonte-formula">Sn4+</strong>, <strong className="fonte-formula">SO42-</strong>) ou use sobrescritos (<strong className="fonte-formula">⁴⁺</strong>).
                </p>
              )}
              {notas.length > 0 && (
                <ul className="mt-2 space-y-2 text-xs sm:text-sm text-slate-700">
                  {notas.map((nota, i) => (
                    <li key={i} className="flex flex-wrap items-center gap-2 border-l-4 border-slate-300 pl-2">
                      <span className="fonte-formula">{nota.texto}</span>
                      {nota.trocas.map(troca => (
                        <button key={troca.para} type="button" onClick={() => handleTrocarTrecho(troca)} className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-800 rounded border border-slate-400 transition-colors">
                          Trocar por <strong className="fonte-formula">{troca.para}</strong> ({troca.rotulo})
                        </button>
                      ))}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {caracteresIgnorados.length > 0 && (
            <p className="flex items-start gap-2 text-sm text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3">
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span>
                {caracteresIgnorados.length === 1 ? 'Este caractere não tem' : 'Estes caracteres não têm'} representação na tabela Braille e não {caracteresIgnorados.length === 1 ? 'aparecerá' : 'aparecerão'} na peça: <strong className="fonte-formula">{caracteresIgnorados.join(' ')}</strong>
              </span>
            </p>
          )}

          {erroMensagem && (
            <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-lg p-3">{erroMensagem}</p>
          )}

          <GerandoModelo gerando={isGenerating} onCancelar={cancelarGeracao} texto="Gerando a placa Braille…" />

          {/* Quebra automática de linha */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 text-sm">
            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <input type="checkbox" checked={quebra.ativa} onChange={(e) => setQuebra({ ...quebra, ativa: e.target.checked })} className="w-5 h-5 rounded cursor-pointer" style={{ accentColor: theme.corTexto }} />
              <span className="font-semibold flex items-center gap-1.5" style={{ color: theme.corTexto }}><WrapText className="w-4 h-4" aria-hidden="true" /> Quebrar linhas automaticamente</span>
            </label>
            {quebra.ativa && (
              <label className="flex items-center gap-2 text-slate-700 whitespace-nowrap">
                <span>no máximo</span>
                <input type="number" min="5" max="60" step="1" value={quebra.maxCelas} onChange={(e) => setQuebra({ ...quebra, maxCelas: Math.min(Math.max(parseInt(e.target.value, 10) || 25, 5), 60) })} className="w-16 px-2 py-1 border border-slate-300 rounded-md text-center" aria-label="Número máximo de celas por linha" />
                <span>celas por linha</span>
              </label>
            )}
          </div>
          <p className="text-xs text-slate-600 -mt-2 text-justify">Como numa reglete: a linha quebra entre palavras e nunca no meio de uma fórmula. Na continuação de uma equação, a linha seguinte começa com duas celas vazias, como pede a Grafia Química. A quebra vale só para a peça: o texto Braille para copiar sai como você digitou.</p>

          <AlertaSugestao sugestaoDados={sugestaoQuimica} aoAplicarSugestao={handleAplicarSugestao} />

          <div className="border-t border-slate-200 pt-4 mt-2">
            <button type="button" onClick={() => setShowAdvanced(!showAdvanced)} aria-expanded={showAdvanced} aria-controls="painel-avancado" className="flex items-center text-sm font-semibold hover:opacity-80 transition-opacity" style={{ color: theme.corTexto }}>
              <Sliders className="w-4 h-4 mr-2" aria-hidden="true" /> Opções Avançadas de Impressão 3D {showAdvanced ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </button>
            {showAdvanced && (
              <div id="painel-avancado" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6 bg-slate-50/50 p-5 rounded-lg border border-slate-200">
                <p className="sm:col-span-2 md:col-span-4 text-xs text-slate-600 text-justify -mb-2">Os valores iniciais seguem as Normas Técnicas para a Produção de Textos em Braille (ABNT NBR 9050): ponto de 2 mm de diâmetro e 0,65 mm de altura, 2,7 mm entre pontos, 6,6 mm entre celas e 10,8 mm entre linhas.</p>
                <ConfigSlider label="Altura do Ponto" value={config3D.alturaPonto} min="0.4" max="1.5" step="0.05" unit="mm" onChange={(e) => setConfig3D({ ...config3D, alturaPonto: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <ConfigSlider label="Diâmetro do Ponto" value={config3D.diametroPonto} min="1.0" max="2.5" step="0.05" unit="mm" onChange={(e) => setConfig3D({ ...config3D, diametroPonto: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <ConfigSlider label="Espessura da Placa" value={config3D.espessuraPlaca} min="0.0" max="10.0" step="0.5" unit="mm" onChange={(e) => setConfig3D({ ...config3D, espessuraPlaca: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <ConfigSlider label="Bordas Arredondadas" value={config3D.borda} min="0.0" max="10.0" step="0.5" unit="mm" onChange={(e) => setConfig3D({ ...config3D, borda: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <ConfigSlider label="Dist. Pontos (X/Y)" value={config3D.distPontos} min="2.0" max="3.5" step="0.1" unit="mm" onChange={(e) => setConfig3D({ ...config3D, distPontos: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <ConfigSlider label="Dist. Celas" value={config3D.distCelas} min="4.0" max="9.0" step="0.1" unit="mm" onChange={(e) => setConfig3D({ ...config3D, distCelas: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <ConfigSlider label="Dist. Linhas" value={config3D.distLinhas} min="7.0" max="16.0" step="0.1" unit="mm" onChange={(e) => setConfig3D({ ...config3D, distLinhas: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <ConfigSlider label="Margem Geral" value={config3D.margem} min="1.0" max="5.0" step="0.5" unit="mm" onChange={(e) => setConfig3D({ ...config3D, margem: parseFloat(e.target.value) })} cor={theme.corTexto} />
                <div className="sm:col-span-2 md:col-span-4">
                  <button type="button" onClick={() => setConfig3D(CONFIG_3D_PADRAO)} className="px-3 py-1.5 rounded-md bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700">Voltar às medidas da norma</button>
                </div>
              </div>
            )}
          </div>

          {/* NOVO BLOCO REINTEGRADO V 2.8: TEXTO NO VERSO DA PLACA */}
          <div className="border-t border-slate-200 pt-4 mt-2">
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer w-fit">
                <input type="checkbox" checked={configTextoVerso.ativo} onChange={(e) => setConfigTextoVerso({ ...configTextoVerso, ativo: e.target.checked })} className="w-5 h-5 rounded cursor-pointer" style={{ accentColor: theme.corTexto }} />
                <span className="text-sm font-semibold flex items-center gap-1.5" style={{ color: theme.corTexto }}><Type className="w-4 h-4" /> Texto em Relevo no Verso</span>
              </label>
              {configTextoVerso.ativo && (
                <button type="button" onClick={() => setShowTextoVerso(!showTextoVerso)} aria-expanded={showTextoVerso} aria-controls="painel-texto-verso" aria-label="Parâmetros do texto no verso" title={showTextoVerso ? 'Minimizar os parâmetros' : 'Mostrar os parâmetros'} className="p-1 rounded hover:bg-slate-100 transition-colors" style={{ color: theme.corTexto }}>
                  {showTextoVerso ? <ChevronUp className="w-4 h-4" aria-hidden="true" /> : <ChevronDown className="w-4 h-4" aria-hidden="true" />}
                </button>
              )}
            </div>
            <p className="text-xs text-slate-600 mt-1.5 text-justify">Grava a mesma fórmula/texto digitado em letras comuns na parte de trás da peça, tornando-a legível tanto para pessoas cegas (Braille na frente) quanto para pessoas videntes (texto no verso).</p>

            {configTextoVerso.ativo && showTextoVerso && (
              <div id="painel-texto-verso" className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 bg-slate-50/50 p-5 rounded-lg border border-slate-200">
                <div>
                  <ConfigSlider label="Altura do Relevo" value={configTextoVerso.espessura} min="-2.0" max="2.0" step="0.05" unit="mm" onChange={(e) => setConfigTextoVerso({ ...configTextoVerso, espessura: parseFloat(e.target.value) })} cor={configTextoVerso.espessura < 0 ? corLegivelNaCaixa(theme, '#dc2626') : theme.corTexto} />
                  <span className="text-xs text-slate-600 block mt-1.5 text-justify">
                    {configTextoVerso.espessura < 0 ? 'Valores negativos: O texto será gerado como uma marcação negativa "para dentro da peça".' : 'Valores Positivos: O texto será gerado como um "Relevo" para fora da peça.'}
                  </span>
                </div>
                <div>
                  <ConfigSlider label="Tamanho do Texto" value={configTextoVerso.tamanho} min="2.0" max="40.0" step="0.5" unit="mm" onChange={(e) => setConfigTextoVerso({ ...configTextoVerso, tamanho: parseFloat(e.target.value) })} cor={theme.corTexto} />
                  <span className="text-xs text-slate-600 block mt-1.5 text-justify">Altura das letras maiúsculas, em milímetros (ex: o "N" de NaOH). O texto sai sempre nesse tamanho e centralizado; se não couber, a placa aumenta automaticamente.</span>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="fonteTextoVerso" className="block text-xs font-bold text-slate-600 uppercase mb-1">Fonte do Texto</label>
                  <select id="fonteTextoVerso" value={configTextoVerso.fonte} onChange={(e) => setConfigTextoVerso({ ...configTextoVerso, fonte: e.target.value })} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 outline-none font-medium text-sm bg-white cursor-pointer">
                    {FONTES_TEXTO_3D.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
                  </select>
                </div>
              </div>
            )}
          </div>
          {/* FIM DO BLOCO TEXTO NO VERSO */}
          
        </form>
      </div>

      {stlUrl && (
        <section aria-labelledby="titulo-preview" className="p-6 rounded-xl shadow-sm transition-colors duration-500 flex flex-col" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="titulo-preview" ref={tituloPreviewRef} tabIndex={-1} className="text-lg font-bold text-slate-800 flex items-center focus:outline-none">
                <Box className="w-5 h-5 mr-2 text-slate-600" aria-hidden="true" />
                Pré-visualização do Modelo 3D
              </h2>
              
              <button type="button" onClick={() => setMostrarDimensoesGerador(!mostrarDimensoesGerador)} aria-pressed={mostrarDimensoesGerador} className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold border border-slate-200 transition-colors">
                {mostrarDimensoesGerador ? <><EyeOff className="w-3.5 h-3.5" /> Ocultar Dimensões</> : <><Eye className="w-3.5 h-3.5" /> Mostrar Dimensões</>}
              </button>

              <button type="button" onClick={() => setAutoRotate(!autoRotate)} aria-pressed={autoRotate} className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold border border-slate-200 transition-colors">
                <RefreshCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ color: theme.corTexto }} />
                {autoRotate ? 'Parar Rotação' : 'Girar Peça'}
              </button>

              <SwitchPecaColorida colorida={pecaColorida} onChange={setPecaColorida} corPeca={theme.corPrincipal} corDetalhes={corDetalhes} />

            </div>
            
            <BotaoBaixarSTL theme={theme} desatualizado={modeloDesatualizado} onBaixar={handleDownload} onBaixarColorido={handleDownloadColorido} onGerarDeNovo={handleGenerate} gerando={isGenerating} />
          </div>

          <p className="sr-only text-justify">Modelo 3D gerado. Arquivo possui aproximadamente {celasFisicas.length} celas braille.</p>

          <Visualizador3D
            url={stlUrl}
            cor={theme.corPrincipal}
            emPe
            partes={pecaColorida ? partesModelo : null}
            corDetalhes={corDetalhes}
            dimensions={dimensoesGerador}
            onDimensionsParsed={setDimensoesGerador}
            mostrarDimensoes={mostrarDimensoesGerador}
            onToggleDimensoes={() => setMostrarDimensoesGerador(!mostrarDimensoesGerador)}
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
            height={350}
            cameraPosition={[0, 50, 100]}
          />
          <AvisoTamanhoMesa medidas={medidasModelo} dica="Diminua o número de celas por linha (quebra automática) ou divida o texto em mais de uma placa." />
        </section>
      )}

      <div className="p-4 sm:p-6 rounded-xl shadow-sm transition-colors duration-500" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
        <div className={`flex items-center justify-between gap-3 ${mostrarCelas2D ? 'mb-6' : 'mb-4'}`}>
          <h2 className="text-lg font-bold text-slate-800">Visualização das Celas Braille (Leitura Tátil 2D)</h2>
          <button
            type="button" onClick={() => setMostrarCelas2D(!mostrarCelas2D)}
            aria-expanded={mostrarCelas2D} aria-controls="celas-braille-2d" aria-label={mostrarCelas2D ? 'Minimizar as celas Braille 2D' : 'Mostrar as celas Braille 2D'}
            className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold border border-slate-200 transition-colors flex-shrink-0"
          >
            {mostrarCelas2D ? <>Minimizar <ChevronUp className="w-4 h-4" aria-hidden="true" /></> : <>Mostrar <ChevronDown className="w-4 h-4" aria-hidden="true" /></>}
          </button>
        </div>
        {cells.length > 0 && (
          <div>
            {mostrarCelas2D && <div id="celas-braille-2d" className="grid grid-cols-4 sm:flex sm:flex-wrap items-start gap-y-4 gap-x-1 sm:gap-x-0 p-4 sm:p-6 rounded-lg border border-slate-200 min-h-[180px] transition-colors duration-500" style={{ backgroundColor: theme.fundoSubCaixa }}>
              {organizarCelas(cells).map((linha, i) => (
                <Fragment key={i}>
                  {i > 0 && (
                    <div className="col-span-4 sm:w-full min-h-2 sm:min-h-4 flex items-center gap-2 text-xs text-slate-600">
                      {linha.automatica && <><WrapText className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" /><span>Quebra automática: linha {i + 1} da peça</span></>}
                    </div>
                  )}
                  {linha.sinais.map((celas, k) => (
                    <div key={k} className="flex justify-center" style={{ gridColumn: `span ${Math.min(celas.length, 4)}` }}>
                      {celas.map((cell, n) => <BrailleCell key={n} dots={cell.dots} label={cell.label} description={cell.recuo ? 'Recuo' : cell.description} />)}
                    </div>
                  ))}
                </Fragment>
              ))}
            </div>}
            <div className="mt-4 flex justify-between items-center text-xs sm:text-sm text-slate-600 border-t border-slate-200 pt-4 px-1">
              <p>Placa estimada: <span className="font-bold text-slate-700">{estimativa ? `${mm(estimativa.x)} × ${mm(estimativa.y)} mm` : '—'}</span>{estimativa && estimativa.linhas > 1 ? ` (${estimativa.linhas} linhas)` : ''}</p>
              <p>Total: <span className="font-bold text-slate-700">{celasFisicas.length}</span> celas</p>
            </div>
            {!stlUrl && <AvisoTamanhoMesa medidas={estimativa} estimativa dica="Ative a quebra automática de linhas ou diminua o número de celas por linha." />}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
              <button type="button" onClick={() => ouvirCelas()} className="flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-colors" style={{ backgroundColor: `${theme.corTexto}20`, color: theme.corTexto }}>
                <Ear className="w-4 h-4" aria-hidden="true" /> Ouvir as celas (prévia falada)
              </button>
              <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer w-fit">
                <input type="checkbox" checked={lerAoGerar} onChange={(e) => setLerAoGerar(e.target.checked)} className="w-4 h-4 rounded cursor-pointer" style={{ accentColor: theme.corTexto }} />
                Ler as celas em voz alta ao gerar a peça
              </label>
            </div>
            <div className="mt-6 flex flex-col md:flex-row gap-4">
              <div className="md:w-1/2 border border-slate-200 rounded-lg p-4 bg-slate-50/50 flex flex-col justify-between transition-colors">
                <div>
                  <span className="block text-xs font-bold text-slate-600 mb-2 uppercase">Texto Braille (Unicode)</span>
                  <div className="text-4xl tracking-widest font-mono mb-4 min-h-[3rem] whitespace-pre-wrap [overflow-wrap:anywhere] p-2 rounded-md transition-colors duration-500" style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }}>
                    {/* <wbr>: na tela, a linha só dobra depois de um espaço Braille, não no meio de uma fórmula. */}
                    {(brailleUnicodeText.match(/[^\u2800]*\u2800?/g) || []).map((trecho, i) => <Fragment key={i}>{trecho}<wbr /></Fragment>)}
                  </div>
                </div>
                <button type="button" onClick={handleCopy} className="w-full py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium rounded-md flex items-center justify-center space-x-2 transition-colors">
                  {copiado ? <span className="flex items-center text-green-700 font-semibold"><Check className="w-4 h-4 text-green-600 mr-1.5" /><span>Copiado!</span></span> : <><Copy className="w-4 h-4" /><span>Copiar Texto Braille</span></>}
                </button>
              </div>

              <div className="md:w-1/2 border border-slate-200 rounded-lg p-4 bg-slate-50/50 flex flex-col transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label htmlFor="entradaBraille" className="flex items-center text-xs font-bold text-slate-600 uppercase"><Grip className="w-4 h-4 mr-1 sm:mr-1.5 text-slate-600" aria-hidden="true" />Digite o texto Braille</label>
                  <button type="button" onClick={handleClearTranslator} className="px-2 py-1 bg-red-100 text-red-700 hover:bg-red-200 hover:text-red-800 rounded text-xs font-bold flex items-center transition-colors"><Trash2 className="w-3 h-3 mr-1" />Limpar</button>
                </div>
                <textarea id="entradaBraille" value={brailleInput} onChange={(e) => handleBrailleTranslate(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-slate-400 outline-none text-lg font-mono mb-4 resize-y min-h-[4rem] transition-colors duration-500 text-justify" style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }} placeholder="Cole caracteres Braille aqui..." />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="flex items-center text-xs font-bold text-slate-600 uppercase"><Languages className="w-4 h-4 mr-1.5 transition-colors" style={{ color: theme.corTexto }} />Tradução em Português</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={handleCopyTraducao} disabled={!translatedText} className="px-2 py-1 rounded text-xs disabled:opacity-50 disabled:cursor-not-allowed font-bold flex items-center transition-colors" style={{ backgroundColor: `${theme.corTexto}20`, color: theme.corTexto }}><Copy className="w-3 h-3 mr-1" />Copiar</button>
                    <button type="button" onClick={handleSpeak} disabled={!translatedText} className="px-2 py-1 rounded text-xs font-bold flex items-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed" style={{ backgroundColor: `${theme.corTexto}20`, color: theme.corTexto }}><Volume2 className="w-3 h-3 mr-1" />Ouvir</button>
                  </div>
                </div>
                <div aria-live="polite" className="w-full px-3 py-2 border border-slate-300 rounded-md text-lg min-h-[3.5rem] font-sans whitespace-pre-wrap break-all transition-colors duration-500 flex-grow text-justify" style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }}>
                  {translatedText || <span className="text-slate-600 italic">A tradução aparecerá aqui...</span>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeradorBrailleTab;
