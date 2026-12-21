/**
 * Ponte entre as páginas e o Web Worker da geração 3D.
 *
 * - `gerarNoWorker(tipo, dados)` devolve uma Promise com { stl, medidas, info }.
 * - `cancelarGeracao()` encerra o worker na hora (botão "Cancelar") e a
 *   Promise pendente é rejeitada com um erro de nome 'GeracaoCancelada'.
 * - Sem suporte a Worker (ou se o worker não carregar), a geração roda na
 *   tela principal, como até a versão 3.8: mais lenta para a página, mas funciona.
 */

let worker = null;
let proximoId = 1;
const pendentes = new Map();
let workerIndisponivel = typeof Worker === 'undefined';

const erroComNome = ({ name, message }) => {
  const e = new Error(message);
  e.name = name;
  return e;
};

function obterWorker() {
  if (workerIndisponivel) return null;
  if (worker) return worker;
  try {
    worker = new Worker(new URL('../workers/gerador3d.worker.js', import.meta.url), { type: 'module' });
  } catch {
    workerIndisponivel = true;
    return null;
  }
  worker.onmessage = ({ data }) => {
    const p = pendentes.get(data.id);
    if (!p) return;
    pendentes.delete(data.id);
    if (data.ok) p.resolve(data.resultado);
    else p.reject(erroComNome(data.erro));
  };
  // Falha ao carregar o script do worker (navegador antigo, rede): as gerações
  // pendentes são refeitas na tela principal e o worker não é usado de novo.
  worker.onerror = (ev) => {
    ev.preventDefault?.();
    workerIndisponivel = true;
    worker?.terminate();
    worker = null;
    const lista = [...pendentes.values()];
    pendentes.clear();
    lista.forEach(p => gerarNaTelaPrincipal(p.tipo, p.dados).then(p.resolve, p.reject));
  };
  return worker;
}

async function gerarNaTelaPrincipal(tipo, dados) {
  // Dá tempo do navegador desenhar o estado "Gerando" antes do cálculo pesado.
  await new Promise(resolve => setTimeout(resolve, 50));
  const { executarGeracao } = await import('./executar');
  return executarGeracao(tipo, dados);
}

export function gerarNoWorker(tipo, dados) {
  const w = obterWorker();
  if (!w) return gerarNaTelaPrincipal(tipo, dados);
  const id = proximoId++;
  return new Promise((resolve, reject) => {
    pendentes.set(id, {
      tipo, dados, resolve,
      reject: (erro) => {
        // O worker não tem canvas para desenhar texto (navegador sem
        // OffscreenCanvas): refaz esta geração na tela principal.
        if (erro?.name === 'SemCanvas') gerarNaTelaPrincipal(tipo, dados).then(resolve, reject);
        else reject(erro);
      }
    });
    w.postMessage({ id, tipo, dados });
  });
}

/** Interrompe a geração em andamento (o worker é recriado na próxima). */
export function cancelarGeracao() {
  if (worker) { worker.terminate(); worker = null; }
  const lista = [...pendentes.values()];
  pendentes.clear();
  lista.forEach(p => p.reject(erroComNome({ name: 'GeracaoCancelada', message: 'Geração cancelada.' })));
}
