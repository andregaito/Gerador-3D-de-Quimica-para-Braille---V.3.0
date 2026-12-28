import { CanvasTexture, CylinderGeometry, SphereGeometry, Vector3 } from 'three';
import { corDosDetalhes } from '../../gerador3d/cores';
import { distancia, soma, vezes } from '../../moleculas/vetores';

// Medidas, formas e etiquetas comuns às cenas 3D de moléculas (editor e "Estude a molécula").

export const FUNDO = '#e8edf4'; // claro em todos os temas: o carbono é escuro e o hidrogênio, branco
export const COR_ESCOLHIDO = '#c0189a';
export const CAMPO = 35; // graus
export const ESFERA = new SphereGeometry(1, 32, 20);
export const CILINDRO = new CylinderGeometry(1, 1, 1, 16, 1, true);
export const EIXO_Y = new Vector3(0, 1, 0);
export const MESA = 250; // mm, em quadrados de 1 cm, igual à grade do visualizador

const texturas = new Map();
/** Imagem com o símbolo do átomo, na cor que se lê sobre a dele. Com `fundo`, vira uma etiqueta redonda, com índice depois da primeira letra (ou expoente, em "δ+" e "δ−"). */
export function texturaDo(texto, cor, fundo = null) {
  const chave = `${texto} ${cor} ${fundo}`;
  if (!texturas.has(chave)) {
    const tela = document.createElement('canvas');
    tela.width = tela.height = 128;
    const c = tela.getContext('2d');
    c.font = `bold ${texto.length > 3 ? 44 : texto.length > 2 ? 56 : texto.length > 1 ? 72 : 88}px Arial, sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (fundo) { c.fillStyle = fundo; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); }
    c.fillStyle = fundo ? cor : corDosDetalhes(cor);
    if (fundo && texto.length > 1) {
      c.font = 'bold 66px Arial, sans-serif'; c.fillText(texto[0], 47, 60);
      c.font = 'bold 44px Arial, sans-serif'; c.fillText(texto.slice(1), 86, texto[0] === 'δ' ? 42 : 80);
    } else c.fillText(texto, 64, 70);
    texturas.set(chave, new CanvasTexture(tela));
  }
  return texturas.get(chave);
}

/** Centro da molécula e raio da esfera que cabe em volta dela. */
export const limites = ({ atomos }, minimo = 2.8) => {
  const centro = atomos.length ? vezes(atomos.reduce((s, a) => soma(s, a.p), [0, 0, 0]), 1 / atomos.length) : [0, 0, 0];
  return { centro, raio: atomos.reduce((r, a) => Math.max(r, distancia(a.p, centro) + 0.6), minimo) };
};
