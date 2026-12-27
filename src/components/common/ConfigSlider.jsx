import { useId, useState } from 'react';

/**
 * Barra deslizante com campo numérico ao lado: o valor pode ser ajustado
 * arrastando a barra ou digitando no teclado (setas ↑/↓ também funcionam).
 * O valor digitado é limitado ao intervalo [min, max] ao sair do campo ou
 * apertar Enter. `onChange` recebe um evento com `target.value`, igual ao
 * da barra, então quem usa o componente não precisa mudar nada.
 */
const ConfigSlider = ({ label, value, min, max, step, unit, onChange, cor, unidadeFalada }) => {
  const id = useId();
  const idNumero = `${id}-numero`;
  // Como a unidade é lida pelo leitor de tela (ex.: "mm" vira "milímetros").
  const falada = unidadeFalada ?? (unit === 'mm' ? 'milímetros' : unit);
  const minimo = parseFloat(min);
  const maximo = parseFloat(max);
  // Texto em edição no campo numérico (null = mostrando o valor atual).
  const [rascunho, setRascunho] = useState(null);

  const emitir = (numero) => onChange({ target: { value: String(numero) } });
  const casasDecimais = (String(step).split('.')[1] || '').length;
  const arredondar = (n) => parseFloat(n.toFixed(Math.max(casasDecimais, 2)));

  const aoDigitar = (e) => {
    const texto = e.target.value.replace(',', '.');
    setRascunho(texto);
    const numero = parseFloat(texto);
    // Aplica na hora enquanto o número digitado já é válido e está no intervalo.
    if (Number.isFinite(numero) && numero >= minimo && numero <= maximo) emitir(numero);
  };

  const confirmar = () => {
    if (rascunho === null) return;
    const numero = parseFloat(rascunho);
    if (Number.isFinite(numero)) emitir(arredondar(Math.min(maximo, Math.max(minimo, numero))));
    setRascunho(null);
  };

  const aoTeclar = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); confirmar(); }
    if (e.key === 'Escape') setRascunho(null);
  };

  return (
    <div className="flex flex-col">
      <div className="rotulo-e-valor flex justify-between items-center mb-1 gap-2">
        <label htmlFor={id} className="text-xs font-bold text-slate-600 uppercase">{label}</label>
        <span className="flex items-center gap-1 text-xs font-mono px-1.5 py-0.5 rounded transition-colors" style={{ color: cor, backgroundColor: `${cor}1A`, border: `1px solid ${cor}33` }}>
          <label htmlFor={idNumero} className="sr-only">{`${label}, valor em ${falada}`}</label>
          <input
            id={idNumero}
            type="text" inputMode="decimal"
            value={rascunho ?? String(value)}
            onChange={aoDigitar}
            onBlur={confirmar}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                e.preventDefault();
                const passo = parseFloat(step) * (e.key === 'ArrowUp' ? 1 : -1);
                emitir(arredondar(Math.min(maximo, Math.max(minimo, parseFloat(value) + passo))));
                setRascunho(null);
                return;
              }
              aoTeclar(e);
            }}
            className="w-14 bg-transparent text-right font-mono outline-none focus:bg-white rounded px-0.5"
            style={{ color: cor }}
          />
          <span aria-hidden="true">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range" min={min} max={max} step={step}
        value={value} onChange={(e) => { setRascunho(null); onChange(e); }}
        aria-valuetext={`${value} ${falada}`}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
        style={{ accentColor: cor }}
      />
    </div>
  );
};

export default ConfigSlider;
