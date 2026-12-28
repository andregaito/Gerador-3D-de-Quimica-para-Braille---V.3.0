import { adicionarHidrogenios, arrumarGeometria, posicionarGrafo } from './geometria';
import { lerSmiles } from './quimica';
import { deitar } from './tracado';
import { MODELOS } from './listaModelos';

/** Monta um modelo pronto, com os hidrogênios e a geometria calculados na hora. */
export const montarModelo = (id) => {
  const grafo = lerSmiles(MODELOS.find(m => m.id === id).smiles);
  // Deitada no plano da tela, para aparecer de frente ao abrir.
  return deitar(arrumarGeometria(adicionarHidrogenios(posicionarGrafo(grafo)), { tentativas: 20, manterLados: false }));
};
