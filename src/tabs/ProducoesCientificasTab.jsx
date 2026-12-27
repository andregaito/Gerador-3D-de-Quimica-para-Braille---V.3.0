import { useState } from 'react';
import { Check, Copy, FileText, Presentation, Quote, School } from 'lucide-react';
import { PainelAba, CabecalhoAba, SecaoAba, TEXTO_ABA } from '../components/common/PainelAba';
import { SECOES_PRODUCOES, referenciasDoProjeto } from '../data/producoes';

const ICONES = { artigos: FileText, trabalhos: School, eventos: Presentation };

const Producao = ({ item, theme }) => (
  <li className="p-5 rounded-lg border-2 bg-white/60 space-y-1" style={{ borderColor: theme.bordaGeral }}>
    <h4 className="font-bold text-slate-900">{item.titulo}</h4>
    <p>{item.autores}</p>
    <p className="text-sm text-slate-600">{[item.onde, item.ano].filter(Boolean).join(', ')}</p>
    {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-semibold underline" style={{ color: theme.corPrincipal }}>Ler: {item.titulo}</a>}
  </li>
);

const ComoCitar = ({ theme }) => {
  const [referencias] = useState(() => referenciasDoProjeto(__VERSAO_SITE__, new Date()));
  const [copiada, setCopiada] = useState(null);
  const [mensagem, setMensagem] = useState('');

  const copiar = async ({ id, nome, texto }) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiada(id);
      setMensagem(`Referência ${nome} copiada.`);
    } catch {
      setCopiada(null);
      setMensagem('Não foi possível copiar. Selecione o texto e copie manualmente.');
    }
  };

  return (
    <SecaoAba titulo="Como citar o projeto" icone={Quote}>
      <p className={TEXTO_ABA}>
        Usou o site, um kit ou uma peça em artigo, TCC, plano de aula ou apresentação? Copie uma das referências abaixo. A versão do site e a data de acesso já vêm preenchidas.
      </p>
      {referencias.map(r => (
        <div key={r.id} className="p-5 rounded-lg border-2 bg-white/60 space-y-3" style={{ borderColor: theme.bordaGeral }}>
          <div className="flex items-center justify-between gap-4">
            <h4 className="font-bold text-slate-900">{r.nome}</h4>
            <button
              type="button"
              onClick={() => copiar(r)}
              aria-label={`Copiar referência ${r.nome}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-slate-300 bg-white font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
            >
              {copiada === r.id ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              {copiada === r.id ? 'Copiada' : 'Copiar'}
            </button>
          </div>
          <p className={`break-words ${r.codigo ? 'font-mono text-sm whitespace-pre-wrap' : 'leading-relaxed'}`}>{r.texto}</p>
        </div>
      ))}
      <p role="status" className="text-sm font-medium text-slate-700">{mensagem}</p>
    </SecaoAba>
  );
};

// O conteúdo desta aba fica em src/data/producoes.js.
const ProducoesCientificasTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba id="painel-producoes" theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="Produções Científicas"
      subtitulo="Artigos, trabalhos e eventos do projeto, e como citar."
    />

    {SECOES_PRODUCOES.map(secao => (
      <SecaoAba key={secao.id} titulo={secao.titulo} icone={ICONES[secao.id]}>
        <p className={TEXTO_ABA}>{secao.descricao}</p>
        {secao.itens.length === 0
          ? <p className="p-4 rounded-lg border border-dashed border-slate-300 text-slate-600">{secao.vazio}</p>
          : <ul className="space-y-4">{secao.itens.map(item => <Producao key={item.titulo} item={item} theme={theme} />)}</ul>}
      </SecaoAba>
    ))}

    <ComoCitar theme={theme} />
  </PainelAba>
);

export default ProducoesCientificasTab;
