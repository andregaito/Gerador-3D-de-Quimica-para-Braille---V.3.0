import { useState } from 'react';
import { Link2, Minus, Plus, Replace, Trash2 } from 'lucide-react';
import { elemento } from '../../moleculas/elementos';
import { NOMES_ORDEM, dominios, nomeDaGeometria, textoCarga, vizinhos } from '../../moleculas/quimica';
import { ligacaoEntre } from '../../moleculas/edicao';

const classeBotao = 'flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed';
const classeCampo = 'px-3 py-2 border border-slate-300 rounded-md text-sm cursor-pointer';

/**
 * Tudo o que se faz arrastando também se faz aqui, com botões e listas: serve
 * para o teclado, o leitor de tela e quem tem dificuldade com gestos finos.
 */
const PainelAtomos = ({ molecula, theme }) => {
  const { mol, nomes, zAtual, selecao, setSelecao, novoAtomo, ligarNovo, trocarElemento, mudarCarga, apagarAtomo, definirLigacao } = molecula;
  const [outro, setOutro] = useState('');
  const estilo = { backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa };
  const viz = vizinhos(mol);
  const id = selecao[selecao.length - 1] ?? null;
  const atomo = mol.atomos.find(a => a.id === id) ?? null;
  const novo = elemento(zAtual);
  const geometria = atomo && nomeDaGeometria(dominios(mol, viz).get(id));
  const outroId = mol.atomos.some(a => a.id === Number(outro)) && Number(outro) !== id ? Number(outro) : null;
  const ordem = atomo && outroId ? ligacaoEntre(mol, id, outroId)?.o ?? 0 : 0;

  const descrever = (a) => {
    const ligados = viz.get(a.id).map(l => `${nomes.get(l.id)}${l.o > 1 ? ` (${NOMES_ORDEM[l.o]})` : ''}`).join(', ');
    return `${nomes.get(a.id)}${textoCarga(a.q)}${ligados ? `, ligado a ${ligados}` : ', solto'}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex-grow min-w-[14rem]">
          <label htmlFor="molAtomo" className="block text-xs font-bold text-slate-600 uppercase mb-1">Átomo escolhido</label>
          <select id="molAtomo" value={id ?? ''} onChange={(e) => setSelecao(e.target.value ? [Number(e.target.value)] : [])} className={`${classeCampo} w-full`} style={estilo}>
            <option value="">{mol.atomos.length ? 'Nenhum' : 'A molécula está vazia'}</option>
            {mol.atomos.map(a => <option key={a.id} value={a.id}>{descrever(a)}</option>)}
          </select>
        </div>
        {atomo ? (
          <>
            <button type="button" className={classeBotao} onClick={() => ligarNovo(id)}><Plus className="w-4 h-4" aria-hidden="true" /> Ligar {novo.simbolo} aqui</button>
            <button type="button" className={classeBotao} onClick={() => trocarElemento(id)} disabled={atomo.z === zAtual}><Replace className="w-4 h-4" aria-hidden="true" /> Trocar por {novo.simbolo}</button>
            <button type="button" className={classeBotao} onClick={() => apagarAtomo(id)}><Trash2 className="w-4 h-4" aria-hidden="true" /> Apagar átomo</button>
          </>
        ) : (
          <button type="button" className={classeBotao} onClick={() => novoAtomo(mol.atomos.length ? [Math.max(...mol.atomos.map(a => a.p[0])) + 2.5, 0, 0] : [0, 0, 0])}>
            <Plus className="w-4 h-4" aria-hidden="true" /> Colocar {novo.simbolo} solto
          </button>
        )}
      </div>

      {atomo && (
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <div>
            <p className="text-xs font-bold text-slate-600 uppercase mb-1">Carga</p>
            <div className="flex items-center gap-2">
              <button type="button" className={classeBotao} onClick={() => mudarCarga(id, -1)} aria-label="Diminuir a carga"><Minus className="w-4 h-4" aria-hidden="true" /></button>
              <span className="min-w-[2rem] text-center font-bold text-slate-800">{textoCarga(atomo.q) || '0'}</span>
              <button type="button" className={classeBotao} onClick={() => mudarCarga(id, 1)} aria-label="Aumentar a carga"><Plus className="w-4 h-4" aria-hidden="true" /></button>
            </div>
          </div>
          {mol.atomos.length > 1 && (
            <div className="flex flex-wrap items-end gap-2">
              <div>
                <label htmlFor="molOutro" className="block text-xs font-bold text-slate-600 uppercase mb-1">Ligação de {nomes.get(id)} com</label>
                <select id="molOutro" value={outroId ?? ''} onChange={(e) => setOutro(e.target.value)} className={classeCampo} style={estilo}>
                  <option value="">Escolha um átomo</option>
                  {mol.atomos.filter(a => a.id !== id).map(a => <option key={a.id} value={a.id}>{nomes.get(a.id)}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="molOrdem" className="block text-xs font-bold text-slate-600 uppercase mb-1">Tipo</label>
                <select id="molOrdem" value={ordem} disabled={!outroId} onChange={(e) => definirLigacao(id, outroId, Number(e.target.value))} className={`${classeCampo} disabled:opacity-60`} style={estilo}>
                  <option value={0}>Sem ligação</option>
                  <option value={1}>Simples</option>
                  <option value={2}>Dupla</option>
                  <option value={3}>Tripla</option>
                </select>
              </div>
            </div>
          )}
          {geometria && (
            <p className="text-sm text-slate-700 flex items-center gap-1.5 pb-2"><Link2 className="w-4 h-4" aria-hidden="true" /> Geometria em volta de {nomes.get(id)}: <strong>{geometria}</strong></p>
          )}
        </div>
      )}
    </div>
  );
};

export default PainelAtomos;
