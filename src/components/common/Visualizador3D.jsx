import { lazy, Suspense } from 'react';

// O Three.js (~800 KB) só é baixado quando existe uma peça para mostrar:
// quem só digita e lê o Braille 2D não paga esse peso.
const StlViewer3D = lazy(() => import('./StlViewer3D'));

/** Visualizador 3D carregado sob demanda, com espaço reservado do mesmo tamanho. */
const Visualizador3D = (props) => (
  <Suspense
    fallback={(
      <div className="w-full bg-slate-900 rounded-lg flex items-center justify-center text-slate-300 text-sm" style={{ height: props.height || 350 }}>
        Carregando o visualizador 3D…
      </div>
    )}
  >
    <StlViewer3D {...props} />
  </Suspense>
);

export default Visualizador3D;
