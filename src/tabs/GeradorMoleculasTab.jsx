import { Fragment, Suspense, lazy, useState } from 'react';
import { Atom, Box, ChevronDown, ChevronUp, Eraser, Eye, EyeOff, Hammer, Info, Palette, Redo2, RotateCcw, Ruler, Sliders, Trash2, Undo2, Wand2 } from 'lucide-react';
import { PainelAba, CabecalhoAba, DestaqueAba, TEXTO_ABA } from '../components/common/PainelAba';
import ConfigSlider from '../components/common/ConfigSlider';
import Visualizador3D from '../components/common/Visualizador3D';
import AvisoTamanhoMesa from '../components/common/AvisoTamanhoMesa';
import GerandoModelo from '../components/common/GerandoModelo';
import SeletorCor from '../components/common/SeletorCor';
import BotaoBaixarSTL from '../components/common/BotaoBaixarSTL';
import SwitchPecaColorida from '../components/common/SwitchPecaColorida';
import TabelaPeriodica from '../components/moleculas/TabelaPeriodica';
import PainelAtomos from '../components/moleculas/PainelAtomos';
import EstudoMolecula from '../components/moleculas/EstudoMolecula';
import BuscaMolecula from '../components/moleculas/BuscaMolecula';
import PainelMedida from '../components/moleculas/PainelMedida';
import ContextoHistorico from '../components/moleculas/ContextoHistorico';
import { corDosDetalhes } from '../gerador3d/cores';
import { useMoleculaContexto } from '../context/FerramentasContext';
import { elemento } from '../moleculas/elementos';
import { valenciasExcedidas } from '../moleculas/quimica';
import { GRUPOS, MODELOS } from '../moleculas/listaModelos';
import { PADROES_MOLECULA, medidasPrevistas } from '../moleculas/tracado';

// O Three.js só é baixado por quem abre esta página.
const EditorMolecula3D = lazy(() => import('../components/moleculas/EditorMolecula3D'));

// Mais alto no celular, onde a página é reduzida (src/utils/janelaCelular.js).
const ALTURA_EDITOR = 'h-[460px] max-md:h-[640px]';
const COMUNS = [1, 6, 7, 8, 9, 15, 16, 17, 35, 53];
const FERRAMENTAS = [
  { id: 'montar', nome: 'Montar', Icone: Hammer },
  { id: 'ajustar', nome: 'Ajustar', Icone: Ruler },
  { id: 'apagar', nome: 'Apagar', Icone: Eraser }
];
const inteiro = (n) => String(Math.round(n));
const gramas = (n) => `${n.toFixed(2).replace('.', ',')} g/mol`;
const mm = (n) => `${n.toFixed(1).replace('.', ',')} mm`;
const classeBotao = 'flex items-center justify-center gap-1.5 px-3 py-2 text-sm max-md:text-base max-md:py-3 font-semibold rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed';

const GeradorMoleculasTab = ({ theme, corPrincipal, setCorPrincipal, autoRotate, setAutoRotate }) => {
  const molecula = useMoleculaContexto();
  const {
    mol, nomes, resumo, modo, setModo, zAtual, setZAtual, selecao, setSelecao, podeDesfazer, podeRefazer, desfazer, refazer,
    adicionarHidrogenios, arrumarGeometria, arrumarTudo, abrirModelo, limpar, modeloAberto, enquadrar, mostrarSimbolos, setMostrarSimbolos,
    config, atualizarConfig, mostrarMedidas, setMostrarMedidas, mensagem, erro, gerar, cancelar, gerando,
    stlUrl, partes, medidasModelo, desatualizado, baixar, baixarColorido,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes, pecaColorida, setPecaColorida, corModelo, setCorModelo
  } = molecula;
  const [tabelaAberta, setTabelaAberta] = useState(false);

  const vazia = mol.atomos.length === 0;
  const atual = elemento(zAtual);
  const excedidas = valenciasExcedidas(mol);
  const elementosDaPeca = [...new Set(mol.atomos.map(a => a.z))].sort((a, b) => b - a).map(elemento);
  const previstas = medidasPrevistas(mol, config);
  const corDetalhes = corDosDetalhes(corModelo);
  const nomeArquivo = `Molecula_${resumo.formulaSimples || 'vazia'}`;
  const numero = (campo) => (e) => atualizarConfig({ [campo]: parseFloat(e.target.value) });
  const estiloCaixa = { backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` };
  const cheio = { backgroundColor: theme.corSolida, color: theme.textoSolido, borderColor: theme.corTexto };
  const rotuloSecao = 'block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide';

  const dica = {
    montar: <><strong>Montar com {atual.simbolo}:</strong> toque no vazio para colocar um átomo; arraste a partir de um átomo para ligar outro; toque em uma ligação para trocar entre simples, dupla e tripla; toque em um átomo diferente para trocá-lo por {atual.simbolo}.</>,
    ajustar: <><strong>Ajustar:</strong> toque nos átomos na ordem da medida ou arraste um átomo.</>,
    apagar: <><strong>Apagar:</strong> toque em um átomo ou em uma ligação.</>
  }[modo];

  return (
    <div id="painel-moleculas" className="space-y-6 fade-in">
      <p role="status" aria-live="polite" className="sr-only">{mensagem}</p>

      <PainelAba theme={theme}>
        <CabecalhoAba
          theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
          titulo="Gerador de Moléculas"
          subtitulo="Monte a sua molécula em 3D, átomo a átomo, e baixe o modelo para imprimir."
        />
        <p className={TEXTO_ABA}>
          Escolha um elemento, coloque os átomos e faça as ligações. Com um clique, o site completa os <strong>hidrogênios</strong> e corrige a <strong>geometria</strong>, com os ângulos e os comprimentos de ligação usuais. Depois, gere a peça em <strong>uma cor</strong> (STL) ou <strong>colorida</strong>, com uma cor para cada elemento (3MF).
        </p>
      </PainelAba>

      <div className="p-6 rounded-xl shadow-sm transition-colors duration-500 space-y-6" style={estiloCaixa}>
        <section aria-labelledby="molTitulo1">
          <h2 id="molTitulo1" className={rotuloSecao}>1. Escolha o elemento</h2>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Elementos mais usados">
            {(COMUNS.includes(zAtual) ? COMUNS : [...COMUNS, zAtual]).map(z => {
              const e = elemento(z);
              return (
                <button key={z} type="button" onClick={() => setZAtual(z)} aria-pressed={z === zAtual} aria-label={`${e.simbolo}, ${e.nome}`} title={e.nome}
                  className={`w-12 h-12 rounded-full text-lg font-bold border-2 border-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${z === zAtual ? 'ring-4 ring-offset-2 ring-slate-900' : 'hover:brightness-90'}`}
                  style={{ backgroundColor: e.cor, color: corDosDetalhes(e.cor) }}>
                  {e.simbolo}
                </button>
              );
            })}
            <button type="button" onClick={() => setTabelaAberta(!tabelaAberta)} aria-expanded={tabelaAberta} className={`${classeBotao} h-12 ml-1`}>
              Tabela periódica {tabelaAberta ? <ChevronUp className="w-4 h-4" aria-hidden="true" /> : <ChevronDown className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
          <p className="mt-3 text-sm text-slate-700">Elemento em uso: <strong>{atual.nome} ({atual.simbolo})</strong></p>
          {tabelaAberta && <div className="mt-3 p-3 rounded-lg border border-slate-200 bg-slate-50"><TabelaPeriodica atual={zAtual} onEscolher={(z) => { setZAtual(z); setTabelaAberta(false); }} /></div>}
        </section>

        <section aria-labelledby="molTitulo2" className="pt-4 border-t border-slate-200 space-y-3">
          <h2 id="molTitulo2" className={rotuloSecao}>2. Monte a molécula</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <BuscaMolecula onEscolher={abrirModelo} theme={theme} />
            <div className="min-w-0">
              <label htmlFor="molModelo" className="block text-sm max-md:text-base font-semibold text-slate-700 mb-1">Ou escolha na lista</label>
              <select id="molModelo" value="" onChange={(e) => abrirModelo(e.target.value)} className="w-full px-3 py-2 max-md:py-3 text-base rounded-md border border-slate-400 bg-white text-slate-800 cursor-pointer">
                <option value="" disabled>Moléculas prontas ({MODELOS.length})…</option>
                {GRUPOS.map(g => <optgroup key={g} label={g}>{MODELOS.filter(m => m.grupos.includes(g)).map(m => <option key={m.id} value={m.id}>{m.nome}</option>)}</optgroup>)}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={classeBotao} onClick={limpar} disabled={vazia}><Trash2 className="w-4 h-4" aria-hidden="true" /> Limpar</button>
            <button type="button" className={classeBotao} onClick={desfazer} disabled={!podeDesfazer}><Undo2 className="w-4 h-4" aria-hidden="true" /> Desfazer</button>
            <button type="button" className={classeBotao} onClick={refazer} disabled={!podeRefazer}><Redo2 className="w-4 h-4" aria-hidden="true" /> Refazer</button>
            <button type="button" className={classeBotao} onClick={() => setMostrarSimbolos(!mostrarSimbolos)} aria-pressed={mostrarSimbolos}>
              {mostrarSimbolos ? <Eye className="w-4 h-4" aria-hidden="true" /> : <EyeOff className="w-4 h-4" aria-hidden="true" />} Símbolos
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Ferramenta">
            {FERRAMENTAS.map(({ id, nome, Icone }) => (
              <button key={id} type="button" onClick={() => setModo(id)} aria-pressed={modo === id}
                className="flex items-center justify-center gap-2 py-3 rounded-lg border-2 font-bold text-slate-700 border-slate-300 bg-white"
                style={modo === id ? cheio : undefined}>
                <Icone className="w-5 h-5" aria-hidden="true" /> {nome}
              </button>
            ))}
          </div>
          <p className="text-sm max-md:text-base text-slate-700">{dica} Arraste no vazio para girar; roda do mouse ou dois dedos para aproximar.</p>

          <Suspense fallback={<div className={`rounded-lg flex items-center justify-center bg-slate-100 text-slate-700 text-sm border border-slate-300 ${ALTURA_EDITOR}`}>Carregando o editor 3D…</div>}>
            <EditorMolecula3D
              mol={mol} modo={modo} zAtual={zAtual} selecao={selecao} config={config} mostrarSimbolos={mostrarSimbolos} enquadrar={enquadrar} className={ALTURA_EDITOR}
              onTocarAtomo={molecula.tocarAtomo} onTocarLigacao={molecula.tocarLigacao} onTocarVazio={molecula.tocarVazio}
              onLigarNovo={molecula.ligarNovo} onLigar={molecula.girarOrdem} onMover={molecula.moverAtomo}
              onApagar={molecula.apagarAtomo} onLimparSelecao={() => setSelecao([])}
            />
          </Suspense>

          <p className="text-sm sm:text-base text-slate-800" data-resumo-molecula>
            {vazia ? 'Molécula vazia.' : resumo.pedacos > 1 ? (
              <>Total: {mol.atomos.length} átomos {resumo.moleculas.map(m => <Fragment key={m.formula}>• <strong>{m.formula}</strong>: Massa Molar {gramas(m.massa)} </Fragment>)}• <strong>Massa Molar Total</strong> {gramas(resumo.massa)}</>
            ) : <><strong className="text-lg">{resumo.formula}</strong> · {mol.atomos.length} {mol.atomos.length === 1 ? 'átomo' : 'átomos'} · massa molar {gramas(resumo.massa)}</>}
          </p>

          {modeloAberto && (
            <ContextoHistorico id={modeloAberto} nome={MODELOS.find(m => m.id === modeloAberto)?.nome} theme={theme} />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="group" aria-label="Arrumar a molécula">
            <button type="button" className={`${classeBotao} py-3 border-2`} style={vazia ? undefined : cheio} onClick={arrumarTudo} disabled={vazia}><Wand2 className="w-5 h-5" aria-hidden="true" /> Arrumar tudo</button>
            <button type="button" className={`${classeBotao} py-3`} onClick={adicionarHidrogenios} disabled={vazia}>Só adicionar hidrogênios</button>
            <button type="button" className={`${classeBotao} py-3`} onClick={arrumarGeometria} disabled={mol.atomos.length < 2}>Só arrumar a geometria</button>
          </div>

          {erro && <p role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-lg p-3">{erro}</p>}
          {excedidas.length > 0 && (
            <p role="status" className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3">
              Mais ligações do que o usual: {excedidas.map(v => `${nomes.get(v.id)} tem ${v.ordens} (o máximo é ${v.maximo})`).join('; ')}. Confira as ligações ou a carga.
            </p>
          )}
          {modo === 'ajustar' && <div className="p-4 rounded-lg border border-slate-200 bg-slate-50"><PainelMedida molecula={molecula} theme={theme} /></div>}
        </section>

        <section aria-labelledby="molTitulo3" className="pt-4 border-t border-slate-200">
          <h2 id="molTitulo3" className={rotuloSecao}>3. Átomos e ligações (sem arrastar)</h2>
          <PainelAtomos molecula={molecula} theme={theme} />
        </section>

        <section aria-labelledby="molTitulo4" className="pt-4 border-t border-slate-200">
          <h2 id="molTitulo4" className={rotuloSecao}>4. Estude a molécula</h2>
          <EstudoMolecula mol={mol} nomes={nomes} theme={theme} />
        </section>

        <form onSubmit={gerar} className="pt-4 border-t border-slate-200 space-y-4">
          <h2 className={rotuloSecao}>5. Peça para impressão</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="group" aria-label="Tipo de modelo">
            {[['varetas', 'Bolas e varetas'], ['cheio', 'Espaço preenchido']].map(([id, nome]) => (
              <button key={id} type="button" onClick={() => atualizarConfig({ estilo: id })} aria-pressed={config.estilo === id}
                className="py-2.5 rounded-lg border-2 font-semibold text-slate-700 border-slate-300 bg-white" style={config.estilo === id ? cheio : undefined}>{nome}</button>
            ))}
          </div>

          <div>
            <button type="button" onClick={() => setMostrarMedidas(!mostrarMedidas)} aria-expanded={mostrarMedidas} className="flex items-center text-sm font-semibold hover:opacity-80 transition-opacity uppercase tracking-wide mb-3" style={{ color: theme.corTexto }}>
              <Sliders className="w-4 h-4 mr-2" aria-hidden="true" /> Medidas da peça {mostrarMedidas ? <ChevronUp className="w-4 h-4 ml-1" aria-hidden="true" /> : <ChevronDown className="w-4 h-4 ml-1" aria-hidden="true" />}
            </button>
            {mostrarMedidas && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200 shadow-sm animate-fadeIn">
                {config.estilo === 'varetas' && <ConfigSlider label="Comprimento das ligações" value={config.comprimento} min="80" max="250" step="5" unit="%" unidadeFalada="por cento" onChange={numero('comprimento')} cor={theme.corTexto} />}
                {config.estilo === 'varetas' && <ConfigSlider label="Espessura das ligações" value={config.vareta} min="50" max="180" step="5" unit="%" unidadeFalada="por cento" onChange={numero('vareta')} cor={theme.corTexto} />}
                <ConfigSlider label="Escala da peça (mm para cada Å)" value={config.escala} min="6" max="40" step="0.5" unit="mm" onChange={numero('escala')} cor={theme.corTexto} />
                <ConfigSlider label="Tamanho dos átomos" value={config.tamanhoAtomo} min="70" max="160" step="5" unit="%" unidadeFalada="por cento" onChange={numero('tamanhoAtomo')} cor={theme.corTexto} />
                <ConfigSlider label="Base plana (corte embaixo)" value={config.basePlana} min="0" max="3" step="0.1" unit="mm" onChange={numero('basePlana')} cor={theme.corTexto} />
                <div className="flex items-end">
                  <button type="button" onClick={() => atualizarConfig({ ...PADROES_MOLECULA, estilo: config.estilo })} className={`${classeBotao} w-full`}><RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Medidas padrão</button>
                </div>
              </div>
            )}
            {previstas && (
              <p className="mt-3 text-sm max-md:text-base text-slate-700" data-medidas-previstas>
                <strong>Tamanho da peça:</strong> cerca de {inteiro(previstas.x)} × {inteiro(previstas.y)} × {inteiro(previstas.z)} mm{previstas.ligacao && <>, com ligações simples de {mm(previstas.ligacao)} de espessura</>}. No editor, cada quadrado da mesa tem 1 cm.
              </p>
            )}
            {previstas?.ligacao < 2.5 && (
              <p role="status" className="mt-2 text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3">Ligações com menos de 2,5 mm podem quebrar na impressão ou no uso. Aumente a escala ou a espessura.</p>
            )}
          </div>

          {resumo.pedacos > 1 && (
            <p role="status" className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3">O desenho tem {resumo.pedacos} moléculas sem ligação entre si ({resumo.formula}). Elas saem soltas na impressão, no mesmo arquivo.</p>
          )}

          <button type="submit" disabled={gerando || vazia}
            className={`w-full py-4 text-white font-bold text-lg rounded-lg shadow-md transition-all flex items-center justify-center space-x-2 ${gerando || vazia ? 'bg-slate-500 cursor-not-allowed' : 'hover:opacity-95'}`}
            style={!gerando && !vazia ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : {}}>
            <Atom className={`w-6 h-6 ${gerando ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{gerando ? 'Gerando…' : `Visualizar STL${vazia ? '' : ` (${resumo.formula})`}`}</span>
          </button>
          <GerandoModelo gerando={gerando} onCancelar={cancelar} texto="Gerando a molécula…" />
        </form>
      </div>

      {stlUrl && (
        <div className="p-6 rounded-xl shadow-sm transition-colors duration-500 flex flex-col fade-in" style={estiloCaixa}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-lg font-bold text-slate-800 flex items-center"><Box className="w-5 h-5 mr-2 text-slate-600" aria-hidden="true" />Pré-visualização 3D</h2>
              <button type="button" onClick={() => setMostrarDimensoes(!mostrarDimensoes)} aria-pressed={mostrarDimensoes} className="flex items-center gap-1.5 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold border border-slate-200 transition-colors">
                {mostrarDimensoes ? <><EyeOff className="w-3.5 h-3.5" aria-hidden="true" /> Ocultar Dimensões</> : <><Eye className="w-3.5 h-3.5" aria-hidden="true" /> Mostrar Dimensões</>}
              </button>
              {!pecaColorida && (
                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-300">
                  <Palette className="w-4 h-4 text-slate-600" aria-hidden="true" />
                  <SeletorCor rotulo="Cor da molécula na pré-visualização" titulo="Mudar cor da molécula livremente" cor={corModelo} onChange={setCorModelo} className="w-6 h-6" />
                </div>
              )}
              <SwitchPecaColorida colorida={pecaColorida} onChange={setPecaColorida} corPeca={corModelo} corDetalhes={corDetalhes} />
            </div>
            <BotaoBaixarSTL theme={theme} desatualizado={desatualizado} onBaixar={() => baixar(`${nomeArquivo}.stl`)} onBaixarColorido={() => baixarColorido(`${nomeArquivo}_colorida.3mf`)} onGerarDeNovo={gerar} gerando={gerando} />
          </div>

          <Visualizador3D
            url={stlUrl} cor={corModelo} partes={pecaColorida ? partes : null} deitado
            dimensions={dimensoes} onDimensionsParsed={setDimensoes} mostrarDimensoes={mostrarDimensoes} onToggleDimensoes={() => setMostrarDimensoes(!mostrarDimensoes)}
            autoRotate={autoRotate} onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
            height={450} cameraPosition={[0, 90, 90]}
          />
          <AvisoTamanhoMesa medidas={medidasModelo} dica="Diminua a escala nas medidas da peça." />
          <DestaqueAba theme={theme} className="flex items-start gap-3 mt-4">
            <Info className="w-6 h-6 flex-shrink-0" style={{ color: theme.corTexto }} aria-hidden="true" />
            <div className="text-sm sm:text-base leading-relaxed space-y-1">
              <p><strong>Para imprimir:</strong> a molécula já sai deitada, com {mm(config.basePlana)} de base plana. Ligue os suportes em árvore no fatiador.</p>
              <p><strong>Colorida:</strong> o arquivo 3MF abre no Bambu Studio e no OrcaSlicer com um filamento para cada elemento ({elementosDaPeca.map(e => e.nome.toLowerCase()).join(', ')}). O STL não guarda cores.</p>
            </div>
          </DestaqueAba>
        </div>
      )}
    </div>
  );
};

export default GeradorMoleculasTab;
