import { Box, Sliders, ChevronDown, ChevronUp, Info, Atom, Palette, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { PainelAba, CabecalhoAba, DestaqueAba, TEXTO_ABA } from '../../components/common/PainelAba';
import ConfigSlider from '../../components/common/ConfigSlider';
import SeletorElemento from '../../components/common/SeletorElemento';
import Visualizador3D from '../../components/common/Visualizador3D';
import AvisoTamanhoMesa from '../../components/common/AvisoTamanhoMesa';
import GerandoModelo from '../../components/common/GerandoModelo';
import SeletorCor from '../../components/common/SeletorCor';
import BotaoBaixarSTL from '../../components/common/BotaoBaixarSTL';
import SwitchPecaColorida from '../../components/common/SwitchPecaColorida';
import { corDosDetalhes } from '../../gerador3d/cores';
import { nomeArquivoSeguro } from '../../utils/formulaQuimica';
import { useGiroscopioContexto } from '../../context/FerramentasContext';
import { elementoPorNumero } from '../../data/elementosQuimicos';
import { dadosDoElemento } from '../../hooks/useGiroscopio';
import {
  CAMADAS, MAX_ELETRONS_CAMADA, calcularMedidasGiroscopio, linhaSimbolo, PADROES_GIROSCOPIO, DIAMETRO_FURO_CHAVEIRO
} from '../../giroscopioLayout';

const mm = (n) => `${n.toFixed(1).replace('.', ',')} mm`;

/** Desenho de cima do giroscópio, atualizado na hora a cada mudança. */
const EsquemaGiroscopio = ({ medidas, simbolo, massa, cor, corSobre }) => {
  const r = medidas.diametroTotal / 2 + 2;
  const furo = medidas.furoChaveiro;
  // Trecho do túnel que fica dentro da peça: o arco entre as duas bocas.
  const raio = medidas.diametroTotal / 2;
  const yBoca = furo ? (furo.y ** 2 + raio ** 2 - furo.raioCurva ** 2) / (2 * furo.y) : 0;
  const xBoca = Math.sqrt(Math.max(raio ** 2 - yBoca ** 2, 0));
  return (
    <svg viewBox={`${-r} ${-r} ${2 * r} ${2 * r}`} className="w-full max-w-[280px] mx-auto text-slate-900" role="img"
      aria-label={`Desenho do giroscópio visto de cima: núcleo com ${simbolo}${massa ? ` e massa ${massa}` : ''}, ${medidas.pecas.length - 1} anéis. ${medidas.pecas.filter(p => p.tipo === 'anel').map(p => `Camada ${p.camada}: ${p.eletrons} elétrons`).join('; ')}.${furo ? ' Furo de chaveiro na borda de cima.' : ''}`}>
      {medidas.pecas.map((p, k) => (
        <g key={k}>
          {p.tipo === 'nucleo'
            ? <circle r={p.raioExterno} fill={cor} fillOpacity={0.18} />
            : <circle r={(p.raioInterno + p.raioExterno) / 2} fill="none" stroke={cor} strokeOpacity={0.85} strokeWidth={p.raioExterno - p.raioInterno} />}
          {p.tipo === 'nucleo' && <circle r={p.raioExterno} fill="none" stroke={cor} strokeWidth={0.6} />}
          {p.tipo === 'anel' && Array.from({ length: p.eletrons }, (_, i) => {
            const a = Math.PI / 4 + (2 * Math.PI * i) / p.eletrons;
            return <circle key={i} cx={p.raioEletrons * Math.cos(a)} cy={-p.raioEletrons * Math.sin(a)} r={medidas.diametroEletron / 2} fill="#ffffff" stroke="#0f172a" strokeWidth={0.25} />;
          })}
          {p.tipo === 'anel' && (
            <text x={0} y={(p.raioInterno + p.raioExterno) / 2 * (furo && k === medidas.pecas.length - 1 ? 1 : -1)} dy={0.9} textAnchor="middle" fontSize={2.4} fontWeight="bold" fill={corSobre}>{p.camada}</text>
          )}
        </g>
      ))}
      {furo && <path d={`M ${-xBoca} ${-yBoca} A ${furo.raioCurva} ${furo.raioCurva} 0 0 0 ${xBoca} ${-yBoca}`} fill="none" stroke={corSobre} strokeOpacity={0.75} strokeWidth={2 * furo.raioTubo} />}
      <text x={0} y={massa ? -1 : 2.5} textAnchor="middle" fontSize={Math.min(7, medidas.raioNucleo * 0.6)} fontWeight="bold" fill="currentColor">{simbolo}</text>
      {massa && <text x={0} y={Math.min(6, medidas.raioNucleo * 0.5)} textAnchor="middle" fontSize={Math.min(3, medidas.raioNucleo * 0.25)} fill="currentColor">{massa}</text>}
    </svg>
  );
};

const GiroscopiosTab = ({ theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate }) => {
  const giroscopio = useGiroscopioContexto();
  const {
    config, corModelo, setCorModelo, atualizar, selecionarElemento, setEletrons, setFormatoMassa,
    stlUrl, gerando, gerar, cancelar, medidasModelo, desatualizado, baixar,
    baixarColorido, partes, giro, pecaColorida, setPecaColorida,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes,
    mostrarMedidas, setMostrarMedidas,
    statusMensagem, avisoTexto, erroMensagem
  } = giroscopio;

  const medidas = calcularMedidasGiroscopio(config);
  const totalEletrons = medidas.eletrons.reduce((s, n) => s + n, 0);
  const z = parseInt(config.numeroAtomico, 10);
  const carga = Number.isFinite(z) ? z - totalEletrons : null;
  const simboloTela = linhaSimbolo(config.simbolo, config.numeroAtomico, config.posicaoNumero);

  // "Modificado": o usuário mudou algo depois de escolher o elemento.
  const referencia = config.elemento ? dadosDoElemento(config.elemento, config.casasMassa, config.separadorMassa) : null;
  const modificado = !!referencia && (
    referencia.simbolo !== config.simbolo || referencia.numeroAtomico !== config.numeroAtomico
    || referencia.massa !== config.massa || referencia.numCamadas !== config.numCamadas
    || referencia.camadas.slice(0, config.numCamadas).some((n, i) => n !== config.camadas[i])
  );

  const setNumero = (campo) => (e) => atualizar({ [campo]: parseFloat(e.target.value) });
  const campoTexto = 'w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 outline-none';
  const estiloCampo = { backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa };

  const nomeArquivo = `Giroscopio_${nomeArquivoSeguro(`${config.simbolo || 'Elemento'}${config.numeroAtomico || ''}`, { padrao: 'Elemento' })}`;
  const corDetalhes = corDosDetalhes(corModelo);
  const handleDownload = () => baixar(`${nomeArquivo}.stl`);
  const handleDownloadColorido = () => baixarColorido(`${nomeArquivo}_colorido.3mf`, corModelo, corDetalhes);

  const elementoRef = elementoPorNumero(config.elemento);

  return (
    <div id="painel-giroscopios" className="space-y-6 fade-in">
      <p role="status" aria-live="polite" className="sr-only">{statusMensagem}</p>

      <PainelAba theme={theme}>
        <CabecalhoAba
          theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
          titulo="Gerador Didático: Giroscópio Atômico"
          subtitulo="O modelo atômico de camadas em uma peça giratória que sai da impressora já montada."
        />
        <p className={TEXTO_ABA}>
          Crie um <strong>giroscópio</strong> que representa o átomo pelo <strong>modelo de camadas</strong>: no centro, o <strong>núcleo</strong> com o símbolo, o número atômico e a massa atômica em relevo; em volta, <strong>um anel para cada camada eletrônica</strong> (K, L, M, N, O, P, Q), com <strong>uma bolinha em relevo para cada elétron</strong>. Os anéis giram uns dentro dos outros, e a peça sai da impressora já montada, sem cola e sem suporte. Escolha um dos 118 elementos ou crie um elemento fictício, com a distribuição, o nome e a massa que quiser.
        </p>
        <DestaqueAba theme={theme} className="flex items-center gap-3">
          <Info className="w-6 h-6 flex-shrink-0" style={{ color: theme.corTexto }} aria-hidden="true" />
          <span className="text-sm sm:text-base leading-relaxed text-justify"><strong>Massas atômicas:</strong> valores padrão da IUPAC (tabela de 2024). Para elementos sem massa padrão (ex.: Tc, Po, Og), aparece entre colchetes o número de massa do isótopo mais estável. A distribuição eletrônica segue o estado fundamental real, inclusive as exceções (ex.: Cr = 2-8-13-1; Cu = 2-8-18-1; Pd = 2-8-18-18).</span>
        </DestaqueAba>
      </PainelAba>

      <div className="p-6 rounded-xl shadow-sm transition-colors duration-500" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
        <form onSubmit={gerar} className="space-y-6">

          {/* 1. Elemento pré-definido */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-start">
            <div className="space-y-6">
              <div>
                <p className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">1. Escolha um elemento (ou personalize abaixo)</p>
                <SeletorElemento valor={config.elemento} onSelecionar={selecionarElemento} modificado={modificado} cor={theme.corTexto} corSobre={theme.fundoCaixa} />
                <div className="flex flex-wrap gap-2 mt-2">
                  {modificado && (
                    <button type="button" onClick={() => selecionarElemento(config.elemento)} className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700">
                      <RotateCcw className="w-3.5 h-3.5" /> Voltar aos dados de {elementoRef?.nome}
                    </button>
                  )}
                  {config.elemento && (
                    <button type="button" onClick={() => atualizar({ elemento: null })} className="px-2.5 py-1 text-xs font-semibold rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700">
                      Usar como elemento personalizado
                    </button>
                  )}
                </div>
              </div>

              {/* 2. Núcleo */}
              <fieldset className="pt-4 border-t border-slate-200">
                <legend className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">2. Núcleo (centro do giroscópio)</legend>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label htmlFor="giroSimbolo" className="block text-xs font-bold text-slate-600 uppercase mb-1">Símbolo</label>
                    <input id="giroSimbolo" type="text" maxLength={6} value={config.simbolo} onChange={(e) => atualizar({ simbolo: e.target.value })} className={`${campoTexto} text-lg font-bold`} style={estiloCampo} placeholder="Ex.: He" />
                  </div>
                  <div>
                    <label htmlFor="giroZ" className="block text-xs font-bold text-slate-600 uppercase mb-1">Número atômico (Z)</label>
                    <input id="giroZ" type="text" inputMode="numeric" maxLength={4} value={config.numeroAtomico} onChange={(e) => atualizar({ numeroAtomico: e.target.value.replace(/\D/g, '') })} className={`${campoTexto} text-lg font-mono`} style={estiloCampo} placeholder="Ex.: 2" />
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="giroMassa" className="block text-xs font-bold text-slate-600 uppercase mb-1">Massa atômica (texto livre)</label>
                    <input id="giroMassa" type="text" maxLength={14} value={config.massa} onChange={(e) => atualizar({ massa: e.target.value })} className={`${campoTexto} text-lg font-mono`} style={estiloCampo} placeholder="Ex.: 4.002602" />
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="giroPosZ" className="block text-xs font-bold text-slate-600 uppercase mb-1">Posição do número atômico</label>
                    <select id="giroPosZ" value={config.posicaoNumero} onChange={(e) => atualizar({ posicaoNumero: e.target.value })} className={`${campoTexto} text-sm cursor-pointer`} style={estiloCampo}>
                      <option value="sobrescrito">Depois do símbolo, em cima (He²)</option>
                      <option value="subscrito-esquerda">Antes do símbolo, embaixo (₂He)</option>
                      <option value="nenhum">Não escrever o número</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="giroCasas" className="block text-xs font-bold text-slate-600 uppercase mb-1">Casas decimais</label>
                    <select id="giroCasas" value={config.casasMassa} onChange={(e) => setFormatoMassa({ casasMassa: e.target.value })} className={`${campoTexto} text-sm cursor-pointer`} style={estiloCampo} disabled={!config.elemento}>
                      <option value="todas">Todas (IUPAC)</option>
                      <option value="4">4 casas</option>
                      <option value="3">3 casas</option>
                      <option value="2">2 casas</option>
                      <option value="1">1 casa</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="giroSep" className="block text-xs font-bold text-slate-600 uppercase mb-1">Separador</label>
                    <select id="giroSep" value={config.separadorMassa} onChange={(e) => setFormatoMassa({ separadorMassa: e.target.value })} className={`${campoTexto} text-sm cursor-pointer`} style={estiloCampo} disabled={!config.elemento}>
                      <option value=".">Ponto (.)</option>
                      <option value=",">Vírgula (,)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-3">
                  <label htmlFor="giroFonte" className="block text-xs font-bold text-slate-600 uppercase mb-1">Fonte do texto</label>
                  <select id="giroFonte" value={config.fonte} onChange={(e) => atualizar({ fonte: e.target.value })} className={`${campoTexto} text-sm cursor-pointer`} style={estiloCampo}>
                    <option value="sans">Modern Sans-Serif (Padrão 3D)</option>
                    <option value="serif">Academic Serif Clássica</option>
                    <option value="mono">Technical Monospace</option>
                    <option value="arial">Arial Black</option>
                    <option value="helvetica">Helvetica</option>
                    <option value="verdana">Verdana</option>
                    <option value="tahoma">Tahoma</option>
                    <option value="comic">Comic Sans MS</option>
                    <option value="impact">Impact</option>
                  </select>
                </div>
              </fieldset>
            </div>

            {/* Desenho ao vivo */}
            <div className="md:w-[300px] p-3 rounded-lg border border-slate-200 bg-white shadow-sm">
              <p className="text-xs font-bold text-slate-600 uppercase mb-2 text-center">Vista de cima (atualiza na hora)</p>
              <EsquemaGiroscopio medidas={medidas} simbolo={simboloTela} massa={config.massa} cor={theme.corTexto} corSobre={theme.fundoCaixa} />
              <p className="text-xs text-slate-600 mt-2 text-center font-mono">{medidas.pecas.filter(p => p.tipo === 'anel').map(p => `${p.camada}${p.eletrons}`).join(' · ') || '—'}</p>
              <p className="text-xs text-slate-600 text-center">Diâmetro: <strong>{mm(medidas.diametroTotal)}</strong></p>
            </div>
          </div>

          {/* 3. Camadas */}
          <fieldset className="pt-4 border-t border-slate-200">
            <legend className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">3. Distribuição eletrônica (um anel por camada)</legend>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm space-y-4">
              <ConfigSlider label="Número de camadas" value={config.numCamadas} min="1" max="7" step="1" unit="" unidadeFalada="camadas" onChange={(e) => atualizar({ numCamadas: parseInt(e.target.value, 10) })} cor={theme.corTexto} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                {CAMADAS.slice(0, config.numCamadas).map((camada, i) => (
                  <ConfigSlider
                    key={camada}
                    label={`Camada ${camada} (${i + 1}) — máx. ${MAX_ELETRONS_CAMADA[i]}`}
                    value={config.camadas[i]} min="0" max={String(MAX_ELETRONS_CAMADA[i])} step="1"
                    unit="e⁻" unidadeFalada="elétrons"
                    onChange={(e) => setEletrons(i, parseInt(e.target.value, 10))}
                    cor={config.camadas[i] === 0 ? '#64748b' : theme.corTexto}
                  />
                ))}
              </div>
              <div className="text-xs sm:text-sm text-slate-700 space-y-1" aria-live="polite">
                <p><strong>Total: {totalEletrons} elétron{totalEletrons === 1 ? '' : 's'}</strong> em {medidas.pecas.length - 1} anel{medidas.pecas.length - 1 === 1 ? '' : 'éis'}. Camada com 0 elétron não gera anel.</p>
                {carga !== null && carga !== 0 && (
                  <p className="text-amber-800">Com Z = {z} e {totalEletrons} elétrons, o modelo representa um <strong>{carga > 0 ? 'cátion' : 'ânion'} de carga {carga > 0 ? '+' : '−'}{Math.abs(carga)}</strong> (no átomo neutro, elétrons = Z).</p>
                )}
              </div>
            </div>
          </fieldset>

          {/* 4. Furo de chaveiro */}
          <fieldset className="pt-4 border-t border-slate-200">
            <legend className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">4. Chaveiro (opcional)</legend>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm space-y-4">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <input type="checkbox" checked={config.furoChaveiro} onChange={(e) => atualizar({ furoChaveiro: e.target.checked })} className="w-5 h-5 rounded cursor-pointer flex-shrink-0" style={{ accentColor: theme.corTexto }} />
                Adicionar furo para chaveiro
              </label>
              <p className="text-xs sm:text-sm text-slate-700">Um túnel curvo de {mm(DIAMETRO_FURO_CHAVEIRO)} de diâmetro na borda do último anel, acima do símbolo, com duas bocas para passar a argolinha de metal da corrente. Não atrapalha o giro.</p>
              {medidas.furoChaveiro?.alargou && (
                <p className="text-xs sm:text-sm text-slate-700" role="status">Para o furo caber com paredes firmes, o último anel ficou com {mm(medidas.pecas.at(-1).raioExterno - medidas.pecas.at(-1).raioInterno)} de largura.</p>
              )}
            </div>
          </fieldset>

          {/* 5. Medidas (minimizável) */}
          <div className="pt-4 border-t border-slate-200">
            <button type="button" onClick={() => setMostrarMedidas(!mostrarMedidas)} aria-expanded={mostrarMedidas} className="flex items-center text-sm font-semibold hover:opacity-80 transition-opacity uppercase tracking-wide mb-3" style={{ color: theme.corTexto }}>
              <Sliders className="w-4 h-4 mr-2" /> 5. Medidas da peça {mostrarMedidas ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </button>
            {mostrarMedidas && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm animate-fadeIn">
                <ConfigSlider label="Raio do núcleo" value={config.raioNucleo} min="8.0" max="30.0" step="0.5" unit="mm" onChange={setNumero('raioNucleo')} cor={theme.corTexto} />
                <ConfigSlider label="Largura dos anéis" value={config.larguraAnel} min="3.0" max="10.0" step="0.1" unit="mm" onChange={setNumero('larguraAnel')} cor={theme.corTexto} />
                <ConfigSlider label="Espessura (altura)" value={config.espessura} min="5.0" max="15.0" step="0.1" unit="mm" onChange={setNumero('espessura')} cor={theme.corTexto} />
                <ConfigSlider label="Folga entre anéis" value={config.folga} min="0.2" max="1.2" step="0.05" unit="mm" onChange={setNumero('folga')} cor={theme.corTexto} />
                <ConfigSlider label="Diâmetro do elétron" value={config.diametroEletron} min="1.0" max="6.0" step="0.1" unit="mm" onChange={setNumero('diametroEletron')} cor={theme.corTexto} />
                <ConfigSlider label="Relevo do texto" value={config.espessuraTexto} min="0.0" max="2.0" step="0.1" unit="mm" onChange={setNumero('espessuraTexto')} cor={theme.corTexto} />
                <ConfigSlider label="Tamanho do símbolo" value={config.tamanhoSimbolo} min="2.0" max="20.0" step="0.1" unit="mm" onChange={setNumero('tamanhoSimbolo')} cor={theme.corTexto} />
                <ConfigSlider label="Tamanho da massa" value={config.tamanhoMassa} min="1.5" max="10.0" step="0.1" unit="mm" onChange={setNumero('tamanhoMassa')} cor={theme.corTexto} />
                <div className="flex items-end">
                  <button type="button" onClick={() => atualizar({ ...PADROES_GIROSCOPIO })} className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded border border-slate-300 bg-white hover:bg-slate-100 text-slate-700">
                    <RotateCcw className="w-3.5 h-3.5" /> Medidas padrão
                  </button>
                </div>
              </div>
            )}
            <div className="mt-3 p-3 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm text-slate-700 space-y-1" aria-live="polite">
              <p><strong>Peça final:</strong> {mm(medidas.diametroTotal)} de diâmetro × {mm(medidas.espessura + (config.espessuraTexto || 0))} de altura (com o relevo).</p>
              <p className="text-slate-600">Imprime deitada, sem suporte. Os pinos cônicos e a folga de {mm(medidas.folga)} deixam cada anel girar livre depois de impresso; se algum anel sair preso, gire com cuidado para soltar ou aumente a folga.</p>
              {medidas.erros.map((erro) => (
                <p key={erro} role="alert" className="font-semibold text-red-800">{erro}</p>
              ))}
            </div>
          </div>

          {avisoTexto && (
            <p role="status" className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3">{avisoTexto}</p>
          )}
          {erroMensagem && (
            <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-lg p-3">{erroMensagem}</p>
          )}

          <div className="pt-2">
            <button
              type="submit" disabled={gerando || medidas.erros.length > 0}
              className={`w-full py-4 text-white font-bold text-lg rounded-lg shadow-md transition-all flex items-center justify-center space-x-2 ${gerando || medidas.erros.length > 0 ? 'bg-slate-500 cursor-not-allowed' : 'hover:opacity-95'}`}
              style={!gerando && medidas.erros.length === 0 ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : {}}
            >
              <Atom className={`w-6 h-6 ${gerando ? 'animate-spin' : ''}`} />
              <span>{gerando ? 'Gerando…' : `Visualizar STL (${simboloTela || 'giroscópio'})`}</span>
            </button>
          </div>
          <GerandoModelo gerando={gerando} onCancelar={cancelar} texto="Gerando o giroscópio…" />
        </form>
      </div>

      {stlUrl && (
        <div className="p-6 rounded-xl shadow-sm transition-colors duration-500 flex flex-col fade-in" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-lg font-bold text-slate-800 flex items-center"><Box className="w-5 h-5 mr-2 text-slate-600" />Pré-visualização 3D</h2>
              <button type="button" onClick={() => setMostrarDimensoes(!mostrarDimensoes)} aria-pressed={mostrarDimensoes} className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold border border-slate-200 transition-colors">
                {mostrarDimensoes ? <><EyeOff className="w-3.5 h-3.5" /> Ocultar Dimensões</> : <><Eye className="w-3.5 h-3.5" /> Mostrar Dimensões</>}
              </button>
              <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-300">
                <Palette className="w-4 h-4 text-slate-600" />
                <span className="text-xs font-semibold text-slate-700 hidden sm:inline">Cor (RGB):</span>
                <SeletorCor rotulo="Cor do giroscópio na pré-visualização" titulo="Mudar cor do giroscópio livremente" cor={corModelo} onChange={setCorModelo} className="w-6 h-6" />
              </div>
              <SwitchPecaColorida colorida={pecaColorida} onChange={setPecaColorida} corPeca={corModelo} corDetalhes={corDetalhes} />
            </div>
            <BotaoBaixarSTL theme={theme} desatualizado={desatualizado} onBaixar={handleDownload} onBaixarColorido={handleDownloadColorido} onGerarDeNovo={gerar} gerando={gerando} />
          </div>

          <Visualizador3D
            url={stlUrl}
            cor={corModelo}
            partes={pecaColorida ? partes : null}
            giro={giro}
            corDetalhes={corDetalhes}
            dimensions={dimensoes}
            onDimensionsParsed={setDimensoes}
            mostrarDimensoes={mostrarDimensoes}
            onToggleDimensoes={() => setMostrarDimensoes(!mostrarDimensoes)}
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
            height={450}
            cameraPosition={[0, 90, 90]}
            helpText="Gire a peça para ver os anéis, os elétrons e os pinos • 2 cliques para ocultar dimensões XYZ"
          />
          <AvisoTamanhoMesa medidas={medidasModelo} dica="Diminua o raio do núcleo, a largura dos anéis ou o número de camadas." />
        </div>
      )}
    </div>
  );
};

export default GiroscopiosTab;
