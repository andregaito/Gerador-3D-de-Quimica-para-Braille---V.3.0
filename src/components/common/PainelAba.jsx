import ColorTester from './ColorTester';

// ============================================================================
// PADRÃO VISUAL DAS ABAS (modelo: aba "Sobre o Projeto")
// Toda página usa estas peças para ter o mesmo espaçamento, tamanhos de letra
// e cores. Para mudar o visual de todas as abas de uma vez, edite só aqui.
//
// - PainelAba:     a caixa branca com borda (padding, cantos, sombra)
// - CabecalhoAba:  título da página (h1) + subtítulo na cor principal + paleta no canto,
//                  com a linha divisória embaixo
// - SecaoAba:      bloco de conteúdo com subtítulo (h2) e parágrafos
// - DestaqueAba:   caixa de aviso com barra lateral na cor principal
// - TEXTO_ABA:     classes dos parágrafos (cor, entrelinha, justificado)
// ============================================================================

export const TEXTO_ABA = 'leading-relaxed text-justify';
export const TITULO_SECAO_ABA = 'text-xl font-bold text-slate-800';

const estiloCaixa = (theme) => ({ backgroundColor: theme.fundoCaixa, border: `2px solid ${theme.bordaGeral}` });

export const PainelAba = ({ id, theme, className = '', children }) => (
  <div
    id={id}
    className={`relative p-8 sm:p-12 rounded-xl shadow-sm transition-colors duration-500 text-slate-700 fade-in space-y-8 text-left ${className}`}
    style={estiloCaixa(theme)}
  >
    {children}
  </div>
);

export const CabecalhoAba = ({ theme, corPrincipal, setCorPrincipal, titulo, subtitulo, sobretitulo, children }) => (
  <div className="border-b border-slate-200 pb-6">
    {/* A paleta fica dentro do cabeçalho, presa ao canto do PainelAba (relative) */}
    <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-10">
      <ColorTester corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal} />
    </div>

    {/* Recuo à direita para o texto não passar por baixo da paleta */}
    <div className="pr-28 sm:pr-[140px]">
      {sobretitulo}
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{titulo}</h1>
      {subtitulo && (
        <p className="text-lg font-medium mt-2 transition-colors" style={{ color: theme.corTexto }}>{subtitulo}</p>
      )}
    </div>
    {children}
  </div>
);

export const SecaoAba = ({ titulo, icone: Icone, className = '', children }) => (
  <section className={`space-y-4 ${className}`}>
    {titulo && (
      <h2 className={`${TITULO_SECAO_ABA} flex items-center gap-2`}>
        {Icone && <Icone className="w-5 h-5 text-slate-600" aria-hidden="true" />}
        {titulo}
      </h2>
    )}
    {children}
  </section>
);

// Caixa de destaque com barra lateral na cor principal (avisos e chamadas).
export const DestaqueAba = ({ theme, className = '', children }) => (
  <div className={`border-l-4 bg-white/50 p-4 rounded-r-lg shadow-sm transition-colors ${className}`} style={{ borderColor: theme.corTexto }}>
    {children}
  </div>
);
