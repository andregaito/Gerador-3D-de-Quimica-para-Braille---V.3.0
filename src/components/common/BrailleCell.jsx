const Dot = ({ active }) => (
  <div className={`w-2.5 h-2.5 sm:w-4 sm:h-4 rounded-full transition-colors duration-300 ${active ? 'text-slate-800 bg-current shadow-sm' : 'bg-transparent border-[1.5px] sm:border-2 border-slate-400'}`} />
);

// Texto lido pelo leitor de tela: "Letra F, pontos 1 2 4" (ajuda quem está aprendendo Braille)
const descreverPontos = (dots) => {
  if (!dots || dots.length === 0) return 'sem pontos';
  const ordenados = [...dots].sort((a, b) => a - b);
  return `${ordenados.length === 1 ? 'ponto' : 'pontos'} ${ordenados.join(' ')}`;
};

const BrailleCell = ({ dots, label, description }) => {
  return (
    <div className="flex flex-col items-center sm:mx-1 sm:mb-4" role="group" aria-label={`${description}, ${descreverPontos(dots)}`}>
      <div className="grid grid-cols-2 gap-1 sm:gap-1.5 p-1.5 sm:p-2 bg-white rounded-md shadow-sm" aria-hidden="true">
        <Dot active={dots.includes(1)} /> <Dot active={dots.includes(4)} />
        <Dot active={dots.includes(2)} /> <Dot active={dots.includes(5)} />
        <Dot active={dots.includes(3)} /> <Dot active={dots.includes(6)} />
      </div>
      <div className="mt-1.5 sm:mt-2 text-center flex flex-col items-center justify-center" aria-hidden="true">
        <span className="block text-xs sm:text-sm font-bold text-slate-700 h-3 sm:h-5 leading-none">{label}</span>
        <span className="block text-xs text-slate-600 nome-da-cela w-[3.5rem] sm:w-16 leading-tight break-words">{description}</span>
      </div>
    </div>
  );
};

export default BrailleCell;
