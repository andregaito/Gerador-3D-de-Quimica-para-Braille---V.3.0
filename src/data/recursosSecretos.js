// ============================================================================
// RECURSOS EM TESTE, ESCONDIDOS DOS VISITANTES
// A Realidade Aumentada das cartas do QuimiCards (MindAR + marcadores .mind)
// ainda é um projeto em teste: o botão "Ativar câmera" não aparece no site.
//
// Para testar no seu navegador, abra o console (F12) numa página do site e rode:
//   localStorage.setItem('qam:arSecreto', 'sim')
// e recarregue a página. Para esconder de novo: localStorage.removeItem('qam:arSecreto')
// Para liberar para todos, mude AR_LIBERADO_PARA_TODOS para true.
// ============================================================================
export const AR_LIBERADO_PARA_TODOS = false;

export function arVisivel() {
  if (AR_LIBERADO_PARA_TODOS) return true;
  try { return window.localStorage.getItem('qam:arSecreto') === 'sim'; } catch { return false; }
}
