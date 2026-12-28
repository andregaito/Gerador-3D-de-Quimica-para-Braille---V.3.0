// Ponte entre a página e o Web Worker de "Estude a molécula".

let worker = null;
let proximo = 1;
const pendentes = new Map();

const falhar = (name, message) => {
  const lista = [...pendentes.values()];
  pendentes.clear();
  lista.forEach(p => p.reject(Object.assign(new Error(message), { name })));
};

/** Pede uma conta (ver estudar.js). */
export async function pedirEstudo(tipo, mol, opcao) {
  if (!worker) {
    worker = new Worker(new URL('../../workers/estudo.worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => {
      const p = pendentes.get(data.id);
      pendentes.delete(data.id);
      if (data.erro) p?.reject(Object.assign(new Error(data.erro.message), { name: data.erro.name }));
      else p?.resolve(data.resultado);
    };
    worker.onerror = (e) => { e.preventDefault?.(); worker?.terminate(); worker = null; falhar('Error', 'O cálculo não carregou.'); };
  }
  const id = proximo++;
  return new Promise((resolve, reject) => { pendentes.set(id, { resolve, reject }); worker.postMessage({ id, tipo, mol, opcao }); });
}

/** Interrompe as contas em andamento; o worker volta na próxima. */
export function cancelarEstudo() {
  if (!pendentes.size) return;
  worker?.terminate(); worker = null;
  falhar('Cancelado', 'Cálculo cancelado.');
}
