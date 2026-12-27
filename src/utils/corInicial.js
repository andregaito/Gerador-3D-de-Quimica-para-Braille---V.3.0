// Cor com que o site abre: azul, ou a que o visitante escolheu na última visita.
export const COR_PADRAO = '#0e52c2';
export const CHAVE_COR = 'qam:corEscolhida';

const CHAVE_ANTIGA = 'qam:corPrincipal';
const PADRAO_ANTIGO = '#511576';

/**
 * Até a versão 3.16.0 o site abria roxo e já gravava o roxo no navegador, mesmo
 * sem ninguém escolher. Por isso o roxo antigo é descartado (abre em azul), e
 * qualquer outra cor gravada foi escolha da pessoa e é mantida.
 */
export function migrarCorAntiga(armazenamento) {
  try {
    const antiga = armazenamento.getItem(CHAVE_ANTIGA);
    if (antiga === null) return;
    if (armazenamento.getItem(CHAVE_COR) === null && JSON.parse(antiga) !== PADRAO_ANTIGO) {
      armazenamento.setItem(CHAVE_COR, antiga);
    }
    armazenamento.removeItem(CHAVE_ANTIGA);
  } catch { /* armazenamento indisponível ou valor inválido: abre em azul */ }
}
