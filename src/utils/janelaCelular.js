// ============================================================================
// LARGURA DO SITE NO CELULAR
// Em telas estreitas, o navegador monta a página com 750 px de largura e a
// encolhe para caber no aparelho. É o mesmo visual do Chrome com zoom de 50%:
// frases inteiras por linha, menu em duas linhas e bem menos rolagem.
// Tablets e computadores seguem com a largura do próprio aparelho, e o zoom com
// os dedos continua liberado. Para letras maiores no celular, diminua o número.
// ============================================================================
export const LARGURA_MINIMA = 750;

// No modo de alto contraste (baixa visão) a página é bem menos encolhida: junto
// com as letras maiores do index.css, o texto fica com quase o dobro do normal.
export const LARGURA_LETRAS_GRANDES = 480;

const NORMAL = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes';
// Sem initial-scale: com ele, o navegador abriria a página já aproximada.
const reduzida = (largura) => `width=${largura}, maximum-scale=5.0, user-scalable=yes`;

/** Conteúdo da <meta name="viewport"> para um aparelho com essa largura de tela. */
export const viewportPara = (larguraDaTela, letrasGrandes = false) => {
  const minima = letrasGrandes ? LARGURA_LETRAS_GRANDES : LARGURA_MINIMA;
  return larguraDaTela > 0 && larguraDaTela < minima ? reduzida(minima) : NORMAL;
};

const definir = (conteudo) => document.querySelector('meta[name="viewport"]')?.setAttribute('content', conteudo);

let cameraAberta = false;
let letrasGrandes = false;
const ajustar = () => definir(cameraAberta ? NORMAL : viewportPara(window.screen.width, letrasGrandes));

/** Liga o ajuste ao abrir o site e refaz a conta quando o aparelho gira ou desdobra. */
export function iniciarJanelaCelular() {
  ajustar();
  window.screen.orientation?.addEventListener?.('change', ajustar);
}

/** Liga ou desliga as letras grandes do modo de alto contraste. */
export function definirLetrasGrandes(ligar) {
  if (letrasGrandes === ligar) return;
  letrasGrandes = ligar;
  ajustar();
}

/**
 * A câmera da Realidade Aumentada precisa da largura real do aparelho.
 * Devolve a função que volta ao normal quando a câmera fecha.
 */
export function usarLarguraDoAparelho() {
  cameraAberta = true;
  ajustar();
  return () => { cameraAberta = false; ajustar(); };
}
