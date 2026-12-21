import { useEffect, useRef, useState } from 'react';
import { gerarNoWorker, cancelarGeracao } from '../gerador3d/cliente';

/**
 * Estado do modelo 3D de uma ferramenta (Gerador Braille, Blocos Iônicos,
 * Giroscópios, Réguas), igual para todas:
 *
 * - `gerar(tipo, dados, chave)`: gera no Web Worker; a página continua respondendo.
 * - `cancelar()`: interrompe uma geração demorada.
 * - `desatualizado`: o visitante mudou o texto ou as medidas depois de gerar.
 *   O botão de download fica bloqueado até gerar de novo, para nunca baixar
 *   uma peça diferente da que está na tela (issue #3).
 * - `baixar(nomeArquivo)`: baixa exatamente o STL que está no visualizador.
 */
export function useModelo3D(chaveAtual) {
  const [modelo, setModelo] = useState(null); // { url, stl, medidas, info, chave }
  const [gerando, setGerando] = useState(false);
  const urlAtual = useRef(null);
  const geracaoAtual = useRef(0);

  // Libera o arquivo da memória quando a página é desmontada.
  useEffect(() => () => { if (urlAtual.current) URL.revokeObjectURL(urlAtual.current); }, []);

  const descartar = () => {
    if (urlAtual.current) URL.revokeObjectURL(urlAtual.current);
    urlAtual.current = null;
    setModelo(null);
  };

  /** Gera a peça. Devolve o resultado (ou lança o erro do gerador). */
  const gerar = async (tipo, dados, chave = chaveAtual) => {
    const minhaGeracao = ++geracaoAtual.current;
    setGerando(true);
    descartar();
    try {
      const r = await gerarNoWorker(tipo, dados);
      if (minhaGeracao !== geracaoAtual.current) return null; // outra geração começou depois
      const url = URL.createObjectURL(new Blob([r.stl], { type: 'model/stl' }));
      urlAtual.current = url;
      setModelo({ url, stl: r.stl, medidas: r.medidas, info: r.info, chave });
      return r;
    } finally {
      if (minhaGeracao === geracaoAtual.current) setGerando(false);
    }
  };

  const cancelar = () => {
    geracaoAtual.current++;
    cancelarGeracao();
    setGerando(false);
  };

  const baixar = (nomeArquivo) => {
    if (!modelo || modelo.chave !== chaveAtual) return false;
    const url = URL.createObjectURL(new Blob([modelo.stl], { type: 'model/stl' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = nomeArquivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Alguns navegadores (Safari) ainda leem o arquivo logo após o clique.
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  };

  return {
    modelo,
    stlUrl: modelo?.url ?? null,
    medidas: modelo?.medidas ?? null,
    gerando,
    desatualizado: !!modelo && modelo.chave !== chaveAtual,
    gerar, cancelar, baixar, descartar
  };
}
