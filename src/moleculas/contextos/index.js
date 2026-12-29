/** Contextos das moléculas prontas: quais cada uma tem e o texto de cada um.
 *
 * O índice é leve e vem com a página. Os textos ficam em um arquivo por categoria, que só é
 * baixado quando alguém abre um contexto dela. */
import { CATEGORIAS } from './categorias';
import { INDICE } from './indice';

const TEXTOS = {
  agricola: () => import('./textos/agricola'),
  alimentar: () => import('./textos/alimentar'),
  ambiental: () => import('./textos/ambiental'),
  belico: () => import('./textos/belico'),
  energetico: () => import('./textos/energetico'),
  historico: () => import('./textos/historico'),
  industrial: () => import('./textos/industrial'),
  medicinal: () => import('./textos/medicinal')
};

/** Categorias de contexto da molécula, em ordem alfabética. */
export const contextosDe = (id) => (INDICE[id] ?? []).map(c => CATEGORIAS.find(({ id }) => id === c));

/** Baixa os textos de uma categoria: { molécula: texto }. */
export const baixarTextos = async (categoria) => (await TEXTOS[categoria]()).default;
