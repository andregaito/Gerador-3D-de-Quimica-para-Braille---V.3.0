import { analisarSimetria } from '../simetria';

// As contas de "Estude a molécula". O MOPAC só é baixado por quem pede um
// cálculo que precisa dele. A última molécula calculada fica guardada.

let guardada = { chave: null };
const calculada = async (mol) => {
  const chave = JSON.stringify(mol);
  if (guardada.chave !== chave) {
    const { calcular } = await import('./calculo');
    guardada = { chave, base: await calcular(mol) };
  }
  return guardada;
};
const comuns = ({ metodo, posicoes, cargas, dipolo, outraForma }) => ({ metodo, posicoes, cargas, dipolo, outraForma });

const ESTUDOS = {
  async simetria(mol) { return analisarSimetria(mol); },
  async orbitais(mol) {
    const { base } = await calculada(mol);
    return { ...comuns(base), ocupacao: base.ocupacao, energias: base.energias, nomes: base.nomes };
  },
  async nuvem(mol, k) { const { base } = await calculada(mol); return (await import('./superficies')).nuvemDoOrbital(base.preparo, k); },
  async potencial(mol) { const { base } = await calculada(mol); return { ...comuns(base), ...(await import('./superficies')).mapaDoPotencial(base.preparo) }; },
  async vibracoes(mol) {
    const { base } = await calculada(mol);
    const { vibracoes } = await import('./vibracoes');
    return { ...comuns(base), ...(await vibracoes(mol, base)) };
  }
};

/** tipo: 'simetria', 'orbitais', 'nuvem' (opcao = número do orbital), 'potencial' ou 'vibracoes'. */
export const estudar = (tipo, mol, opcao) => ESTUDOS[tipo](mol, opcao);
