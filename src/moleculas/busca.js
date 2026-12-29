import { GRUPOS, MODELOS } from './listaModelos';
import { grafoCompleto } from './modelos';
import { resumo } from './quimica';

/** Sem acentos, índices nem sinais: "Ácido p-aminobenzoico" vira "acido p aminobenzoico" e "H₂O" vira "h2o". */
const normalizar = (texto) => texto.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

let indice = null;
const montarIndice = () => MODELOS.map(m => {
  const { formula } = resumo(grafoCompleto(m.smiles));
  const nome = normalizar(m.nome);
  return { ...m, formula, busca: { nome, formula: normalizar(formula).replace(/ /g, ''), tudo: ` ${nome} ${normalizar(m.outros)} `, secoes: ` ${m.grupos.map(normalizar).join(' | ')}` } };
});
/** MODELOS com a fórmula de cada um. Calculado uma vez só, no primeiro uso. */
export const modelosComFormula = () => (indice ??= montarIndice());

let secoes = null;
const montarSecoes = () => {
  let inicio = 0;
  return GRUPOS.map(nome => {
    const secao = { nome, inicio, modelos: modelosComFormula().filter(m => m.grupos.includes(nome)) };
    inicio += secao.modelos.length;
    return secao;
  });
};
/** A lista inteira, por seção: [{ nome, inicio, modelos }]. `inicio` é a posição da primeira molécula dela na lista corrida. */
export const modelosPorSecao = () => (secoes ??= montarSecoes());

/** Modelos prontos que combinam com o texto (nome, outro nome, fórmula ou seção), do mais parecido para o menos. */
export function buscarModelos(texto) {
  const alvo = normalizar(texto);
  if (!alvo) return [];
  const junto = alvo.replace(/ /g, '');
  const pontos = ({ busca }) => {
    if (busca.formula === junto) return 0;
    if (busca.nome.startsWith(alvo)) return 1;
    if (busca.tudo.includes(` ${alvo}`)) return 2;
    if (alvo.split(' ').every(p => busca.tudo.includes(p))) return 3;
    if (busca.tudo.replace(/ /g, '').includes(junto)) return 4;
    if (/\d/.test(junto) && busca.formula.startsWith(junto)) return 5;
    return busca.secoes.includes(` ${alvo}`) ? 6 : null;
  };
  // MODELOS já está em ordem alfabética, e a ordenação mantém os empates.
  return modelosComFormula().map(m => [m, pontos(m)]).filter(([, p]) => p !== null).sort((a, b) => a[1] - b[1]).map(([m]) => m);
}
