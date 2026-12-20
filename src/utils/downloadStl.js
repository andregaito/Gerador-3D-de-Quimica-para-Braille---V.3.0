import * as THREE from 'three';
import { STLLoader, STLExporter } from 'three-stdlib';

/**
 * Recarrega a malha STL gerada, reorienta para posição de impressão
 * (deitada, centralizada e apoiada em Z=0) e dispara o download do arquivo
 * .stl final no navegador do usuário.
 *
 * O arquivo é exportado em STL BINÁRIO (cerca de 5x menor que o STL em texto),
 * formato aceito por todos os fatiadores (OrcaSlicer, Cura, PrusaSlicer...).
 *
 * `reorientar: false` mantém a orientação do modelo (para peças que já são
 * geradas deitadas, na posição de impressão, como as Réguas Químicas).
 */
export const baixarModeloSTL = (urlModelo, nomeArquivo, { reorientar = true } = {}) => {
  if (!urlModelo) return;

  const loader = new STLLoader();
  loader.load(urlModelo, (geometry) => {
    if (reorientar) geometry.rotateX(Math.PI / 2);
    geometry.computeBoundingBox();
    const box = geometry.boundingBox;
    const centerX = (box.max.x + box.min.x) / 2;
    const centerY = (box.max.y + box.min.y) / 2;
    geometry.translate(-centerX, -centerY, -box.min.z);

    const mesh = new THREE.Mesh(geometry);
    const exporter = new STLExporter();
    const stlBinario = exporter.parse(mesh, { binary: true });

    const blob = new Blob([stlBinario], { type: 'model/stl' });
    const downloadUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = nomeArquivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Alguns navegadores (Safari) ainda leem o arquivo logo após o clique
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 4000);
    geometry.dispose();
  });
};
