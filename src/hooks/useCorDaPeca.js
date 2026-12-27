import { useState } from 'react';

/**
 * Cor da peça na pré-visualização 3D (Blocos Iônicos, Giroscópios, Réguas).
 * Acompanha a cor do site, inclusive a cada passo do modo RGB, até o visitante
 * escolher uma cor só para a peça. Ligar o modo RGB descarta essa escolha: a
 * peça volta a mudar de cor junto com o site.
 *
 * Trocar a cor muda só o material no visualizador; a malha 3D não é recriada.
 */
export function useCorDaPeca(corDoSite, modoRGB) {
  const [corPropria, setCorPropria] = useState(null);

  // Ajuste feito durante a renderização, como recomenda o React, em vez de um
  // useEffect que renderiza duas vezes.
  const [modoRGBAnterior, setModoRGBAnterior] = useState(modoRGB);
  if (modoRGBAnterior !== modoRGB) {
    setModoRGBAnterior(modoRGB);
    if (modoRGB) setCorPropria(null);
  }

  return [corPropria ?? corDoSite, setCorPropria];
}
