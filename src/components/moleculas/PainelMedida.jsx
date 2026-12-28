import { useState } from 'react';
import { medir } from '../../moleculas/edicao';

const formatar = (m) => m.valor.toFixed(m.unidade === 'Å' ? 3 : 1).replace('.', ',');

/** Mostra e muda a distância, o ângulo ou o diedro entre os átomos escolhidos. */
const PainelMedida = ({ molecula, theme }) => {
  const { mol, nomes, selecao, ajustarMedida } = molecula;
  const [rascunho, setRascunho] = useState(null); // { chave, texto }
  const medida = medir(mol, selecao);
  if (!medida) {
    return <p className="text-sm text-slate-700">Toque em 2 átomos para medir a distância, em 3 para o ângulo e em 4 para o ângulo diedro. Arraste um átomo para mudá-lo de lugar.</p>;
  }
  const atual = formatar(medida);
  const chave = `${selecao.join()} ${atual}`;
  const texto = rascunho?.chave === chave ? rascunho.texto : atual;
  const valor = parseFloat(texto.replace(',', '.'));
  const valido = Number.isFinite(valor) && valor >= medida.min && valor <= medida.max;
  return (
    <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); if (valido) ajustarMedida(valor); }}>
      <div>
        <label htmlFor="molMedida" className="block text-xs font-bold text-slate-600 uppercase mb-1">{medida.nome} {selecao.map(id => nomes.get(id)).join('–')} ({medida.unidade})</label>
        <input id="molMedida" type="text" inputMode="decimal" value={texto} onChange={(e) => setRascunho({ chave, texto: e.target.value })}
          aria-invalid={!valido} aria-describedby="molMedidaAjuda"
          className="w-36 px-3 py-2 border border-slate-300 rounded-md font-mono" style={{ backgroundColor: theme.fundoSubCaixa, color: theme.textoSubCaixa }} />
      </div>
      <button type="submit" disabled={!valido} className="px-4 py-2 rounded-md font-semibold disabled:opacity-50" style={{ backgroundColor: theme.corSolida, color: theme.textoSolido }}>Aplicar</button>
      <p id="molMedidaAjuda" className="text-sm text-slate-700 basis-full">De {String(medida.min).replace('-', '−')} a {medida.max} {medida.falada}. O último átomo escolhido se move, junto com o que está ligado depois dele.</p>
    </form>
  );
};

export default PainelMedida;
