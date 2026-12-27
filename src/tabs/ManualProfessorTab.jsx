import { Link } from 'react-router-dom';
import { BookOpen, ClipboardList, Mail } from 'lucide-react';
import { PainelAba, CabecalhoAba, SecaoAba, DestaqueAba, TEXTO_ABA } from '../components/common/PainelAba';
import { KITS_MANUAL, PARTES_DO_PLANO } from '../data/manualProfessor';

const EMAIL_PROJETO = 'quimicaaoalcancedasmaos@gmail.com';
const LINK_SUGESTAO = `mailto:${EMAIL_PROJETO}?subject=${encodeURIComponent('Manual do Professor: sugestão de atividade')}`;

const PlanoDeAula = ({ plano, theme }) => (
  <article className="border-t border-slate-200 pt-4 space-y-2">
    <h5 className="font-bold text-slate-900">{plano.titulo}</h5>
    {(plano.etapa || plano.duracao) && <p className="text-sm text-slate-600">{[plano.etapa, plano.duracao].filter(Boolean).join(' · ')}</p>}
    {plano.objetivo && <p><strong>Objetivo:</strong> {plano.objetivo}</p>}
    {plano.passos?.length > 0 && <ol className="list-decimal pl-6 space-y-1">{plano.passos.map(p => <li key={p}>{p}</li>)}</ol>}
    {plano.adaptacoes && <p><strong>Acessibilidade:</strong> {plano.adaptacoes}</p>}
    {plano.avaliacao && <p><strong>Avaliação:</strong> {plano.avaliacao}</p>}
    {plano.arquivo && <a href={plano.arquivo} download className="font-semibold underline" style={{ color: theme.corPrincipal }}>Baixar o plano de aula: {plano.titulo}</a>}
  </article>
);

// O conteúdo desta aba fica em src/data/manualProfessor.js.
const ManualProfessorTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba id="painel-manual-professor" theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="Manual do Professor"
      subtitulo="Planos de aula e atividades com os kits do projeto."
    />

    <DestaqueAba theme={theme}>
      <p><strong>Página em construção.</strong> Os planos de aula estão sendo preparados e serão publicados aqui aos poucos. Os kits já podem ser gerados e impressos.</p>
    </DestaqueAba>

    <SecaoAba titulo="Planos de aula por kit" icone={BookOpen}>
      <ul className="space-y-4">
        {KITS_MANUAL.map(kit => (
          <li key={kit.path} className="p-5 rounded-lg border-2 bg-white/60 space-y-3" style={{ borderColor: theme.bordaGeral }}>
            <h4 className="text-lg font-bold text-slate-900">{kit.nome}</h4>
            <p>{kit.temas}</p>
            {kit.planos.length === 0
              ? <p className="text-sm text-slate-600">Plano de aula em preparação.</p>
              : kit.planos.map(plano => <PlanoDeAula key={plano.titulo} plano={plano} theme={theme} />)}
            <Link to={`/${kit.path}`} className="inline-block font-semibold underline" style={{ color: theme.corPrincipal }}>Abrir {kit.nome}</Link>
          </li>
        ))}
      </ul>
    </SecaoAba>

    <SecaoAba titulo="O que cada plano vai trazer" icone={ClipboardList}>
      <ul className="list-disc pl-6 space-y-2 leading-relaxed">
        {PARTES_DO_PLANO.map(([nome, texto]) => <li key={nome}><strong>{nome}:</strong> {texto}</li>)}
      </ul>
    </SecaoAba>

    <SecaoAba titulo="Compartilhe a sua atividade" icone={Mail}>
      <p className={TEXTO_ABA}>
        Usou um dos kits em sala de aula? Conte como foi ou sugira uma atividade pelo e-mail{' '}
        <a href={LINK_SUGESTAO} className="font-semibold underline" style={{ color: theme.corPrincipal }}>{EMAIL_PROJETO}</a>.
      </p>
    </SecaoAba>
  </PainelAba>
);

export default ManualProfessorTab;
