import { useState } from 'react';
import { Box, Ruler, Info, Palette, Eye, EyeOff, Copy, Trash2, RotateCcw, Crosshair, Eraser, PenLine } from 'lucide-react';
import { PainelAba, CabecalhoAba, DestaqueAba, TEXTO_ABA } from '../../components/common/PainelAba';
import { corLegivelNaCaixa } from '../../data/theme';
import ConfigSlider from '../../components/common/ConfigSlider';
import Visualizador3D from '../../components/common/Visualizador3D';
import AvisoTamanhoMesa from '../../components/common/AvisoTamanhoMesa';
import GerandoModelo from '../../components/common/GerandoModelo';
import SeletorCor from '../../components/common/SeletorCor';
import BotaoBaixarSTL from '../../components/common/BotaoBaixarSTL';
import SwitchPecaColorida from '../../components/common/SwitchPecaColorida';
import { corDosDetalhes } from '../../gerador3d/cores';
import { useReguaContexto } from '../../context/FerramentasContext';
import QuadroRegua from '../../components/regua/QuadroRegua';
import { COR_X, COR_Y, mmTexto } from '../../components/regua/coresRegua';
import PaletaFormas from '../../components/regua/PaletaFormas';
import { LIMITES_REGUA, PADROES_REGUA, SUGESTOES_TRACO, TEXTO_VERSO_REGUA, foraDaArea, ajustarMeioCm } from '../../reguaLayout';
import { criarElementoForma, criarElementoImagem } from '../../hooks/useRegua';

const virgula = (n, casas = 1) => n.toFixed(casas).replace('.', ',');

/** Campo numérico em mm (aceita vírgula), aplicado ao sair do campo ou com Enter. */
const CampoMM = ({ id, rotulo, valor, onMudar, cor, min = 1, max = 300 }) => {
  const [rascunho, setRascunho] = useState(null);
  const confirmar = () => {
    if (rascunho === null) return;
    const n = parseFloat(rascunho.replace(',', '.'));
    if (Number.isFinite(n)) onMudar(Math.min(max, Math.max(min, Math.round(n * 100) / 100)));
    setRascunho(null);
  };
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold uppercase mb-1" style={{ color: cor || '#475569' }}>{rotulo}</label>
      <div className="flex items-center rounded-lg border-2 bg-white px-2" style={{ borderColor: cor || '#cbd5e1' }}>
        <input
          id={id} type="text" inputMode="decimal"
          value={rascunho ?? String(valor).replace('.', ',')}
          onChange={(e) => setRascunho(e.target.value)}
          onBlur={confirmar}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); confirmar(); } if (e.key === 'Escape') setRascunho(null); }}
          className="w-full py-1.5 font-mono font-bold outline-none bg-transparent"
          style={{ color: cor || '#0f172a' }}
        />
        <span className="text-xs text-slate-600" aria-hidden="true">mm</span>
      </div>
    </div>
  );
};

const ReguasQuimicasTab = ({ theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate }) => {
  const regua = useReguaContexto();
  const {
    config, corModelo, setCorModelo, atualizar, setTraco, medidas,
    elementos, selecionadoId, setSelecionadoId,
    adicionarElemento, atualizarElemento, removerElemento, duplicarElemento, limparQuadro, restaurarExemplo,
    imagens, adicionarImagem, removerImagem,
    stlUrl, gerando, gerar, cancelar, medidasModelo, desatualizado, baixar,
    baixarColorido, partes, pecaColorida, setPecaColorida,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes,
    statusMensagem, erroMensagem
  } = regua;

  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState('');

  const { area } = medidas;
  const centro = { x: area.x + area.largura / 2, y: area.y + area.altura / 2 };
  const selecionado = elementos.find(el => el.id === selecionadoId) || null;
  const foraDeArea = elementos.filter(el => foraDaArea(el, area));

  const adicionarItem = (item, x = centro.x, y = centro.y) => {
    if (item.tipo === 'forma') adicionarElemento(criarElementoForma(item.id, x, y, config.tracoCaneta));
    else {
      const img = imagens.find(i => i.id === item.id);
      if (img) adicionarElemento(criarElementoImagem(img, x, y, Math.min(20, Math.max(area.altura * 0.6, 4) * img.proporcao)));
    }
  };

  const enviarImagem = async (arquivo, inverter) => {
    setEnviando(true); setErroEnvio('');
    try {
      const { processarImagemEnviada } = await import('../../utils/silhueta');
      const silhueta = await processarImagemEnviada(arquivo, { inverter });
      const nome = (arquivo.name || 'Imagem').replace(/\.[^.]+$/, '').slice(0, 40);
      const img = adicionarImagem({ ...silhueta, nome });
      // A imagem recém-criada ainda não está no estado: adiciona direto.
      adicionarElemento(criarElementoImagem(img, centro.x, centro.y, Math.min(20, Math.max(area.altura * 0.6, 4) * img.proporcao)));
      return true;
    } catch (error) {
      setErroEnvio(error && error.name === 'ErroSilhueta' ? error.message : 'Não foi possível usar essa imagem.');
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const mudarTamanho = (campo, valor) => {
    if (!selecionado) return;
    if (selecionado.proporcional) {
      const fator = valor / selecionado[campo];
      atualizarElemento(selecionado.id, { w: Math.round(selecionado.w * fator * 100) / 100, h: Math.round(selecionado.h * fator * 100) / 100 });
    } else {
      atualizarElemento(selecionado.id, { [campo]: valor });
    }
  };

  const setCm = (campo) => (e) => atualizar({ [campo]: ajustarMeioCm(e.target.value, LIMITES_REGUA[campo]) });
  const setNumero = (campo) => (e) => atualizar({ [campo]: parseFloat(e.target.value) });
  const lim = LIMITES_REGUA;

  const nomeArquivo = `Regua_${virgula(medidas.L / 10)}x${virgula(medidas.W / 10)}cm`.replace(/,/g, '-');
  const corDetalhes = corDosDetalhes(corModelo);
  const handleDownload = () => baixar(`${nomeArquivo}.stl`);
  const handleDownloadColorido = () => baixarColorido(`${nomeArquivo}_colorido.3mf`, corModelo, corDetalhes);

  return (
    <div id="painel-reguas" className="space-y-6 fade-in min-w-0 max-w-full">
      <p role="status" aria-live="polite" className="sr-only">{statusMensagem}</p>

      <PainelAba theme={theme}>
        <CabecalhoAba
          theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
          titulo="Gerador Didático: Réguas Químicas"
          subtitulo="Régua estêncil com escala milimétrica para desenhar estruturas químicas e vidrarias."
        />
        <p className={TEXTO_ABA}>
          Monte uma <strong>régua estêncil</strong> para desenhar estruturas químicas, vidrarias e formas geométricas. A régua tem <strong>escala milimétrica gravada</strong> (como uma trena) e <strong>recortes vazados</strong> que atravessam a peça: é só passar a caneta ou o lápis por dentro. Arraste as formas prontas para o quadro, ou envie a sua própria silhueta em <strong>PNG, JPG ou SVG</strong>, e organize tudo do jeito que quiser.
        </p>
        <DestaqueAba theme={theme} className="flex items-center gap-3">
          <Info className="w-6 h-6 flex-shrink-0" style={{ color: theme.corTexto }} aria-hidden="true" />
          <span className="text-sm sm:text-base leading-relaxed text-justify">A régua já sai <strong>deitada</strong>, na posição certa para imprimir, sem suporte. No verso fica gravado em baixo-relevo <strong>&ldquo;{TEXTO_VERSO_REGUA}&rdquo;</strong>. Para destacar a escala, troque o filamento na altura das marcações (impressão em duas cores).</span>
        </DestaqueAba>
      </PainelAba>

      <div className="p-6 rounded-xl shadow-sm transition-colors duration-500" style={{ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` }}>
        <form onSubmit={gerar} className="space-y-6">

          {/* 1. Medidas */}
          <fieldset className="min-w-0">
            <legend className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">1. Medidas da régua</legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm">
              <ConfigSlider label="Comprimento (X)" value={config.comprimentoCm} min={String(lim.comprimentoCm.min)} max={String(lim.comprimentoCm.max)} step={String(lim.comprimentoCm.passo)} unit="cm" unidadeFalada="centímetros" onChange={setCm('comprimentoCm')} cor={corLegivelNaCaixa(theme, COR_X)} />
              <ConfigSlider label="Largura (Y)" value={config.larguraCm} min={String(lim.larguraCm.min)} max={String(lim.larguraCm.max)} step={String(lim.larguraCm.passo)} unit="cm" unidadeFalada="centímetros" onChange={setCm('larguraCm')} cor={corLegivelNaCaixa(theme, COR_Y)} />
              <ConfigSlider label="Espessura (Z)" value={config.espessura} min={String(lim.espessura.min)} max={String(lim.espessura.max)} step={String(lim.espessura.passo)} unit="mm" onChange={setNumero('espessura')} cor={corLegivelNaCaixa(theme, '#2563eb')} />
              <div className="sm:col-span-3 flex flex-wrap gap-x-6 gap-y-2 pt-2 border-t border-slate-200">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={config.escalaSuperior} onChange={(e) => atualizar({ escalaSuperior: e.target.checked })} className="w-4 h-4" /> Escala na borda de cima
                </label>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={config.escalaInferior} onChange={(e) => atualizar({ escalaInferior: e.target.checked })} className="w-4 h-4" /> Escala na borda de baixo (lê-se virando a régua)
                </label>
              </div>
              <p className="sm:col-span-3 text-xs text-slate-600">Comprimento e largura andam de <strong>0,5 em 0,5 cm</strong> (de 2 a 20 cm), para a escala sempre terminar num traço certo. A escala começa no zero a 5 mm da ponta: a régua base, de 9 cm, mede de 0 a 8 cm.</p>
            </div>
          </fieldset>

          {/* 2. Linhas */}
          <fieldset className="min-w-0 pt-4 border-t border-slate-200">
            <legend className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">2. Espessura das linhas</legend>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm space-y-4">
              <div>
                <ConfigSlider label="Largura dos traços vazados (cadeias, ligações, anel)" value={config.tracoCaneta} min={String(lim.tracoCaneta.min)} max={String(lim.tracoCaneta.max)} step={String(lim.tracoCaneta.passo)} unit="mm" onChange={(e) => setTraco(parseFloat(e.target.value))} cor={theme.corTexto} />
                <div className="flex flex-wrap gap-2 mt-2" aria-label="Sugestões por instrumento de escrita">
                  {SUGESTOES_TRACO.map(s => (
                    <button key={s.id} type="button" onClick={() => setTraco(s.valor)} aria-pressed={Math.abs(config.tracoCaneta - s.valor) < 0.01}
                      className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded border ${Math.abs(config.tracoCaneta - s.valor) < 0.01 ? 'text-white' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}
                      style={Math.abs(config.tracoCaneta - s.valor) < 0.01 ? { backgroundColor: theme.corSolida, color: theme.textoSolido, borderColor: theme.corSolida } : {}}>
                      <PenLine className="w-3.5 h-3.5" /> {s.rotulo} → {virgula(s.valor)} mm
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-600 mt-2">Fendas finas guiam bem canetas de 0,5 mm, mas a ponta de uma caneta de 1,0 mm ou de um lápis não entra. Aumente a largura para esses casos.</p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs font-bold text-slate-600 uppercase mb-2">Relevo das marcações da escala</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="radiogroup" aria-label="Relevo das marcações da escala">
                  {[
                    { valor: 'positivo', titulo: 'Positivo (alto-relevo)', texto: 'Faixa da escala rebaixada; traços, números e borda ficam em alto, na altura da régua (como o modelo base).' },
                    { valor: 'negativo', titulo: 'Negativo (baixo-relevo)', texto: 'Traços e números gravados para dentro da face de cima, com uma linha separando a escala.' }
                  ].map(op => {
                    const ativo = config.relevoEscala === op.valor;
                    return (
                      <label key={op.valor} className={`flex gap-2 p-3 rounded-lg border-2 cursor-pointer bg-white ${ativo ? '' : 'border-slate-200'}`} style={ativo ? { borderColor: theme.corTexto } : {}}>
                        <input type="radio" name="reguaRelevo" value={op.valor} checked={ativo} onChange={() => atualizar({ relevoEscala: op.valor })} className="mt-0.5 w-4 h-4" />
                        <span><span className="block text-sm font-bold text-slate-800">{op.titulo}</span><span className="block text-xs text-slate-600">{op.texto}</span></span>
                      </label>
                    );
                  })}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t border-slate-200">
                <ConfigSlider label="Largura das marcações" value={config.larguraMarca} min={String(lim.larguraMarca.min)} max={String(lim.larguraMarca.max)} step={String(lim.larguraMarca.passo)} unit="mm" onChange={setNumero('larguraMarca')} cor={theme.corTexto} />
                {config.relevoEscala === 'positivo' && (
                  <ConfigSlider label="Borda elevada" value={config.moldura} min={String(lim.moldura.min)} max={String(lim.moldura.max)} step={String(lim.moldura.passo)} unit="mm" onChange={setNumero('moldura')} cor={theme.corTexto} />
                )}
                <ConfigSlider label={config.relevoEscala === 'positivo' ? 'Rebaixo da faixa' : 'Profundidade da escala'} value={config.profundidadeMarca} min={String(lim.profundidadeMarca.min)} max={String(lim.profundidadeMarca.max)} step={String(lim.profundidadeMarca.passo)} unit="mm" onChange={setNumero('profundidadeMarca')} cor={theme.corTexto} />
                <ConfigSlider label="Profundidade do verso" value={config.profundidadeVerso} min={String(lim.profundidadeVerso.min)} max={String(lim.profundidadeVerso.max)} step={String(lim.profundidadeVerso.passo)} unit="mm" onChange={setNumero('profundidadeVerso')} cor={theme.corTexto} />
              </div>
              {(medidas.profundidadeMarca < Math.abs(config.profundidadeMarca) - 1e-6 || medidas.profundidadeVerso < Math.abs(config.profundidadeVerso) - 1e-6) && (
                <p className="text-xs font-semibold text-amber-900">Com {virgula(medidas.espessura)} mm de espessura, cada gravação vai até {virgula(medidas.profundidadeMarca, 2)} mm, para sobrar material entre a frente e o verso.</p>
              )}
              <button type="button" onClick={() => { atualizar({ ...PADROES_REGUA }); setTraco(PADROES_REGUA.tracoCaneta); }} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-white hover:bg-slate-100 text-slate-700">
                <RotateCcw className="w-3.5 h-3.5" /> Medidas da régua padrão
              </button>
            </div>
          </fieldset>

          {/* 3. Quadro 2D */}
          <fieldset className="min-w-0 pt-4 border-t border-slate-200">
            <legend className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">3. Quadro 2D: monte os recortes</legend>
            <div className="space-y-4">
              <PaletaFormas
                traco={config.tracoCaneta} imagens={imagens} cor={theme.corTexto} corSobre={theme.fundoCaixa}
                onAdicionar={(item) => adicionarItem(item)} onRemoverImagem={removerImagem}
                onEnviar={enviarImagem} enviando={enviando} erroEnvio={erroEnvio}
              />

              <QuadroRegua
                medidas={medidas} elementos={elementos} selecionadoId={selecionadoId}
                traco={config.tracoCaneta} corPlaca={corModelo}
                onSelecionar={setSelecionadoId} onAtualizar={atualizarElemento}
                onRemover={removerElemento} onSoltar={(item, x, y) => adicionarItem(item, x, y)}
              />
              <p className="text-xs text-slate-600">Arraste as formas da barra para o quadro (ou clique nelas). Clique numa forma do quadro para selecionar: aparecem o contorno pontilhado e as medidas <strong style={{ color: corLegivelNaCaixa(theme, COR_X) }}>X</strong> e <strong style={{ color: corLegivelNaCaixa(theme, COR_Y) }}>Y</strong>. Arraste para mover e puxe a bolinha do canto para mudar o tamanho. No teclado: Tab escolhe, setas movem (Shift + seta anda 5 mm), Delete apaga. O retângulo tracejado branco é a área útil, longe das escalas e das bordas.</p>

              {selecionado ? (
                <div className="p-4 rounded-lg border-2 bg-white space-y-3" style={{ borderColor: theme.corTexto }}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-800">Selecionado: {selecionado.nome}</p>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => atualizarElemento(selecionado.id, { x: Math.round(centro.x * 10) / 10, y: Math.round(centro.y * 10) / 10 })} className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded border border-slate-300 hover:bg-slate-50 text-slate-700"><Crosshair className="w-3.5 h-3.5" /> Centralizar</button>
                      <button type="button" onClick={() => duplicarElemento(selecionado.id)} className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded border border-slate-300 hover:bg-slate-50 text-slate-700"><Copy className="w-3.5 h-3.5" /> Duplicar</button>
                      <button type="button" onClick={() => removerElemento(selecionado.id)} className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded border border-red-300 hover:bg-red-50 text-red-800"><Trash2 className="w-3.5 h-3.5" /> Remover</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <CampoMM id="reguaElW" rotulo="X (largura)" valor={selecionado.w} onMudar={(v) => mudarTamanho('w', v)} cor={corLegivelNaCaixa(theme, COR_X)} />
                    <CampoMM id="reguaElH" rotulo="Y (altura)" valor={selecionado.h} onMudar={(v) => mudarTamanho('h', v)} cor={corLegivelNaCaixa(theme, COR_Y)} />
                    <CampoMM id="reguaElX" rotulo="Posição X (centro)" valor={selecionado.x} min={-50} max={250} onMudar={(v) => atualizarElemento(selecionado.id, { x: v })} />
                    <CampoMM id="reguaElY" rotulo="Posição Y (centro)" valor={selecionado.y} min={-50} max={250} onMudar={(v) => atualizarElemento(selecionado.id, { y: v })} />
                  </div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                    <input type="checkbox" checked={selecionado.proporcional} onChange={(e) => atualizarElemento(selecionado.id, { proporcional: e.target.checked })} className="w-4 h-4" /> Manter a proporção ao mudar o tamanho
                  </label>
                  <ConfigSlider label="Giro" value={selecionado.rot || 0} min="-180" max="180" step="5" unit="°" unidadeFalada="graus" onChange={(e) => atualizarElemento(selecionado.id, { rot: parseFloat(e.target.value) })} cor={theme.corTexto} />
                </div>
              ) : (
                <p className="text-xs text-slate-600 italic">Nenhuma forma selecionada.</p>
              )}

              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={restaurarExemplo} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-white hover:bg-slate-100 text-slate-700"><RotateCcw className="w-3.5 h-3.5" /> Voltar ao modelo base</button>
                <button type="button" onClick={limparQuadro} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-white hover:bg-slate-100 text-slate-700"><Eraser className="w-3.5 h-3.5" /> Limpar quadro</button>
              </div>

              <div className="p-3 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm text-slate-700 space-y-1" aria-live="polite">
                <p><strong>Régua final:</strong> {mmTexto(medidas.L)} (X) × {mmTexto(medidas.W)} (Y) × {mmTexto(medidas.espessura)} (Z), com {elementos.length} recorte{elementos.length === 1 ? '' : 's'}.</p>
                {foraDeArea.length > 0 && (
                  <p className="text-amber-900 font-semibold">Passa{foraDeArea.length > 1 ? 'm' : ''} da área útil: {foraDeArea.map(el => el.nome).join(', ')}. O recorte pode apagar parte da escala ou abrir a borda da régua.</p>
                )}
                {medidas.erros.map(erro => <p key={erro} role="alert" className="font-semibold text-red-800">{erro}</p>)}
              </div>
            </div>
          </fieldset>

          {erroMensagem && (
            <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-lg p-3">{erroMensagem}</p>
          )}

          <button
            type="submit" disabled={gerando || medidas.erros.length > 0}
            className={`w-full py-4 text-white font-bold text-lg rounded-lg shadow-md transition-all flex items-center justify-center space-x-2 ${gerando || medidas.erros.length > 0 ? 'bg-slate-500 cursor-not-allowed' : 'hover:opacity-95'}`}
            style={!gerando && medidas.erros.length === 0 ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : {}}
          >
            <Ruler className={`w-6 h-6 ${gerando ? 'animate-pulse' : ''}`} />
            <span>{gerando ? 'Gerando…' : 'Visualizar STL da régua'}</span>
          </button>
          <GerandoModelo gerando={gerando} onCancelar={cancelar} texto="Recortando as silhuetas e gravando a escala…" />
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
                <SeletorCor rotulo="Cor da régua na pré-visualização" titulo="Mudar cor da régua livremente" cor={corModelo} onChange={setCorModelo} className="w-6 h-6" />
              </div>
              <SwitchPecaColorida colorida={pecaColorida} onChange={setPecaColorida} corPeca={corModelo} corDetalhes={corDetalhes} />
            </div>
            <BotaoBaixarSTL theme={theme} desatualizado={desatualizado} onBaixar={handleDownload} onBaixarColorido={handleDownloadColorido} onGerarDeNovo={gerar} gerando={gerando} />
          </div>

          <Visualizador3D
            url={stlUrl}
            cor={corModelo}
            partes={pecaColorida ? partes : null}
            corDetalhes={corDetalhes}
            dimensions={dimensoes}
            onDimensionsParsed={setDimensoes}
            mostrarDimensoes={mostrarDimensoes}
            onToggleDimensoes={() => setMostrarDimensoes(!mostrarDimensoes)}
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
            height={450}
            cameraPosition={[0, 110, 70]}
            deitado
            helpText="A régua já está deitada, como vai para a impressora • 2 cliques para ocultar dimensões XYZ"
          />
          <AvisoTamanhoMesa medidas={medidasModelo} dica="Diminua o comprimento ou a largura da régua." />
        </div>
      )}
    </div>
  );
};

export default ReguasQuimicasTab;
