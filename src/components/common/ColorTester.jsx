import { useState, useEffect, useRef } from 'react';
import { Palette, Glasses } from 'lucide-react';
import { getTheme, CORES_LINHA_1, CORES_LINHA_2, CORES_ACESSIBILIDADE } from '../../data/theme';
import { useModoRGB } from '../../context/ModoRGBContext';
import SeletorCor from './SeletorCor';

const ColorTester = ({ corPrincipal, setCorPrincipal }) => {
  const [menuAberto, setMenuAberto] = useState(false);
  const [corLivreAberta, setCorLivreAberta] = useState(false);
  // O ciclo RGB roda no App (ver src/App.jsx) para não parar ao trocar de página.
  const { modoRGB: isRainbowMode, ativarModoRGB } = useModoRGB();
  const { corTexto } = getTheme(corPrincipal);
  const isRoxo = corPrincipal === '#511576' && !isRainbowMode;

  // Quem ativou "reduzir movimento" no sistema (sensibilidade visual, enxaqueca,
  // TDAH...) não recebe o efeito arco-íris, que troca a cor do site sem parar.
  const reduzirMovimento = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const coresLinha2 = reduzirMovimento ? CORES_LINHA_2.filter(c => c.hex !== 'rainbow') : CORES_LINHA_2;

  // Fecha o menu ao dar scroll, menos com a Cor Livre aberta (no celular, o
  // teclado que abre para digitar os números rola a página sozinho) e quando o
  // menu não cabe na tela, como nas letras grandes do alto contraste: aí é
  // preciso rolar para alcançar as últimas cores.
  const menuRef = useRef(null);
  useEffect(() => {
    if (!menuAberto || corLivreAberta) return undefined;
    const cabeNaTela = menuRef.current.getBoundingClientRect().bottom <= window.innerHeight;
    const handleScroll = () => {
      if (cabeNaTela || menuRef.current.getBoundingClientRect().bottom < 0) setMenuAberto(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuAberto, corLivreAberta]);

  // Função para lidar com a seleção de uma cor manual
  const handleColorSelect = (hex) => {
    // setCorPrincipal (do App) já desliga o modo RGB ao escolher uma cor sólida.
    if (hex === 'rainbow') ativarModoRGB();
    else setCorPrincipal(hex);
    setMenuAberto(false);
  };

  return (
    <div onKeyDown={(e) => { if (e.key === 'Escape') setMenuAberto(false); }} className="relative flex items-center space-x-2 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full border shadow-sm flex-shrink-0 z-10 transition-colors duration-500" style={{ borderColor: `${corPrincipal}40` }}>
      
      {/* Botão Switch Principal */}
      <button 
        type="button" 
        role="switch"
        aria-checked={isRoxo}
        aria-label="Tema roxo (desligado: tema azul)"
        onClick={() => { setCorPrincipal(isRoxo ? '#0e52c2' : '#511576'); setMenuAberto(false); }} 
        className="w-11 h-6 rounded-full p-0.5 transition-colors duration-300 relative cursor-pointer flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700" 
        style={{ backgroundColor: isRoxo ? '#511576' : '#0e52c2' }}
      >
        <div aria-hidden="true" className={`w-5 h-5 bg-[#ffffff] rounded-full shadow-md transform transition-transform duration-300 ${isRoxo ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>

      {/* Ícone da Paleta */}
      <div className="relative">
        <button type="button" onClick={() => setMenuAberto(!menuAberto)} aria-expanded={menuAberto} aria-haspopup="true" aria-label="Escolher cor do site" className="cursor-pointer text-slate-600 hover:text-slate-800 transition-colors flex items-center justify-center p-1">
          <Palette aria-hidden="true" className="w-5 h-5 transition-colors" style={{ color: (!isRoxo && corPrincipal !== '#0e52c2' && !isRainbowMode) ? corTexto : undefined }} />
        </button>

        {/* Menu Expandido */}
        {menuAberto && (
          <div ref={menuRef} className="absolute top-full right-0 mt-2 p-3 bg-white rounded-xl shadow-xl border-2 flex flex-col gap-3 w-max z-50 animate-fadeIn transition-colors duration-500" style={{ borderColor: corTexto }}>
            <span className="text-xs font-bold text-slate-600 uppercase px-1">Cores Predefinidas</span>
            
            {/* Linha 1 */}
            <div className="flex flex-nowrap items-center gap-2 px-1">
              {CORES_LINHA_1.map(c => (
                <button 
                  key={c.nome} 
                  type="button" 
                  onClick={() => handleColorSelect(c.hex)} 
                  className={`w-7 h-7 rounded-full shadow-sm hover:scale-110 transition-transform flex-shrink-0 ${corPrincipal === c.hex && !isRainbowMode ? 'ring-2 ring-offset-2 ring-slate-400' : ''}`} 
                  style={{ backgroundColor: c.hex }} 
                  title={c.nome} 
                  aria-label={`Cor ${c.nome}`}
                  aria-pressed={corPrincipal === c.hex && !isRainbowMode}
                />
              ))}
            </div>

            {/* Linha 2 */}
            <div className="flex flex-nowrap items-center gap-2 px-1 mt-1">
              {coresLinha2.map(c => (
                <button 
                  key={c.nome} 
                  type="button" 
                  onClick={() => handleColorSelect(c.hex)} 
                  className={`w-7 h-7 rounded-full shadow-sm hover:scale-110 transition-transform flex-shrink-0 ${(corPrincipal === c.hex && !isRainbowMode) || (c.hex === 'rainbow' && isRainbowMode) ? 'ring-2 ring-offset-2 ring-slate-400' : ''} ${c.hex === '#ffffff' ? 'border border-slate-300' : ''}`} 
                  style={c.hex === 'rainbow' ? { background: 'conic-gradient(#ff3b5c, #ff8a00, #ffd400, #3ddc4a, #00d5c8, #1e90ff, #7a5cff, #e040fb, #ff3b5c)' } : { backgroundColor: c.hex }} 
                  title={c.nome} 
                  aria-label={`Cor ${c.nome}`}
                  aria-pressed={c.hex === 'rainbow' ? isRainbowMode : (corPrincipal === c.hex && !isRainbowMode)}
                />
              ))}
            </div>

            {/* Linha 3: acessibilidade (daltonismo e baixa visão) */}
            <span className="text-xs font-bold text-slate-600 uppercase px-1 mt-1">Acessibilidade</span>
            <div className="flex flex-nowrap items-center gap-2 px-1" role="group" aria-label="Cores para daltonismo e alto contraste">
              {CORES_ACESSIBILIDADE.map(c => {
                const ativo = corPrincipal === c.hex && !isRainbowMode;
                return (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => handleColorSelect(c.hex)}
                    className={`relative w-7 h-7 rounded-full shadow-sm hover:scale-110 transition-transform flex-shrink-0 border border-slate-400 flex items-center justify-center ${ativo ? 'ring-2 ring-offset-2 ring-slate-500' : ''}`}
                    style={{ background: `linear-gradient(90deg, ${c.metades[0]} 50%, ${c.metades[1]} 50%)` }}
                    title={c.nome}
                    aria-label={`Cores para ${c.nome}`}
                    aria-pressed={ativo}
                  >
                    <span aria-hidden="true" className="w-4 h-4 rounded-full bg-white/90 text-slate-900 text-[0.625rem] font-black leading-4 flex items-center justify-center shadow">
                      {c.altoContraste ? <Glasses className="w-3 h-3" strokeWidth={3} /> : c.letra}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[0.6875rem] text-slate-600 px-1 max-w-[15rem] leading-snug">P: protanopia · D: deuteranopia · T: tritanopia · A: acromatopsia · óculos: alto contraste para baixa visão.</p>

            <div className="border-t border-slate-100 my-1"></div>
            
            {/* Seletor Livre RGB */}
            <div className="flex items-center justify-between px-1 p-1.5">
              <span className="text-xs font-semibold text-slate-700">Cor Livre (RGB)</span>
              <SeletorCor rotulo="Cor Livre (RGB)" cor={corPrincipal} onChange={setCorPrincipal} onAbrir={setCorLivreAberta} className="w-7 h-7" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorTester;
