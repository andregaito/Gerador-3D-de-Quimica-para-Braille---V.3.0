// Web Worker de "Estude a molécula": simetria, orbitais, potencial e vibrações,
// fora da tela principal. A página cancela uma conta demorada encerrando o worker.
import { estudar } from '../moleculas/estudo/estudar';

self.onmessage = async ({ data: { id, tipo, mol, opcao } }) => {
  try {
    self.postMessage({ id, resultado: await estudar(tipo, mol, opcao) });
  } catch (e) {
    self.postMessage({ id, erro: { name: e?.name || 'Error', message: e?.message || String(e) } });
  }
};
