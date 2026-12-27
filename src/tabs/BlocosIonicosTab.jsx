import { Box, Sliders, ChevronDown, ChevronUp, Info, Layers, Palette, Eye, EyeOff, Type } from 'lucide-react';
import { PainelAba, CabecalhoAba, DestaqueAba, TEXTO_ABA } from '../components/common/PainelAba';
import { corLegivelNaCaixa, ehAltoContraste } from '../data/theme';
import ConfigSlider from '../components/common/ConfigSlider';
import Visualizador3D from '../components/common/Visualizador3D';
import AvisoTamanhoMesa from '../components/common/AvisoTamanhoMesa';
import GerandoModelo from '../components/common/GerandoModelo';
import SeletorCor from '../components/common/SeletorCor';
import BotaoBaixarSTL from '../components/common/BotaoBaixarSTL';
import SwitchPecaColorida from '../components/common/SwitchPecaColorida';
import { corDosDetalhes } from '../gerador3d/cores';
import AvisoCargaDiferente from '../components/common/AvisoCargaDiferente';
import { nomeArquivoSeguro } from '../utils/formulaQuimica';
import { useBlocoIonicoContexto } from '../context/FerramentasContext';
import { calcularMedidasBlocoIonico } from '../blocoIonicoLayout';

const mm = (n) => `${n.toFixed(1).replace('.', ',')} mm`;

const POSICOES_BRAILLE = [
  { valor: 'centralizado', nome: 'Centralizado na peça', descricao: 'No Colorido 3MF, a fórmula fica plana atrás das bolinhas. No Monocor STL, a frente leva só o Braille.' },
  { valor: 'abaixo', nome: 'Abaixo do texto', descricao: 'A fórmula fica em cima e o Braille, logo embaixo.' }
];

const BlocosIonicosTab = ({ theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate }) => {
  const ionico = useBlocoIonicoContexto();
  const {
    ionConfig, setIonConfig, selecionarTipoValencia, corModeloIon, setCorModeloIon,
    ionStlUrl, isGeneratingIon, handleGenerateIon,
    medidasModeloIon, modeloIonDesatualizado, baixarModeloIon, baixarModeloColoridoIon, partesModeloIon, cancelarGeracaoIon,
    pecaColoridaIon, setPecaColoridaIon,
    dimensoesIonico, setDimensoesIonico,
    mostrarDimensoesIonico, setMostrarDimensoesIonico,
    showDimensoesFisicasIonico, setShowDimensoesFisicasIonico,
    showOpcoesBrailleIon, setShowOpcoesBrailleIon,
    statusMensagemIon, erroMensagemIon, avisoTextoIon
  } = ionico;

  // Medidas finais calculadas ao vivo (as mesmas que o gerador 3D usa).
  const medidas = calcularMedidasBlocoIonico(ionConfig);
  const brailleCentralizado = ionConfig.incluirBraille && ionConfig.posicaoBraille === 'centralizado';
  const mostrarOpcoesBraille = ionConfig.incluirBraille && showOpcoesBrailleIon;
  const setNumero = (campo) => (e) => setIonConfig({ ...ionConfig, [campo]: parseFloat(e.target.value) });

  // Nome único por peça (issue #9): fórmula com a carga legível + tipo e valência
  // do encaixe, ex.: BlocoIonico_Fe(3+)_cation3.stl, BlocoIonico_SO4(2-)_anion2.stl.
  const nomeArquivo = () => {
    const formula = nomeArquivoSeguro(ionConfig.formula, { padrao: 'ion' });
    return `BlocoIonico_${formula}_${ionConfig.tipo === 'cation' ? 'cation' : 'anion'}${ionConfig.valencia}`;
  };
  // No alto contraste, as letras e os pontos escuros são pretos de verdade.
  const corAutomatica = corDosDetalhes(corModeloIon);
  const corDetalhes = ehAltoContraste(corPrincipal) && corAutomatica !== '#ffffff' ? '#000000' : corAutomatica;
  const handleDownload = () => baixarModeloIon(`${nomeArquivo()}.stl`);
  const handleDownloadColorido = () => baixarModeloColoridoIon(`${nomeArquivo()}_colorido.3mf`, corModeloIon, corDetalhes);

  return (
    <div id="painel-ionicos" className="space-y-6 fade-in">
      <p role="status" aria-live="polite" className="sr-only">{statusMensagemIon}</p>

      <PainelAba theme={theme}>
        <CabecalhoAba
          theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
          titulo="Gerador Didático: Blocos Iônicos com Encaixes"
          subtitulo="Peças de encaixe para ensinar ligações iônicas, NOX, valência e balanceamento."
        />
        <p className={TEXTO_ABA}>
          Crie seus próprios <strong>Bloquinhos Iônicos</strong> para ensinar diversos conceitos de química, como: Tipos de Ligações Químicas, Estequiometria/Balanceamento, Número de Oxidação (NOX) e Valência. Em que os <strong>Cátions</strong> possuem <strong>encaixes positivos (+)</strong> na extremidade direita, enquanto os <strong>Ânions possuem encaixes negativos (-)</strong> na sua extremidade esquerda que se conectam perfeitamente nos Cátions. A altura do bloco multiplica dependendo da valência (ex: bloco +2 tem o dobro da altura base).
        </p>
        <DestaqueAba theme={theme} className="flex items-center gap-3">
          <Info className="w-6 h-6 flex-shrink-0" style={{ color: theme.corTexto }} aria-hidden="true" />
          <span className="text-sm sm:text-base leading-relaxed text-justify"><strong>Atenção a Formatação:</strong> Para que a fórmula química saia correta no bloco, digite ou cole utilizando números sobrescritos (⁺, ⁻, ¹, ², ³, ⁴, ⁵, ⁶) e subscritos (₁, ₂, ₃, ₄, ₅, ₆). Exemplo: <strong>SO₄²⁻</strong> ou <strong>H⁺</strong>. Um sinal + ou - digitado no fim (ex.: H+) também sai sobrescrito. O texto e o Braille são centralizados na área livre do bloco.</span>
        </DestaqueAba>
      </PainelAba>

      <div className="p-6 rounded-xl shadow-sm transition-colors duration-500" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
        <form onSubmit={handleGenerateIon} className="space-y-6">

          {/* 1. Seleção de Tipo (Cátion ou Ânion) e Valência */}
          <fieldset>
            <legend className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">1. Escolha o Tipo de Íon e a Valência (Carga)</legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((val) => (
                <button
                  key={`cat-${val}`} type="button"
                  onClick={() => selecionarTipoValencia('cation', val)}
                  aria-pressed={ionConfig.tipo === 'cation' && ionConfig.valencia === val}
                  className={`p-3 rounded-lg border-2 font-bold flex flex-col items-center justify-center transition-all cursor-pointer ${ionConfig.tipo === 'cation' && ionConfig.valencia === val ? 'bg-blue-600 text-white border-blue-700 shadow-md transform scale-105' : 'bg-blue-50 text-blue-900 border-blue-200 hover:bg-blue-100'}`}
                >
                  <span className="text-lg">Cátion +{val}</span>
                  <span className="text-xs font-normal uppercase tracking-wider mt-1">Encaixe Positivo</span>
                </button>
              ))}
              {[1, 2, 3, 4].map((val) => (
                <button
                  key={`an-${val}`} type="button"
                  onClick={() => selecionarTipoValencia('anion', val)}
                  aria-pressed={ionConfig.tipo === 'anion' && ionConfig.valencia === val}
                  className={`p-3 rounded-lg border-2 font-bold flex flex-col items-center justify-center transition-all cursor-pointer ${ionConfig.tipo === 'anion' && ionConfig.valencia === val ? 'bg-red-600 text-white border-red-700 shadow-md transform scale-105' : 'bg-red-50 text-red-900 border-red-200 hover:bg-red-100'}`}
                >
                  <span className="text-lg">Ânion -{val}</span>
                  <span className="text-xs font-normal uppercase tracking-wider mt-1">Encaixe Negativo</span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* 2. Fórmula e Estilo de Texto */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
            <div>
              <label htmlFor="formulaIon" className="block text-sm font-bold text-slate-700 mb-1">2. Fórmula Química do Íon</label>
              <input
                id="formulaIon" type="text" value={ionConfig.formula}
                onChange={(e) => setIonConfig({ ...ionConfig, formula: e.target.value })}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 outline-none text-xl fonte-formula"
                style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }}
                placeholder="Ex: H⁺ ou Ca²⁺"
              />
            </div>
            <div>
              <label htmlFor="fonteIon" className="block text-sm font-bold text-slate-700 mb-1">Fonte do Texto no Bloco</label>
              <select
                id="fonteIon"
                value={ionConfig.fonte} onChange={(e) => setIonConfig({ ...ionConfig, fonte: e.target.value })}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 outline-none font-medium text-sm bg-white cursor-pointer"
                style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }}
              >
                <option value="sans">Modern Sans-Serif (Padrão 3D)</option>
                <option value="serif">Academic Serif Clássica</option>
                <option value="mono">Technical Monospace</option>
                <option value="arial">Arial Black</option>
                <option value="himalaya">Microsoft Himalaya</option>
                <option value="helvetica">Helvetica</option>
                <option value="times">Times New Roman</option>
                <option value="courier">Courier New</option>
                <option value="verdana">Verdana</option>
                <option value="georgia">Georgia</option>
                <option value="tahoma">Tahoma</option>
                <option value="comic">Comic Sans MS</option>
                <option value="impact">Impact</option>
              </select>
            </div>
            <AvisoCargaDiferente formula={ionConfig.formula} tipo={ionConfig.tipo} valencia={ionConfig.valencia} onCorrigir={selecionarTipoValencia} />
          </div>

          {/* 3. Dimensões do Bloco e Encaixes (MINIMIZÁVEL) */}
          <div className="pt-4 border-t border-slate-200">
            <button type="button" onClick={() => setShowDimensoesFisicasIonico(!showDimensoesFisicasIonico)} aria-expanded={showDimensoesFisicasIonico} className="flex items-center text-sm font-semibold hover:opacity-80 transition-opacity uppercase tracking-wide mb-3" style={{ color: theme.corTexto }}>
              <Sliders className="w-4 h-4 mr-2" /> 3. Dimensões Físicas {showDimensoesFisicasIonico ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </button>

            {showDimensoesFisicasIonico && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm animate-fadeIn">
                <ConfigSlider label="Largura da Peça (X)" value={ionConfig.largura} min="30.0" max="100.0" step="0.1" unit="mm" onChange={setNumero('largura')} cor={theme.corTexto} />
                <ConfigSlider label="Altura por Carga (Y)" value={ionConfig.altura} min="15.0" max="50.0" step="0.1" unit="mm" onChange={setNumero('altura')} cor={theme.corTexto} />
                <ConfigSlider label="Espessura da Base (Z)" value={ionConfig.espessura} min="2.0" max="15.0" step="0.1" unit="mm" onChange={setNumero('espessura')} cor={theme.corTexto} />
                <ConfigSlider label="Largura do Encaixe" value={ionConfig.larguraEncaixe} min="4.0" max="20.0" step="0.1" unit="mm" onChange={setNumero('larguraEncaixe')} cor={theme.corTexto} />
                <ConfigSlider label="Altura do Encaixe" value={ionConfig.alturaEncaixe} min="4.0" max="25.0" step="0.1" unit="mm" onChange={setNumero('alturaEncaixe')} cor={theme.corTexto} />
                <ConfigSlider label="Folga do Encaixe" value={ionConfig.folgaEncaixe} min="0.0" max="1.0" step="0.05" unit="mm" onChange={setNumero('folgaEncaixe')} cor={theme.corTexto} />
              </div>
            )}
            <div className="mt-3 p-3 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm text-slate-700 space-y-1" aria-live="polite">
              <p><strong>Peça final:</strong> {mm(medidas.largura)} (X) × {mm(medidas.alturaTotal)} (Y) × {mm(medidas.espessura)} (Z)
                {medidas.tipo === 'cation' ? ` — corpo de ${mm(medidas.larguraCorpo)} + pino de ${mm(medidas.larguraEncaixe)}` : ` — rasgo de ${mm(medidas.rasgo.largura)} × ${mm(medidas.rasgo.altura)} (encaixe + folga)`}
              </p>
              <p className="text-slate-600">Altura total = altura por carga × {medidas.cargas}. A largura já inclui o pino: cátion e ânion saem com o mesmo tamanho e, encaixados, medem {mm(medidas.larguraPar)}. Use as mesmas medidas em todas as peças do kit.</p>
              {medidas.erros.map((erro) => (
                <p key={erro} role="alert" className="font-semibold text-red-800">{erro}</p>
              ))}
            </div>
          </div>

          {/* 4. Espessura do Texto e Adição de Braille */}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm">
              <ConfigSlider
                label="Espessura do Texto / Relevo"
                value={ionConfig.espessuraTexto} min="-2.0" max="2.0" step="0.5" unit="mm"
                onChange={(e) => setIonConfig({ ...ionConfig, espessuraTexto: parseFloat(e.target.value) })}
                cor={ionConfig.espessuraTexto < 0 ? corLegivelNaCaixa(theme, '#dc2626') : theme.corTexto}
              />
              <div className="mt-4">
                <ConfigSlider label="Tamanho do Texto (altura da maiúscula)" value={ionConfig.tamanhoTexto} min="3.0" max="20.0" step="0.1" unit="mm" onChange={setNumero('tamanhoTexto')} cor={theme.corTexto} />
                <span className="text-xs text-slate-600 block mt-1.5">Mesmo tamanho em todos os blocos. Se a fórmula não couber, ela é reduzida só o necessário.</span>
              </div>
              <span className="text-xs text-slate-600 block mt-1.5 md:min-h-[2rem]">
                {brailleCentralizado ? 'Com o Braille centralizado, o relevo não é usado: as letras ficam planas.' : ionConfig.espessuraTexto < 0 ? 'Valores negativos: O texto será gerado como uma marcação negativa "para dentro da peça".' : 'Valores Positivos: O texto será gerado como um "Relevo" para fora da peça.'}
              </span>
            </div>

            {/* No computador, a altura vem sempre do cartão ao lado: abrir as opções não aumenta este. */}
            <div className="relative bg-slate-50 rounded-lg border border-slate-200 shadow-sm">
              <div id="cartao-braille-ion" className="p-4 md:absolute md:inset-0 md:overflow-y-auto flex flex-col gap-3">
                <div className={`flex items-center justify-between gap-3 ${mostrarOpcoesBraille ? '' : 'md:my-auto'}`}>
                  <label htmlFor="incluirBrailleIon" className="cursor-pointer flex-grow">
                    <span className="font-bold text-slate-800 block">Adicionar Escrita Braille ao Bloco?</span>
                    {!mostrarOpcoesBraille && <span className="text-xs text-slate-600 block">Tradução tátil no bloco{ionConfig.incluirBraille ? `, ${brailleCentralizado ? 'centralizada na peça' : 'abaixo do texto'}` : ''}.</span>}
                  </label>
                  {ionConfig.incluirBraille && (
                    <button
                      type="button" onClick={() => setShowOpcoesBrailleIon(!showOpcoesBrailleIon)}
                      aria-expanded={showOpcoesBrailleIon} aria-controls="opcoes-braille-ion" aria-label="Opções do Braille"
                      title={showOpcoesBrailleIon ? 'Minimizar as opções' : 'Mostrar as opções'}
                      className="p-1 rounded hover:bg-slate-200 transition-colors flex-shrink-0" style={{ color: theme.corTexto }}
                    >
                      {showOpcoesBrailleIon ? <ChevronUp className="w-5 h-5" aria-hidden="true" /> : <ChevronDown className="w-5 h-5" aria-hidden="true" />}
                    </button>
                  )}
                  <input
                    id="incluirBrailleIon" type="checkbox" checked={ionConfig.incluirBraille}
                    onChange={(e) => setIonConfig({ ...ionConfig, incluirBraille: e.target.checked })}
                    className="w-6 h-6 rounded cursor-pointer accent-blue-600 flex-shrink-0"
                  />
                </div>
                {mostrarOpcoesBraille && (
                  <fieldset id="opcoes-braille-ion" className="border-t border-slate-200 pt-3">
                    <legend className="sr-only">Posição do Braille</legend>
                    <div className="flex flex-wrap gap-x-5 gap-y-1">
                      {POSICOES_BRAILLE.map(({ valor, nome }) => (
                        <label key={valor} className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-800">
                          <input
                            type="radio" name="posicaoBrailleIon" value={valor} checked={ionConfig.posicaoBraille === valor}
                            onChange={() => setIonConfig({ ...ionConfig, posicaoBraille: valor })}
                            className="w-4 h-4 cursor-pointer accent-blue-600"
                          />
                          {nome}
                        </label>
                      ))}
                    </div>
                    <p className="text-xs text-slate-600 mt-2">{POSICOES_BRAILLE.find(p => p.valor === ionConfig.posicaoBraille).descricao}</p>
                  </fieldset>
                )}
              </div>
            </div>
          </div>

          {/* 5. Texto gravado no verso (relevo negativo, ligado por padrão) */}
          <div className="pt-4 border-t border-slate-200">
            <div className="p-4 rounded-lg border shadow-sm" style={{ borderColor: `${theme.corTexto}40`, backgroundColor: `${theme.corTexto}08` }}>
              <label htmlFor="textoVersoIon" className="flex items-center gap-3 cursor-pointer">
                <input
                  id="textoVersoIon" type="checkbox" checked={ionConfig.textoVersoAtivo}
                  onChange={(e) => setIonConfig({ ...ionConfig, textoVersoAtivo: e.target.checked })}
                  className="w-5 h-5 rounded cursor-pointer" style={{ accentColor: theme.corTexto }}
                />
                <span className="text-sm font-semibold flex items-center gap-1.5" style={{ color: theme.corTexto }}><Type className="w-4 h-4" /> 5. Texto Gravado no Verso (relevo negativo)</span>
              </label>
              <p className="text-xs text-slate-600 mt-1.5 text-justify">Grava a mesma fórmula para dentro da face de baixo do bloco, com a mesma fonte e tamanho. Assim os dois lados ficam escritos, e o verso não se desgasta: para apagar o texto seria preciso lixar o bloco inteiro até a profundidade da gravação. Para ler, vire o bloco de cima para baixo (o encaixe continua do mesmo lado).</p>
              {ionConfig.textoVersoAtivo && (
                <div className="mt-4 bg-white p-4 rounded-lg border border-slate-200 animate-fadeIn">
                  <ConfigSlider
                    label="Profundidade da Gravação no Verso"
                    value={ionConfig.profundidadeVerso} min="-2.0" max="0.0" step="0.05" unit="mm"
                    onChange={setNumero('profundidadeVerso')}
                    cor={corLegivelNaCaixa(theme, '#dc2626')}
                  />
                  <span className="text-xs text-slate-600 block mt-1.5">De 0 a -2 mm (padrão -0,65 mm). Sempre sobra ao menos 0,6 mm de material até a face de cima (descontando a gravação da frente, se houver); acima disso a profundidade é limitada automaticamente. Em 0 mm nada é gravado.</span>
                </div>
              )}
            </div>
          </div>

          {avisoTextoIon && (
            <p role="status" className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3">{avisoTextoIon}</p>
          )}

          {erroMensagemIon && (
            <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-lg p-3">{erroMensagemIon}</p>
          )}

          {/* Botão Gerar Malha */}
          <div className="pt-2">
            <button
              type="submit" disabled={isGeneratingIon || medidas.erros.length > 0}
              className={`w-full py-4 text-white font-bold text-lg rounded-lg shadow-md transition-all flex items-center justify-center space-x-2 ${isGeneratingIon || medidas.erros.length > 0 ? 'bg-slate-500 cursor-not-allowed' : 'hover:opacity-95'}`}
              style={!isGeneratingIon && medidas.erros.length === 0 ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : {}}
            >
              <Layers className={`w-6 h-6 ${isGeneratingIon ? 'animate-spin' : ''}`} />
              <span>{isGeneratingIon ? 'Gerando…' : `Visualizar STL (Íon ${ionConfig.tipo === 'cation' ? '+' : '-'}${ionConfig.valencia})`}</span>
            </button>
          </div>
          <GerandoModelo gerando={isGeneratingIon} onCancelar={cancelarGeracaoIon} texto="Gerando o bloco iônico…" />

        </form>
      </div>

      {/* VISUALIZADOR 3D DO BLOCO IÔNICO */}
      {ionStlUrl && (
        <div className="p-6 rounded-xl shadow-sm transition-colors duration-500 flex flex-col fade-in" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-bold text-slate-800 flex items-center"><Box className="w-5 h-5 mr-2 text-slate-600" />Pré-visualização 3D</h2>

              <button type="button" onClick={() => setMostrarDimensoesIonico(!mostrarDimensoesIonico)} aria-pressed={mostrarDimensoesIonico} className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold border border-slate-200 transition-colors">
                {mostrarDimensoesIonico ? <><EyeOff className="w-3.5 h-3.5" /> Ocultar Dimensões</> : <><Eye className="w-3.5 h-3.5" /> Mostrar Dimensões</>}
              </button>

              <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-300">
                <Palette className="w-4 h-4 text-slate-600" />
                <span className="text-xs font-semibold text-slate-700 hidden sm:inline">Cor (RGB):</span>
                <SeletorCor rotulo="Cor do bloco na pré-visualização" titulo="Mudar cor do bloco livremente" cor={corModeloIon} onChange={setCorModeloIon} className="w-6 h-6" />
              </div>

              <SwitchPecaColorida colorida={pecaColoridaIon} onChange={setPecaColoridaIon} corPeca={corModeloIon} corDetalhes={corDetalhes} />
            </div>

            <BotaoBaixarSTL theme={theme} desatualizado={modeloIonDesatualizado} onBaixar={handleDownload} onBaixarColorido={handleDownloadColorido} onGerarDeNovo={handleGenerateIon} gerando={isGeneratingIon} />
          </div>

          <Visualizador3D
            url={ionStlUrl}
            cor={corModeloIon}
            emPe
            partes={pecaColoridaIon ? partesModeloIon : null}
            corDetalhes={corDetalhes}
            dimensions={dimensoesIonico}
            onDimensionsParsed={setDimensoesIonico}
            mostrarDimensoes={mostrarDimensoesIonico}
            onToggleDimensoes={() => setMostrarDimensoesIonico(!mostrarDimensoesIonico)}
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
            height={450}
            cameraPosition={[0, 60, 110]}
            helpText="Gire a peça para inspecionar os pinos e rasgos • 2 cliques para ocultar dimensões XYZ"
          />
          <AvisoTamanhoMesa medidas={medidasModeloIon} dica="Diminua a largura ou a altura da base do bloco." />
        </div>
      )}

    </div>
  );
};

export default BlocosIonicosTab;
