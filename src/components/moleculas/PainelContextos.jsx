import { useId, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Factory, Flame, HeartPulse, Leaf, RefreshCw, Shield, Sprout, Utensils } from 'lucide-react';
import { baixarTextos, contextosDe } from '../../moleculas/contextos';
import { fechoDe } from '../../moleculas/contextos/categorias';

const ICONES = {
  agricola: Sprout, alimentar: Utensils, ambiental: Leaf, belico: Shield,
  energetico: Flame, historico: BookOpen, industrial: Factory, medicinal: HeartPulse
};

const Fontes = ({ fontes, theme }) => (
  <p className="text-sm text-slate-700">
    <strong>Fontes:</strong>{' '}
    {fontes.map(({ nome, url }, i) => (
      <span key={url}>
        {i > 0 && '; '}
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2" style={{ color: theme.corTexto }}>{nome}</a>
      </span>
    ))}.
  </p>
);

const Texto = ({ categoria, texto, theme }) => {
  const fecho = fechoDe(categoria, texto);
  const fontes = [...texto.fontes, ...fecho.fontes];
  return (
    <>
      {categoria.campos.filter(([campo]) => texto[campo]).map(([campo, titulo]) => (
        <div key={campo}>
          <h4 className="text-sm font-bold uppercase tracking-wide text-slate-700">{titulo}</h4>
          <p className="text-sm sm:text-base text-slate-800">{texto[campo]}</p>
        </div>
      ))}
      <p className="text-sm text-slate-800 border-t border-slate-300 pt-3">{fecho.texto}</p>
      <Fontes fontes={fontes.filter((f, i) => fontes.findIndex(o => o.url === f.url) === i)} theme={theme} />
    </>
  );
};

/** Contextos da molécula na tela: um botão por categoria, com um texto aberto por vez.
 *
 * Cada texto vem no código logo depois do botão dele, para quem ouve a página ler na ordem
 * certa; `order-last` só o desenha embaixo de todos os botões. */
const PainelContextos = ({ id, nome, theme }) => {
  const regiao = useId();
  // Fica guardada ao trocar de molécula: quem lê o Contexto Agrícola segue nele na próxima.
  const [escolhida, setEscolhida] = useState(null);
  const [textos, setTextos] = useState({}); // por categoria: os textos dela ou 'erro'
  const contextos = contextosDe(id);
  if (contextos.length === 0) return null;

  const baixar = async (categoria) => {
    const guardar = (valor) => setTextos(t => ({ ...t, [categoria]: valor }));
    guardar(undefined);
    try { guardar(await baixarTextos(categoria)); } catch { guardar('erro'); }
  };
  const alternar = (categoria) => {
    const abrir = categoria !== escolhida;
    setEscolhida(abrir ? categoria : null);
    if (abrir && typeof textos[categoria] !== 'object') baixar(categoria);
  };

  return (
    <section aria-label="Contextos da molécula" className="flex flex-wrap gap-2" data-contextos>
      {contextos.map((categoria) => {
        const aberta = categoria.id === escolhida;
        const Icone = ICONES[categoria.id];
        const Seta = aberta ? ChevronUp : ChevronDown;
        const texto = textos[categoria.id];
        return [
          <button
            key={categoria.id} type="button" aria-expanded={aberta} aria-controls={aberta ? regiao : undefined} onClick={() => alternar(categoria.id)}
            className="flex-1 flex items-center justify-between gap-3 px-4 py-3 rounded-lg border-2 bg-white text-left font-bold whitespace-nowrap"
            style={aberta ? { backgroundColor: theme.corSolida, color: theme.textoSolido, borderColor: theme.corTexto } : { borderColor: theme.bordaGeral, color: theme.corTexto }}
          >
            <span className="flex items-center gap-2"><Icone className="w-5 h-5 shrink-0" aria-hidden="true" /> {categoria.nome}</span>
            <Seta className="w-5 h-5 shrink-0" aria-hidden="true" />
          </button>,
          aberta && (
            <div key="texto" id={regiao} className="order-last basis-full p-4 space-y-3 rounded-lg border-2 bg-white" style={{ borderColor: theme.bordaGeral }} data-contexto={categoria.id}>
              <h3 className="text-lg font-bold" style={{ color: theme.corTexto }}>{categoria.nome}: {nome}</h3>
              {texto === undefined && <p role="status" className="text-sm text-slate-700">Abrindo o texto…</p>}
              {texto === 'erro' && (
                <div role="alert" className="space-y-2">
                  <p className="text-sm font-semibold text-slate-800">Não deu para baixar este texto. Confira a internet e tente de novo.</p>
                  <button type="button" onClick={() => baixar(categoria.id)} className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-700">
                    <RefreshCw className="w-4 h-4" aria-hidden="true" /> Tentar de novo
                  </button>
                </div>
              )}
              {texto?.[id] && <Texto categoria={categoria} texto={texto[id]} theme={theme} />}
            </div>
          )
        ];
      })}
    </section>
  );
};

export default PainelContextos;
