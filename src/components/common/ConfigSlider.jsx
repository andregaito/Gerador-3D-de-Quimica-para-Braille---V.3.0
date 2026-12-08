import { useId } from 'react';

const ConfigSlider = ({ label, value, min, max, step, unit, onChange, cor }) => {
  const id = useId();
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center mb-1">
        <label htmlFor={id} className="text-xs font-bold text-slate-600 uppercase">{label}</label>
        <span aria-hidden="true" className="text-xs font-mono px-2 py-0.5 rounded transition-colors" style={{ color: cor, backgroundColor: `${cor}1A`, border: `1px solid ${cor}33` }}>
          {value} {unit}
        </span>
      </div>
      <input
        id={id}
        type="range" min={min} max={max} step={step}
        value={value} onChange={onChange}
        aria-valuetext={`${value} ${unit === 'mm' ? 'milímetros' : unit}`}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
        style={{ accentColor: cor }}
      />
    </div>
  );
};

export default ConfigSlider;
