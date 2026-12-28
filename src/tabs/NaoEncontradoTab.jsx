import { Link } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';
import { PainelAba, CabecalhoAba, SecaoAba, TEXTO_ABA } from '../components/common/PainelAba';

// "NeGaTiVO" escrito só com símbolos de elementos de verdade.
const ELEMENTOS = [
  { simbolo: 'Ne', numero: 10, nome: 'Neônio' },
  { simbolo: 'Ga', numero: 31, nome: 'Gálio' },
  { simbolo: 'Ti', numero: 22, nome: 'Titânio' },
  { simbolo: 'V', numero: 23, nome: 'Vanádio' },
  { simbolo: 'O', numero: 8, nome: 'Oxigênio' }
];

const ATALHOS = [
  { para: '/', texto: 'Página inicial' },
  { para: '/gerador', texto: 'Gerador Braille 3D' },
  { para: '/moleculas', texto: 'Gerador de Moléculas' },
  { para: '/ionicos', texto: 'Blocos Iônicos' },
  { para: '/giroscopios', texto: 'Giroscópios Atômicos' },
  { para: '/reguas', texto: 'Réguas Químicas' },
  { para: '/dados-radioativos', texto: 'Dados Radioativos' },
  { para: '/instrucoes', texto: 'Instruções de impressão' }
];

/** Página para endereços que não existem (erro 404). */
const NaoEncontradoTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="Erro 404: teste negativo"
      subtitulo="Procuramos esta página em todos os tubos de ensaio e ela não apareceu."
    />

    <div className="flex flex-wrap justify-center gap-2 sm:gap-3" role="img" aria-label="A palavra NeGaTiVO escrita com os elementos Neônio, Gálio, Titânio, Vanádio e Oxigênio">
      {ELEMENTOS.map(e => (
        <div key={e.simbolo} aria-hidden="true" className="w-16 h-20 sm:w-20 sm:h-24 rounded-lg border-2 flex flex-col items-center justify-center bg-white shadow-sm" style={{ borderColor: theme.corTexto }}>
          <span className="text-[0.625rem] sm:text-xs font-bold self-start pl-2 text-slate-600">{e.numero}</span>
          <span className="text-2xl sm:text-3xl font-black text-slate-900 -mt-1">{e.simbolo}</span>
          <span className="text-[0.5625rem] sm:text-[0.625rem] text-slate-600">{e.nome}</span>
        </div>
      ))}
    </div>

    <p className="text-center font-mono text-lg text-slate-800">Página + endereço errado → ∅ <span className="text-sm text-slate-600">(nenhum produto formado)</span></p>

    <SecaoAba titulo="Para onde você quer ir?" icone={FlaskConical}>
      <p className={TEXTO_ABA}>O link pode estar incompleto ou a página mudou de lugar. Escolha um dos caminhos abaixo:</p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {ATALHOS.map(a => (
          <li key={a.para}>
            <Link to={a.para} className="block px-4 py-3 rounded-lg border bg-white hover:bg-slate-50 font-semibold transition-colors" style={{ borderColor: `${theme.corTexto}60`, color: theme.corTexto }}>
              {a.texto}
            </Link>
          </li>
        ))}
      </ul>
    </SecaoAba>
  </PainelAba>
);

export default NaoEncontradoTab;
