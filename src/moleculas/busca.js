import { MODELOS } from './listaModelos';
import { grafoCompleto } from './modelos';
import { resumo } from './quimica';

/** Sem acentos, índices nem sinais: "Ácido p-aminobenzoico" vira "acido p aminobenzoico" e "H₂O" vira "h2o". */
const normalizar = (texto) => texto.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

let indice = null;
const montarIndice = () => MODELOS.map(m => {
  const { formula } = resumo(grafoCompleto(m.smiles));
  const nome = normalizar(m.nome);
  return { ...m, formula, busca: { nome, formula: normalizar(formula).replace(/ /g, ''), tudo: ` ${nome} ${normalizar(m.outros)} ` } };
});

/** Modelos prontos que combinam com o texto (nome, outro nome ou fórmula), do mais parecido para o menos. */
export function buscarModelos(texto) {
  const alvo = normalizar(texto);
  if (!alvo) return [];
  indice ??= montarIndice();
  const junto = alvo.replace(/ /g, '');
  const pontos = ({ busca }) => {
    if (busca.formula === junto) return 0;
    if (busca.nome.startsWith(alvo)) return 1;
    if (busca.tudo.includes(` ${alvo}`)) return 2;
    if (alvo.split(' ').every(p => busca.tudo.includes(p))) return 3;
    if (busca.tudo.replace(/ /g, '').includes(junto)) return 4;
    return /\d/.test(junto) && busca.formula.startsWith(junto) ? 5 : null;
  };
  // MODELOS já está em ordem alfabética, e a ordenação mantém os empates.
  return indice.map(m => [m, pontos(m)]).filter(([, p]) => p !== null).sort((a, b) => a[1] - b[1]).map(([m]) => m);
}
