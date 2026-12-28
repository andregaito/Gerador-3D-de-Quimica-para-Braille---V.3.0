import { useState } from 'react';
import { Send } from 'lucide-react';

const EMAIL_PROJETO = 'quimicaaoalcancedasmaos@gmail.com';

const MATERIAIS = [
  'Placa do Gerador Braille', 'Blocos Iônicos', 'Dados Radioativos', 'Giroscópio Atômico',
  'Régua Química', 'Outro'
];

const CAMPOS_INICIAIS = {
  nome: '', papel: '', instituicao: '', cidade: '', material: MATERIAIS[0], impressora: '',
  funcionou: '', problemas: '', publico: [], serie: '', opiniaoAluno: '', sugestoes: '',
  autorizaFotos: false, autorizaPesquisa: false
};

const PUBLICOS = ['Estudantes cegos', 'Estudantes com baixa visão', 'Estudantes com daltonismo', 'Estudantes videntes', 'Professores'];

/**
 * Formulário longo "Imprimi, funcionou?": monta um e-mail já preenchido para o
 * projeto. Nada é enviado pelo site nem guardado em servidor: o visitante
 * revisa o e-mail no próprio programa de e-mail e anexa as fotos lá.
 */
const FormularioImpressao = ({ theme }) => {
  const [f, setF] = useState(CAMPOS_INICIAIS);
  const [aberto, setAberto] = useState(false);
  const set = (campo) => (e) => setF(prev => ({ ...prev, [campo]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const alternarPublico = (p) => setF(prev => ({ ...prev, publico: prev.publico.includes(p) ? prev.publico.filter(x => x !== p) : [...prev.publico, p] }));

  const enviar = (e) => {
    e.preventDefault();
    const linhas = [
      'Relato de impressão - Química ao Alcance das Mãos', '',
      `Nome: ${f.nome || '(não informado)'}`,
      `Sou: ${f.papel || '(não informado)'}`,
      `Escola/instituição: ${f.instituicao || '(não informado)'}`,
      `Cidade/UF: ${f.cidade || '(não informado)'}`, '',
      `Material impresso: ${f.material}`,
      `Impressora e filamento: ${f.impressora || '(não informado)'}`,
      `Funcionou? ${f.funcionou || '(não informado)'}`,
      `Problemas na impressão: ${f.problemas || '(nenhum)'}`, '',
      `Quem usou: ${f.publico.join(', ') || '(não informado)'}`,
      `Série/idade: ${f.serie || '(não informado)'}`,
      `O que os alunos acharam: ${f.opiniaoAluno || '(não informado)'}`,
      `Sugestões: ${f.sugestoes || '(nenhuma)'}`, '',
      `Autorizo compartilhar as fotos nas redes do projeto: ${f.autorizaFotos ? 'SIM' : 'NÃO'}`,
      `Autorizo usar este relato, sem meu nome, em pesquisa acadêmica: ${f.autorizaPesquisa ? 'SIM' : 'NÃO'}`, '',
      '(Anexe as fotos da peça neste e-mail antes de enviar.)'
    ];
    const assunto = `Relato de impressão: ${f.material}`;
    window.location.href = `mailto:${EMAIL_PROJETO}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(linhas.join('\n'))}`;
  };

  const campo = 'w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-800 focus:ring-2 focus:ring-slate-400 outline-none';
  const rotulo = 'block text-sm font-semibold text-slate-700 mb-1';

  if (!aberto) {
    return (
      <button type="button" onClick={() => setAberto(true)} className="inline-flex items-center px-6 py-3 text-white font-bold rounded-lg shadow-sm transition-all hover:opacity-90" style={{ backgroundColor: theme.corSolida, color: theme.textoSolido }}>
        Contar como foi a impressão
      </button>
    );
  }

  return (
    <form onSubmit={enviar} className="text-left space-y-5 max-w-3xl mx-auto bg-white/60 p-5 sm:p-6 rounded-xl border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800">Imprimi, funcionou? O que o aluno achou?</h3>
      <p className="text-sm text-slate-600 text-justify">Todos os campos são opcionais. Ao clicar em enviar, seu programa de e-mail abre com o relato já escrito: é só anexar as fotos e enviar. Nada fica guardado no site.</p>

      <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <legend className="sr-only">Quem está enviando</legend>
        <div><label htmlFor="fi-nome" className={rotulo}>Seu nome</label><input id="fi-nome" className={campo} value={f.nome} onChange={set('nome')} autoComplete="name" /></div>
        <div>
          <label htmlFor="fi-papel" className={rotulo}>Você é</label>
          <select id="fi-papel" className={campo} value={f.papel} onChange={set('papel')}>
            <option value="">Escolha…</option>
            <option>Professor(a)</option><option>Estudante</option><option>Responsável</option>
            <option>Maker / entusiasta</option><option>Profissional de acessibilidade</option><option>Outro</option>
          </select>
        </div>
        <div><label htmlFor="fi-inst" className={rotulo}>Escola ou instituição</label><input id="fi-inst" className={campo} value={f.instituicao} onChange={set('instituicao')} autoComplete="organization" /></div>
        <div><label htmlFor="fi-cidade" className={rotulo}>Cidade / UF</label><input id="fi-cidade" className={campo} value={f.cidade} onChange={set('cidade')} placeholder="Ex.: Rio de Janeiro / RJ" /></div>
      </fieldset>

      <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <legend className="sr-only">A impressão</legend>
        <div>
          <label htmlFor="fi-mat" className={rotulo}>O que você imprimiu</label>
          <select id="fi-mat" className={campo} value={f.material} onChange={set('material')}>{MATERIAIS.map(m => <option key={m}>{m}</option>)}</select>
        </div>
        <div><label htmlFor="fi-imp" className={rotulo}>Impressora e filamento</label><input id="fi-imp" className={campo} value={f.impressora} onChange={set('impressora')} placeholder="Ex.: Bambu Lab A1, PLA" /></div>
        <div>
          <label htmlFor="fi-func" className={rotulo}>Funcionou?</label>
          <select id="fi-func" className={campo} value={f.funcionou} onChange={set('funcionou')}>
            <option value="">Escolha…</option><option>Sim, de primeira</option><option>Sim, depois de ajustes</option><option>Em parte</option><option>Não</option>
          </select>
        </div>
        <div><label htmlFor="fi-prob" className={rotulo}>Algum problema na impressão?</label><input id="fi-prob" className={campo} value={f.problemas} onChange={set('problemas')} placeholder="Ex.: pontos Braille baixos, encaixe apertado" /></div>
      </fieldset>

      <fieldset>
        <legend className={rotulo}>Quem usou a peça</legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {PUBLICOS.map(p => (
            <label key={p} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="checkbox" checked={f.publico.includes(p)} onChange={() => alternarPublico(p)} className="w-4 h-4" style={{ accentColor: theme.corTexto }} />{p}
            </label>
          ))}
        </div>
      </fieldset>

      <div><label htmlFor="fi-serie" className={rotulo}>Série ou faixa de idade</label><input id="fi-serie" className={campo} value={f.serie} onChange={set('serie')} placeholder="Ex.: 1º ano do ensino médio" /></div>
      <div><label htmlFor="fi-opiniao" className={rotulo}>O que os alunos acharam? Conseguiram ler e entender?</label><textarea id="fi-opiniao" rows={4} className={campo} value={f.opiniaoAluno} onChange={set('opiniaoAluno')} /></div>
      <div><label htmlFor="fi-sug" className={rotulo}>Sugestões para melhorar</label><textarea id="fi-sug" rows={3} className={campo} value={f.sugestoes} onChange={set('sugestoes')} /></div>

      <fieldset className="space-y-2 text-sm text-slate-700">
        <legend className={rotulo}>Autorizações</legend>
        <label className="flex items-start gap-2 cursor-pointer"><input type="checkbox" checked={f.autorizaFotos} onChange={set('autorizaFotos')} className="w-4 h-4 mt-0.5" style={{ accentColor: theme.corTexto }} />Autorizo o projeto a compartilhar as fotos da peça nas redes sociais, com crédito.</label>
        <label className="flex items-start gap-2 cursor-pointer"><input type="checkbox" checked={f.autorizaPesquisa} onChange={set('autorizaPesquisa')} className="w-4 h-4 mt-0.5" style={{ accentColor: theme.corTexto }} />Autorizo usar este relato, sem meu nome e sem dados dos alunos, em pesquisa acadêmica sobre o projeto (avaliada por Comitê de Ética em Pesquisa).</label>
        <p className="text-xs text-slate-600 text-justify">Por favor, não envie fotos em que apareça o rosto de estudantes sem a autorização por escrito dos responsáveis.</p>
      </fieldset>

      <button type="submit" className="inline-flex items-center px-6 py-3 text-white font-bold rounded-lg shadow-sm transition-all hover:opacity-90" style={{ backgroundColor: theme.corSolida, color: theme.textoSolido }}>
        <Send className="w-5 h-5 mr-2" aria-hidden="true" />Abrir o e-mail com o relato
      </button>
    </form>
  );
};

export default FormularioImpressao;
