import { analisarSimetria } from '../simetria';

// As contas de "Estude a molécula". O MOPAC só é baixado por quem pede um
// cálculo que precisa dele. A última molécula calculada fica guardada.

let guardada = { chave: null };
const doMopac = async (mol) => {
  const chave = JSON.stringify(mol);
  if (guardada.chave !== chave) {
    const { calcular } = await import('./calculo');
    guardada = { chave, base: await calcular(mol) };
  }
  return guardada;
};
const preparo = async (mol) => {
  const atual = await doMopac(mol);
  const superficies = await import('./superficies');
  atual.preparo ??= superficies.preparar(atual.base);
  return { ...superficies, preparo: atual.preparo };
};
const comuns = ({ metodo, posicoes, cargas, dipolo, outraForma }) => ({ metodo, posicoes, cargas, dipolo, outraForma });

const ESTUDOS = {
  async simetria(mol) { return analisarSimetria(mol); },
  async orbitais(mol) {
    const { base } = await doMopac(mol);
    return { ...comuns(base), ocupacao: base.ocupacao, energias: base.bruto.orbitals.map(o => o.energy) };
  },
  async nuvem(mol, k) { const p = await preparo(mol); return p.nuvemDoOrbital(p.preparo, k); },
  async potencial(mol) { const p = await preparo(mol); return { ...comuns(guardada.base), ...p.mapaDoPotencial(p.preparo) }; },
  async vibracoes(mol) {
    const { base } = await doMopac(mol);
    const { vibracoes } = await import('./vibracoes');
    return { ...comuns(base), ...(await vibracoes(mol, base)) };
  }
};

/** tipo: 'simetria', 'orbitais', 'nuvem' (opcao = número do orbital), 'potencial' ou 'vibracoes'. */
export const estudar = (tipo, mol, opcao) => ESTUDOS[tipo](mol, opcao);
