import { Mail, GraduationCap, User } from 'lucide-react';
import { EQUIPE } from '../data/equipe';
import { PainelAba, CabecalhoAba, SecaoAba } from '../components/common/PainelAba';

const EquipeTab = ({ theme, corPrincipal, setCorPrincipal }) => (
  <PainelAba id="painel-equipe" theme={theme}>
    <CabecalhoAba
      theme={theme} corPrincipal={corPrincipal} setCorPrincipal={setCorPrincipal}
      titulo="Nossa Equipe"
      subtitulo="Conheça os pesquisadores, desenvolvedores e professores que tornam o projeto Química ao Alcance das Mãos possível."
    />

    <SecaoAba titulo="Pesquisadores e Colaboradores">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EQUIPE.map((membro, index) => (
          <div key={index} className="p-5 rounded-lg bg-white/60 border border-slate-200 shadow-sm transition-shadow flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 hover:shadow-md">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white flex-shrink-0 bg-slate-200 flex items-center justify-center overflow-hidden">
              {membro.foto ? <img src={membro.foto} alt={`Foto de ${membro.nome}`} className="w-full h-full object-cover" /> : <User className="w-12 h-12 text-slate-400" aria-hidden="true" />}
            </div>
            
            <div className="flex-1 space-y-2">
              <div>
                
                <h4 className="text-lg font-bold text-slate-800 leading-tight">{membro.nome}</h4>
                <p className="text-sm font-semibold transition-colors" style={{ color: theme.corPrincipal }}>{membro.titulo}</p>
              </div>
              
              <p className="text-sm text-slate-700 leading-relaxed">{membro.descricao}</p>
              <div className="pt-3 mt-3 border-t border-slate-200/50 flex flex-wrap justify-center sm:justify-start gap-4">
                {membro.email && (<a href={`mailto:${membro.email}`} className="flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"><Mail className="w-3.5 h-3.5 mr-1" />E-mail</a>)}
                {membro.lattes && (<a href={membro.lattes} target="_blank" rel="noopener noreferrer" className="flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"><GraduationCap className="w-3.5 h-3.5 mr-1" />Lattes</a>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SecaoAba>
  </PainelAba>
);

export default EquipeTab;
