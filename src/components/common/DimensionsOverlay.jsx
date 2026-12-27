const DimensionsOverlay = ({ dimensions, isVisible }) => {
  if (!dimensions || !isVisible) return null;
  return (
    <div aria-hidden="true" className="quadro-dimensoes absolute top-4 left-4 z-10 bg-slate-900/85 backdrop-blur border border-slate-700 p-3 rounded-lg shadow-xl text-white select-none pointer-events-none transition-opacity duration-300">
      <p className="text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider text-center">Dimensões Totais</p>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div><span className="block text-xs text-red-400 font-bold mb-0.5">X (Larg)</span><span className="font-mono font-bold text-[0.8125rem]">{dimensions.x}<span className="text-xs ml-0.5">mm</span></span></div>
        <div><span className="block text-xs text-green-400 font-bold mb-0.5">Y (Alt)</span><span className="font-mono font-bold text-[0.8125rem]">{dimensions.y}<span className="text-xs ml-0.5">mm</span></span></div>
        <div><span className="block text-xs text-blue-400 font-bold mb-0.5">Z (Esp)</span><span className="font-mono font-bold text-[0.8125rem]">{dimensions.z}<span className="text-xs ml-0.5">mm</span></span></div>
      </div>
    </div>
  );
};

export default DimensionsOverlay;
