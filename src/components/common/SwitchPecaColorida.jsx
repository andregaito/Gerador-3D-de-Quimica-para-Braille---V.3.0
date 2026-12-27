/**
 * Botão switch do visualizador 3D: peça de uma cor só ou colorida (detalhes
 * em outra cor: Braille, letras, elétrons, escala). Mesmo desenho do switch azul/roxo da paleta do site.
 * Muda só a visualização: os dois arquivos podem ser baixados a qualquer hora.
 */
const SwitchPecaColorida = ({ colorida, onChange, corPeca, corDetalhes }) => (
  <div className="flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full border border-slate-300 text-xs font-semibold">
    <span aria-hidden="true" className={colorida ? 'text-slate-600' : 'text-slate-800'}>Monocor</span>
    <button
      type="button" role="switch" aria-checked={colorida}
      aria-label="Ver a peça colorida (desligado: monocor)"
      onClick={() => onChange(!colorida)}
      className="w-11 h-6 rounded-full p-0.5 transition-colors duration-300 relative cursor-pointer flex-shrink-0 border border-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
      style={{ background: colorida ? `linear-gradient(90deg, ${corPeca} 50%, ${corDetalhes} 50%)` : corPeca }}
    >
      <span aria-hidden="true" className={`block w-[18px] h-[18px] bg-[#ffffff] rounded-full shadow-md border border-slate-300 transform transition-transform duration-300 ${colorida ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
    <span aria-hidden="true" className={colorida ? 'text-slate-800' : 'text-slate-600'}>Colorida</span>
  </div>
);

export default SwitchPecaColorida;
