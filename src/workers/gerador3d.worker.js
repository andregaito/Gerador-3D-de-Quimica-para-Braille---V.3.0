// Web Worker da geração 3D: monta a malha fora da tela principal, para a
// página não congelar enquanto o JSCAD calcula (issue #10). A página pode
// cancelar a qualquer momento encerrando o worker.
import { executarGeracao } from '../gerador3d/executar';

self.onmessage = async ({ data }) => {
  const { id, tipo, dados } = data;
  try {
    const r = await executarGeracao(tipo, dados);
    // Entrega os arquivos sem copiar (transferência de memória).
    const malhas = (r.partes ?? []).flatMap(p => [p.vertices.buffer, p.indices.buffer]);
    self.postMessage({ id, ok: true, resultado: r }, [r.stl, ...malhas]);
  } catch (e) {
    self.postMessage({ id, ok: false, erro: { name: e?.name || 'Error', message: e?.message || String(e) } });
  }
};
