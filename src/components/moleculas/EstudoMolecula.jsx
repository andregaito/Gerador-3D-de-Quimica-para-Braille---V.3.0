import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Eye, EyeOff, FlipHorizontal2, Orbit, Pause, Play, Zap } from 'lucide-react';
import GerandoModelo from '../common/GerandoModelo';
import { cancelarEstudo, pedirEstudo } from '../../moleculas/estudo/cliente';
import { lugaresDasEtiquetas } from '../../moleculas/etiquetas';
import { cargasParciais } from '../../moleculas/polaridade';
import { moleculasDiferentes } from '../../moleculas/quimica';
import { distancia } from '../../moleculas/vetores';

const VisorEstudo = lazy(() => import('./VisorEstudo'));

const ALTURA = 'h-[440px] max-md:h-[600px]';
const ESTUDOS = [
  { id: 'orbitais', nome: 'Orbitais', Icone: Orbit, texto: 'Calculando os orbitais…' },
  { id: 'potencial', nome: 'Potencial eletrostático', Icone: Zap, texto: 'Calculando o potencial eletrostático…' },
  { id: 'vibracoes', nome: 'Vibrações', Icone: Activity, texto: 'Calculando as vibrações. Moléculas grandes podem levar mais de um minuto.' },
  { id: 'simetria', nome: 'Simetria', Icone: FlipHorizontal2, texto: 'Procurando as simetrias…' }
];
const FASES = ['#1d4ed8', '#f59e0b']; // azul e laranja: diferentes também no daltonismo
const CORES_SIMETRIA = ['#1d4ed8', '#b45309', '#0f766e', '#7e22ce', '#be123c', '#334155', '#15803d', '#0e7490'];
const EXTREMOS = [[190, 18, 60], [243, 244, 246], [29, 78, 216]]; // vermelho, claro, azul
const CORES_CARGA = ['#be123c', '#1d4ed8']; // δ⁻ e δ⁺

const METODOS = {
  mopac: (metodo) => `Cálculo aproximado, feito no seu aparelho com o MOPAC 7 (método ${metodo}), para uma molécula isolada e com a geometria relaxada.`,
  Hückel: () => 'Cálculo aproximado, feito no seu aparelho com o método de Hückel estendido, que serve para todos os elementos. Usa a geometria desenhada, e os valores são estimativas: vale mais comparar do que ler o número.',
  átomo: () => 'Átomo ou íon sozinho, com a configuração eletrônica do estado fundamental. Os orbitais e as energias são aproximados.',
  campo: () => 'Vibrações estimadas com um campo de força (molas entre os átomos), na geometria desenhada. As frequências são aproximadas.'
};
const numero = (n, casas = 0) => (Math.abs(n) < 0.5 * 10 ** -casas ? 0 : n).toFixed(casas).replace('-', '−').replace('.', ',');
const comSinal = (n, casas = 0) => (n > 0.5 * 10 ** -casas ? '+' : '') + numero(n, casas);
const ELETRONS = ['vazio', '1 elétron', '2 elétrons'];
const IGUAL = 40; // kJ/mol: diferença pequena demais para apontar um lado mais negativo
const semMovimento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const classeBotao = 'flex items-center justify-center gap-1.5 px-3 py-2 text-sm max-md:text-base max-md:py-3 font-semibold rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-700';

/** Cor do potencial entre `de` (vermelho) e `ate` (azul), com o meio claro. */
const corEntre = (de, ate) => (v) => {
  const t = Math.min(1, Math.max(0, (v - de) / (ate - de || 1))) * 2;
  const [a, b, f] = t < 1 ? [EXTREMOS[0], EXTREMOS[1], t] : [EXTREMOS[1], EXTREMOS[2], t - 1];
  return `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * f)).join(', ')})`;
};

const oQueFaz = ({ id, tipo, quantos }) => {
  const n = Number(id.slice(1));
  if (id === 'C∞') return 'qualquer giro em volta do eixo da molécula a deixa igual';
  if (tipo === 'eixo') return `girar ${numero(360 / n, 360 % n ? 1 : 0)}° em volta do eixo deixa a molécula igual`;
  if (tipo === 'improprio') return `girar ${numero(360 / n, 360 % n ? 1 : 0)}° e refletir no plano perpendicular ao eixo`;
  if (tipo === 'centro') return 'cada átomo tem um igual do outro lado do centro';
  return quantos === 1 ? 'o plano é um espelho: um lado é a imagem do outro' : 'cada plano é um espelho: um lado é a imagem do outro';
};
const NOMES_TIPO = { eixo: ['eixo', 'eixos'], improprio: ['eixo impróprio', 'eixos impróprios'], plano: ['plano de reflexão', 'planos de reflexão'], centro: ['centro de inversão', ''] };
const quantidade = ({ tipo, quantos }) => (quantos === Infinity ? `infinitos ${NOMES_TIPO[tipo][1]}, dois no desenho` : `${quantos} ${NOMES_TIPO[tipo][quantos === 1 ? 0 : 1]}`);

/** "D6h" como se escreve à mão: a primeira letra e o resto em índice. */
const Nome = ({ children: n }) => <>{n[0]}{n.length > 1 && <sub>{n.slice(1)}</sub>}</>;

/** Lista em que se escolhe um item: um só passo do Tab e setas para andar. */
const Lista = ({ nome, itens, escolhido, onEscolher, theme }) => {
  const caixa = useRef(null);
  // Ao abrir, a lista já mostra o item escolhido, sem rolar a página.
  useEffect(() => {
    const c = caixa.current; const item = c?.querySelector('input:checked')?.parentElement;
    if (item) c.scrollTop = item.offsetTop - c.clientHeight / 2 + item.clientHeight / 2;
  }, [itens]);
  return (
    <div ref={caixa} role="radiogroup" aria-label={nome} className="relative max-h-[320px] overflow-y-auto rounded-lg border border-slate-300 bg-white divide-y divide-slate-200">
      {itens.map(({ id, titulo, detalhe }) => (
        <label key={id} className="flex items-center gap-2 px-3 py-2 max-md:py-3 cursor-pointer text-sm max-md:text-base text-slate-700 hover:bg-slate-100 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-slate-900"
          style={id === escolhido ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : undefined}>
          <input type="radio" name={nome} checked={id === escolhido} onChange={() => onEscolher(id)} className="flex-shrink-0" />
          <span><strong className="whitespace-nowrap">{titulo}</strong> {detalhe}</span>
        </label>
      ))}
    </div>
  );
};

/** Guarda os resultados da molécula atual e pede ao worker o que falta. */
function useEstudo(mol, chave, tipo, opcao, espera) {
  const [estado, setEstado] = useState({ chave: null, dados: {}, erros: {} });
  const [tentativa, setTentativa] = useState(0);
  const item = opcao === undefined ? tipo : `${tipo} ${opcao}`;
  const atual = estado.chave === chave ? estado : { dados: {}, erros: {} };
  const pronto = atual.dados[item];
  const erro = atual.erros[item] ?? '';
  const parado = !!erro;
  useEffect(() => {
    if (!tipo || !mol || pronto || parado) return undefined;
    let vale = true; let pedido = false;
    const guardar = (mudar) => { if (vale) setEstado(e => mudar(e.chave === chave ? e : { chave, dados: {}, erros: {} })); };
    const relogio = setTimeout(() => {
      pedido = true;
      pedirEstudo(tipo, mol, opcao).then(
        r => guardar(e => ({ ...e, dados: { ...e.dados, [item]: r } })),
        (e) => { if (e.name === 'Cancelado') return; if (e.name !== 'ErroDeCalculo') console.error('Erro no estudo da molécula:', e); guardar(s => ({ ...s, erros: { ...s.erros, [item]: e.name === 'ErroDeCalculo' ? e.message : 'O cálculo não terminou. Tente de novo.' } })); }
      ).finally(() => { pedido = false; });
    }, espera);
    // Trocar de orbital aproveita o cálculo em andamento; trocar o resto o interrompe.
    return () => { vale = false; clearTimeout(relogio); if (pedido && tipo !== 'nuvem') cancelarEstudo(); };
    // `mol` muda junto com `chave`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave, tipo, opcao, pronto, parado, tentativa]);
  const limparErro = useCallback(() => { setEstado(e => ({ ...e, erros: {} })); setTentativa(t => t + 1); }, []);
  return { dados: pronto ?? null, erro, calculando: !!tipo && !!mol && !pronto && !parado, limparErro };
}

/**
 * Seção "Estude a molécula": orbitais, potencial eletrostático, vibrações e
 * simetria da molécula montada. Nada é calculado antes de o visitante escolher.
 */
const EstudoMolecula = ({ mol, nomes, theme }) => {
  const [estudo, setEstudo] = useState(null);
  const [qual, setQual] = useState(0);
  const [orbital, setOrbital] = useState(null);
  const [modo, setModo] = useState(0);
  const [tocando, setTocando] = useState(() => !semMovimento());
  const [setas, setSetas] = useState(semMovimento);
  const [visiveis, setVisiveis] = useState(null);
  const [comEtiquetas, setComEtiquetas] = useState(true);
  const [vez, setVez] = useState(0);

  const pecas = useMemo(() => moleculasDiferentes(mol), [mol]);
  const peca = pecas[Math.min(qual, pecas.length - 1)] ?? null;
  const chave = peca ? JSON.stringify(peca.mol) : '';
  // Outra molécula: volta às escolhas iniciais.
  const [chaveAntes, setChaveAntes] = useState(chave);
  if (chave !== chaveAntes) { setChaveAntes(chave); setOrbital(null); setModo(0); setVisiveis(null); setComEtiquetas(true); setVez(v => v + 1); }

  const principal = useEstudo(peca?.mol, chave, estudo, undefined, 400);
  const { dados } = principal;
  const orbitais = estudo === 'orbitais' ? dados : null;
  const homo = orbitais ? orbitais.ocupacao.reduce((m, o, i) => (o ? i : m), 0) : null;
  const k = orbital ?? homo;
  const nuvem = useEstudo(peca?.mol, chave, orbitais ? 'nuvem' : null, k ?? undefined, 60);

  const molecula = useMemo(() => (peca && dados?.posicoes ? { ...peca.mol, atomos: peca.mol.atomos.map((a, i) => ({ ...a, p: dados.posicoes[i] })) } : peca?.mol), [peca, dados]);
  const itensOrbitais = useMemo(() => orbitais?.energias.map((e, i) => {
    const o = orbitais.ocupacao[i];
    const apelido = o === 1 ? 'SOMO' : i === homo ? 'HOMO' : i === homo + 1 ? 'LUMO' : '';
    if (orbitais.nomes) return { id: i, titulo: `${orbitais.nomes[i]} · ${numero(e, 2)} eV`, detalhe: `· ${ELETRONS[o]}` };
    return { id: i, titulo: `${i + 1}. ${numero(e, 2)} eV`, detalhe: `${apelido ? `(${apelido}) ` : ''}· ${ELETRONS[o]}` };
  }).reverse(), [orbitais, homo]);
  const modos = estudo === 'vibracoes' ? dados?.modos : null;
  const itensModos = useMemo(() => modos?.map((m, i) => ({
    id: i, titulo: `${m.frequencia < 0 ? `${numero(-m.frequencia)}i` : numero(m.frequencia)} cm⁻¹`, detalhe: `· ${m.tipo} ${m.ligacoes.join(', ')}`
  })), [modos]);
  const potencial = useMemo(() => {
    if (estudo !== 'potencial' || !dados) return null;
    const { minimo, maximo } = dados;
    const lado = Math.max(Math.abs(minimo), Math.abs(maximo));
    const igual = maximo - minimo < IGUAL;
    const [de, ate] = igual ? [-Math.max(lado, 100), Math.max(lado, 100)] : minimo < 0 && maximo > 0 ? [-lado, lado] : [minimo, maximo];
    const perto = (extremo) => {
      const i = dados.valores.indexOf(extremo) * 3;
      const p = [dados.vertices[i], dados.vertices[i + 1], dados.vertices[i + 2]];
      return molecula.atomos.reduce((m, a) => (distancia(a.p, p) < distancia(m.p, p) ? a : m));
    };
    const parciais = cargasParciais(molecula, dados.cargas);
    const com = (sinal) => molecula.atomos.filter((_, i) => parciais[i] === sinal).map(a => nomes.get(a.id)).join(', ');
    return { malha: dados, igual, corDe: corEntre(de, ate), de, ate, parciais, lugares: lugaresDasEtiquetas(molecula, parciais, dados), coresDasCargas: CORES_CARGA, comNegativa: com(-1), comPositiva: com(1), negativo: nomes.get(perto(minimo).id), positivo: nomes.get(perto(maximo).id) };
  }, [estudo, dados, molecula, nomes]);
  const simetria = useMemo(() => (estudo === 'simetria' && dados ? { ...dados, elementos: dados.elementos.map((e, i) => ({ ...e, cor: CORES_SIMETRIA[i % CORES_SIMETRIA.length] })) } : null), [estudo, dados]);
  const mostrados = useMemo(() => visiveis ?? new Set(simetria?.elementos.slice(0, 1).map(e => e.id)), [visiveis, simetria]);
  const vibracao = modos?.length ? modos[Math.min(modo, modos.length - 1)] : null;

  const formula = peca?.nome ?? '';
  const descricao = !dados ? '' : {
    orbitais: () => `Orbital ${orbitais.nomes ? orbitais.nomes[k] : `${k + 1} de ${orbitais.energias.length}`} de ${formula}, com energia de ${numero(orbitais.energias[k], 2)} elétron-volts.`,
    potencial: () => `Potencial eletrostático de ${formula}. ${potencial.igual ? 'É quase igual em toda a volta.' : `Mais negativo perto de ${potencial.negativo} e mais positivo perto de ${potencial.positivo}.`}${potencial.comNegativa ? ` Carga parcial negativa em ${potencial.comNegativa}.` : ''}${potencial.comPositiva ? ` Carga parcial positiva em ${potencial.comPositiva}.` : ''}`,
    vibracoes: () => (vibracao ? `Vibração de ${numero(vibracao.frequencia)} centímetros recíprocos: ${vibracao.tipo} ${vibracao.ligacoes.join(', ')}.` : `${formula} não vibra.`),
    simetria: () => `Simetria de ${formula}: grupo ${simetria.grupo}.`
  }[estudo]();
  const alternar = (id) => setVisiveis(() => { const s = new Set(mostrados); if (!s.delete(id)) s.add(id); return s; });
  const etiquetavel = !!(potencial?.comNegativa || potencial?.comPositiva);
  const alternarEtiquetas = () => setComEtiquetas(!comEtiquetas);
  const calculando = principal.calculando || nuvem.calculando;
  const erro = principal.erro || nuvem.erro;
  const atual = ESTUDOS.find(e => e.id === estudo);

  return (
    <div className="space-y-4">
      <p className="text-sm max-md:text-base text-slate-700">Veja os orbitais moleculares, o potencial eletrostático, as vibrações e as simetrias da molécula que você montou.</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2" role="group" aria-label="O que estudar">
        {ESTUDOS.map(({ id, nome, Icone }) => (
          <button key={id} type="button" aria-pressed={estudo === id} disabled={!peca} onClick={() => { setEstudo(estudo === id ? null : id); setVez(v => v + 1); }}
            className="flex items-center justify-center gap-2 px-2 py-3 rounded-lg border-2 font-semibold text-slate-700 border-slate-300 bg-white disabled:opacity-50 disabled:cursor-not-allowed"
            style={estudo === id && peca ? { backgroundColor: theme.corSolida, color: theme.textoSolido, borderColor: theme.corTexto } : undefined}>
            <Icone className="w-5 h-5 flex-shrink-0" aria-hidden="true" /> {nome}
          </button>
        ))}
      </div>

      {estudo && pecas.length > 1 && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Qual molécula estudar">
          <span className="text-sm max-md:text-base font-semibold text-slate-700">Molécula:</span>
          {pecas.map((p, i) => (
            <button key={p.nome} type="button" aria-pressed={p === peca} onClick={() => setQual(i)} className={classeBotao}
              style={p === peca ? { backgroundColor: theme.corSolida, color: theme.textoSolido, borderColor: theme.corTexto } : undefined}>{p.nome}</button>
          ))}
        </div>
      )}

      {estudo && peca && (
        <>
          <GerandoModelo gerando={calculando && !nuvem.calculando} onCancelar={() => { cancelarEstudo(); setEstudo(null); }} texto={atual.texto} />
          <p role="status" className="sr-only">{calculando ? atual.texto : descricao}</p>
          {erro && (
            <div role="alert" className="text-sm font-semibold text-red-800 bg-red-50 border border-red-300 rounded-lg p-3 flex flex-wrap items-center justify-between gap-2">
              <span>{erro}</span>
              <button type="button" className={classeBotao} onClick={() => { principal.limparErro(); nuvem.limparErro(); }}>Tentar de novo</button>
            </div>
          )}
          {dados && (
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_19rem] gap-4" data-estudo={estudo}>
              <Suspense fallback={<div className={`rounded-lg flex items-center justify-center bg-slate-100 text-slate-700 text-sm border border-slate-300 ${ALTURA}`}>Carregando o visualizador 3D…</div>}>
                <VisorEstudo
                  mol={molecula} descricao={descricao} vez={vez} onEnquadrar={() => setVez(v => v + 1)} className={ALTURA} cores={FASES}
                  orbital={nuvem.dados} potencial={potencial && { ...potencial, parciais: comEtiquetas ? potencial.parciais : null }} onDoisToques={etiquetavel ? alternarEtiquetas : undefined}
                  vibracao={vibracao && { movimento: vibracao.movimento, tocando, setas }}
                  simetria={simetria && { simetria, visiveis: mostrados }}
                />
              </Suspense>

              <div className="space-y-3 text-sm max-md:text-base text-slate-700">
                {orbitais && (
                  <>
                    <Lista nome="Orbitais, do mais alto ao mais baixo em energia" itens={itensOrbitais} escolhido={k} onEscolher={setOrbital} theme={theme} />
                    <p className="flex flex-wrap gap-x-4 gap-y-1 font-semibold">
                      {['fase +', 'fase −'].map((f, i) => <span key={f} className="flex items-center gap-1.5"><span className="w-4 h-4 rounded-full border border-slate-500" style={{ backgroundColor: FASES[i] }} aria-hidden="true" />{f}</span>)}
                    </p>
                    <p>{orbitais.nomes ? 'São os orbitais do átomo: o número é a camada, e a letra, o tipo.' : 'O HOMO é o orbital ocupado de maior energia, e o LUMO, o vazio de menor energia.'} Dentro da nuvem fica 80% da probabilidade de achar o elétron. As fases + e − são o sinal da função de onda, e não cargas elétricas.</p>
                    {!orbitais.nomes && orbitais.ocupacao.includes(1) && <p>SOMO é um orbital com um elétron só. A energia dele não se compara diretamente com a dos outros.</p>}
                  </>
                )}
                {potencial && (
                  <>
                    <div>
                      <div className="h-5 rounded border border-slate-500" aria-hidden="true" style={{ background: `linear-gradient(to right, ${EXTREMOS.map(c => `rgb(${c.join(', ')})`).join(', ')})` }} />
                      <p className="flex justify-between font-semibold mt-1"><span>{potencial.comNegativa && 'δ⁻ '}{comSinal(potencial.de)}</span>{potencial.de < 0 && potencial.ate > 0 && <span>0</span>}<span>{comSinal(potencial.ate)} kJ/mol{potencial.comPositiva && ' δ⁺'}</span></p>
                    </div>
                    <div data-cargas-parciais>
                      {potencial.comNegativa || potencial.comPositiva ? (
                        <>
                          <p className="font-semibold">Cargas parciais:</p>
                          {potencial.comNegativa && <p><strong className="text-lg">δ⁻</strong> (negativa) em {potencial.comNegativa}</p>}
                          {potencial.comPositiva && <p><strong className="text-lg">δ⁺</strong> (positiva) em {potencial.comPositiva}</p>}
                          <button type="button" className={`${classeBotao} mt-2`} onClick={alternarEtiquetas}>
                            {comEtiquetas ? <><EyeOff className="w-4 h-4" aria-hidden="true" /> Esconder δ⁺ e δ⁻</> : <><Eye className="w-4 h-4" aria-hidden="true" /> Mostrar δ⁺ e δ⁻</>}
                          </button>
                          <p className="mt-1">Dois toques no desenho também escondem ou mostram as bolinhas.</p>
                        </>
                      ) : <p>{molecula.atomos.length === 1 ? 'Sem δ⁻ e δ⁺: um átomo sozinho não tem ligações.' : 'Sem δ⁻ e δ⁺: as ligações desta molécula são apolares ou quase.'}</p>}
                    </div>
                    {potencial.igual ? <p><strong>Quase igual em toda a volta:</strong> perto de {comSinal((dados.minimo + dados.maximo) / 2)} kJ/mol.</p> : <>
                    <p><strong>Mais negativo (vermelho):</strong> {comSinal(dados.minimo)} kJ/mol, perto de {potencial.negativo}. Atrai cargas positivas.</p>
                    <p><strong>Mais positivo (azul):</strong> {comSinal(dados.maximo)} kJ/mol, perto de {potencial.positivo}. Atrai cargas negativas.</p></>}
                    {dados.dipolo !== null && <p><strong>Momento dipolar:</strong> {numero(dados.dipolo, 2)} D</p>}
                    <p>A superfície é a da densidade eletrônica de 0,002 e/bohr³, e a cor mostra o potencial eletrostático em cada ponto dela.{etiquetavel && ' As bolinhas δ⁺ e δ⁻ marcam as ligações polares, pela diferença de eletronegatividade, e um fio liga cada uma ao seu átomo. A cor soma o efeito da molécula inteira, e por isso um átomo δ⁺ pode ficar em uma área vermelha.'}</p>
                  </>
                )}
                {modos && (vibracao ? (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" className={classeBotao} onClick={() => setTocando(!tocando)}>
                        {tocando ? <><Pause className="w-4 h-4" aria-hidden="true" /> Pausar</> : <><Play className="w-4 h-4" aria-hidden="true" /> Animar</>}
                      </button>
                      <button type="button" className={classeBotao} aria-pressed={setas} onClick={() => setSetas(!setas)} style={setas ? { backgroundColor: theme.corSolida, color: theme.textoSolido } : undefined}>Setas</button>
                    </div>
                    <Lista nome="Vibrações, da menor à maior frequência" itens={itensModos} escolhido={Math.min(modo, modos.length - 1)} onEscolher={setModo} theme={theme} />
                    <p>{modos.length} {modos.length === 1 ? 'vibração' : 'vibrações'}. O movimento está exagerado para aparecer. {dados.metodo === 'campo' ? '' : 'As frequências calculadas costumam passar das medidas, em geral perto de 10% e às vezes mais.'}</p>
                    {modos[0].frequencia < 0 && <p>Um número com “i” indica um movimento que o cálculo não conseguiu estabilizar.</p>}
                  </>
                ) : <p>Um átomo sozinho não tem ligações para vibrar.</p>)}
                {simetria && (
                  <>
                    <p className="text-base">Grupo pontual: <strong className="text-xl" data-grupo-pontual><Nome>{simetria.grupo}</Nome></strong></p>
                    {simetria.elementos.length ? (
                      <fieldset className="space-y-2">
                        <legend className="font-semibold mb-1">Mostrar na molécula:</legend>
                        {simetria.elementos.map(e => (
                          <label key={e.id} className="flex items-start gap-2 cursor-pointer">
                            <input type="checkbox" checked={mostrados.has(e.id)} onChange={() => alternar(e.id)} className="mt-1 w-4 h-4 flex-shrink-0" />
                            <span className="mt-1 w-3.5 h-3.5 rounded-full border border-slate-500 flex-shrink-0" style={{ backgroundColor: e.cor }} aria-hidden="true" />
                            <span><strong><Nome>{e.nome}</Nome></strong> ({quantidade(e)}): {oQueFaz(e)}.</span>
                          </label>
                        ))}
                      </fieldset>
                    ) : <p>{molecula.atomos.length === 1 ? 'Um átomo sozinho é uma esfera: qualquer giro ou reflexão o deixa igual.' : 'A molécula, na posição desenhada, não tem eixos, planos nem centro de simetria.'}</p>}
                    <p>A simetria é a da geometria desenhada. Se você moveu átomos, use “Arrumar tudo” antes.</p>
                  </>
                )}
              </div>
            </div>
          )}
          {dados?.outraForma && (
            <p role="status" className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg p-3">
              O cálculo deixou a molécula com uma forma bem diferente da desenhada. Se o desenho não estava arrumado, use “Arrumar tudo”. Se estava, este método não descreve bem a molécula, e os resultados podem não valer.
            </p>
          )}
          {dados?.metodo && (
            <p className="text-sm text-slate-600">
              {(METODOS[dados.metodo] ?? METODOS.mopac)(dados.metodo)} Serve para estudar e comparar, e não substitui valores medidos.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default EstudoMolecula;
