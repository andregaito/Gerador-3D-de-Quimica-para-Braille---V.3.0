import { useEffect, useState } from 'react';
import { useModelo3D } from './useModelo3D';
import { useCorDaPeca } from './useCorDaPeca';
import { usePersistedState } from './usePersistedState';
import { elemento } from '../moleculas/elementos';
import { NOMES_ORDEM, resumo, rotulos } from '../moleculas/quimica';
import { PADROES_MOLECULA } from '../moleculas/tracado';
import { MODELOS } from '../moleculas/listaModelos';
import { montarModelo } from '../moleculas/modelos';
import * as geometria from '../moleculas/geometria';
import * as edicao from '../moleculas/edicao';

const CHAVE_MOLECULA = 'qam:molecula';
const MAX_DESFAZER = 60;

const moleculaGuardada = () => {
  try { return edicao.moleculaValida(JSON.parse(window.localStorage.getItem(CHAVE_MOLECULA))); } catch { return edicao.VAZIA; }
};

/**
 * Estado e ações da aba "Gerador de Moléculas": a molécula com desfazer e
 * refazer, a ferramenta em uso (montar, ajustar, apagar), o elemento e os
 * átomos escolhidos, as medidas da peça e a geração 3D. A molécula fica
 * guardada no navegador, para não se perder ao fechar a página.
 */
export const useMolecula = (corPrincipal, modoRGB) => {
  const [historico, setHistorico] = useState(() => ({ passado: [], mol: moleculaGuardada(), futuro: [] }));
  const { mol } = historico;
  const [modo, setModoAtual] = useState('montar');
  const [zAtual, setZAtual] = useState(6);
  const [selecao, setSelecao] = useState([]);
  // A câmera mostra a molécula inteira quando `vez` muda; `deFrente` também desfaz o giro da vista.
  const [enquadrar, setEnquadrar] = useState({ vez: 0, deFrente: false });
  const [mostrarSimbolos, setMostrarSimbolos] = usePersistedState('qam:moleculaSimbolos', true);
  const [config, setConfig] = useState(PADROES_MOLECULA);
  const [mostrarMedidas, setMostrarMedidas] = useState(true);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [modeloAberto, setModeloAberto] = useState(null); // id do modelo pronto que está na tela
  const [dimensoes, setDimensoes] = useState(null);
  const [mostrarDimensoes, setMostrarDimensoes] = useState(true);
  const [pecaColorida, setPecaColorida] = useState(true);
  const [corModelo, setCorModelo] = useCorDaPeca(corPrincipal, modoRGB);
  const modelo3D = useModelo3D(JSON.stringify([mol, config]));

  useEffect(() => {
    try { window.localStorage.setItem(CHAVE_MOLECULA, JSON.stringify(mol)); } catch { /* armazenamento indisponível */ }
  }, [mol]);

  const nomes = rotulos(mol);
  const simbolo = elemento(zAtual).simbolo;

  /** Aplica uma mudança e a guarda no desfazer. */
  const aplicar = (nova, texto, novaSelecao) => {
    setModeloAberto(null);
    setErro('');
    if (texto) setMensagem(texto);
    if (nova !== mol) setHistorico(h => ({ passado: [...h.passado.slice(1 - MAX_DESFAZER), h.mol], mol: nova, futuro: [] }));
    const ids = new Set(nova.atomos.map(a => a.id));
    setSelecao((novaSelecao ?? selecao).filter(id => ids.has(id)));
  };
  /** Executa uma ação que pode falhar com uma explicação para o visitante. */
  const tentar = (acao) => {
    try { acao(); } catch (e) { setErro(e.message); }
  };

  const desfazer = () => { setErro(''); setSelecao([]); setMensagem('Desfeito.'); setHistorico(h => (h.passado.length ? { passado: h.passado.slice(0, -1), mol: h.passado[h.passado.length - 1], futuro: [h.mol, ...h.futuro] } : h)); };
  const refazer = () => { setErro(''); setSelecao([]); setMensagem('Refeito.'); setHistorico(h => (h.futuro.length ? { passado: [...h.passado, h.mol], mol: h.futuro[0], futuro: h.futuro.slice(1) } : h)); };
  const setModo = (novo) => { setModoAtual(novo); setSelecao([]); setErro(''); };

  const novoAtomo = (p) => tentar(() => { const r = edicao.novoAtomo(mol, zAtual, p); aplicar(r.mol, `Átomo de ${elemento(zAtual).nome} colocado.`, [r.id]); });
  const ligarNovo = (de, direcao) => tentar(() => { const r = edicao.ligarNovo(mol, de, zAtual, direcao); aplicar(r.mol, `${simbolo} ligado a ${nomes.get(de)}.`, [r.id]); });
  const definirLigacao = (a, b, o) => aplicar(edicao.definirLigacao(mol, a, b, o), o ? `Ligação ${NOMES_ORDEM[o]} entre ${nomes.get(a)} e ${nomes.get(b)}.` : `Ligação entre ${nomes.get(a)} e ${nomes.get(b)} apagada.`);
  /** Simples, dupla, tripla e simples de novo. */
  const girarOrdem = (a, b) => definirLigacao(a, b, ((edicao.ligacaoEntre(mol, a, b)?.o ?? 0) % 3) + 1);
  const trocarElemento = (id) => aplicar(edicao.trocarElemento(mol, id, zAtual), `${nomes.get(id)} trocado por ${elemento(zAtual).nome}.`, [id]);
  const mudarCarga = (id, passo) => aplicar(edicao.mudarCarga(mol, id, passo), `Carga de ${nomes.get(id)} mudada.`);
  const apagarAtomo = (id) => aplicar(edicao.apagarAtomo(mol, id), `${nomes.get(id)} apagado.`);
  const moverAtomo = (id, p) => aplicar(edicao.moverAtomo(mol, id, p), `${nomes.get(id)} movido.`);
  const ajustarMedida = (valor) => tentar(() => aplicar(edicao.ajustarMedida(mol, selecao, valor), 'Medida ajustada.'));

  // Toques no editor, conforme a ferramenta.
  const tocarAtomo = (id) => {
    if (modo === 'apagar') apagarAtomo(id);
    else if (modo === 'ajustar') { setErro(''); setSelecao(s => (s.includes(id) ? s.filter(x => x !== id) : [...(s.length === 4 ? [] : s), id])); }
    else if (edicao.atomoPorId(mol, id).z !== zAtual) trocarElemento(id);
    else { setErro(''); setSelecao([id]); }
  };
  const tocarLigacao = (a, b) => {
    if (modo === 'apagar') definirLigacao(a, b, 0);
    else if (modo === 'montar') girarOrdem(a, b);
    else { setErro(''); setSelecao([a, b]); }
  };
  const tocarVazio = (p) => { if (modo === 'montar') novoAtomo(p); else setSelecao([]); };

  const comEnquadramento = (nova, texto, deFrente = false) => { aplicar(nova, texto, []); setEnquadrar(e => ({ vez: e.vez + 1, deFrente })); };
  const adicionarHidrogenios = () => tentar(() => {
    const nova = geometria.adicionarHidrogenios(mol);
    const n = nova.atomos.length - mol.atomos.length;
    aplicar(nova, n ? `${n} hidrogênio${n > 1 ? 's adicionados' : ' adicionado'}.` : 'Nenhum átomo precisa de mais hidrogênios.');
  });
  const arrumarGeometria = () => tentar(() => comEnquadramento(geometria.arrumarGeometria(mol), 'Geometria arrumada.'));
  const arrumarTudo = () => tentar(() => comEnquadramento(geometria.arrumarGeometria(geometria.adicionarHidrogenios(mol)), 'Hidrogênios colocados e geometria arrumada.'));
  const abrirModelo = (id) => tentar(() => {
    comEnquadramento(montarModelo(id), `${MODELOS.find(m => m.id === id).nome}: molécula aberta.`, true);
    setModeloAberto(id);
  });
  const limpar = () => comEnquadramento(edicao.VAZIA, 'Tudo apagado. Desfazer traz a molécula de volta.', true);

  const atualizarConfig = (campos) => setConfig(c => ({ ...c, ...campos }));

  const gerar = async (ev) => {
    ev?.preventDefault();
    setDimensoes(null); setErro('');
    setMensagem('Gerando a molécula, aguarde…');
    try {
      const r = await modelo3D.gerar('molecula', { molecula: mol, config });
      if (r) setMensagem('Molécula gerada. Os botões Baixar Monocor STL e Baixar Colorido 3MF estão disponíveis.');
    } catch (e) {
      if (e?.name === 'GeracaoCancelada') { setMensagem('Geração cancelada.'); return; }
      console.error('Erro na molécula:', e);
      setMensagem('');
      setErro('Ocorreu um erro ao gerar a peça. Confira a molécula e as medidas e tente de novo.');
    }
  };

  return {
    mol, nomes, resumo: resumo(mol), modo, setModo, zAtual, setZAtual, selecao, setSelecao,
    podeDesfazer: historico.passado.length > 0, podeRefazer: historico.futuro.length > 0, desfazer, refazer,
    novoAtomo, ligarNovo, definirLigacao, girarOrdem, trocarElemento, mudarCarga, apagarAtomo, moverAtomo, ajustarMedida,
    tocarAtomo, tocarLigacao, tocarVazio,
    adicionarHidrogenios, arrumarGeometria, arrumarTudo, abrirModelo, limpar, modeloAberto,
    enquadrar, mostrarSimbolos, setMostrarSimbolos,
    config, atualizarConfig, mostrarMedidas, setMostrarMedidas,
    mensagem, erro, gerar, cancelar: modelo3D.cancelar, gerando: modelo3D.gerando,
    stlUrl: modelo3D.stlUrl, partes: modelo3D.partes, medidasModelo: modelo3D.medidas, desatualizado: modelo3D.desatualizado,
    baixar: modelo3D.baixar, baixarColorido: modelo3D.baixarColorido,
    dimensoes, setDimensoes, mostrarDimensoes, setMostrarDimensoes, pecaColorida, setPecaColorida, corModelo, setCorModelo
  };
};
