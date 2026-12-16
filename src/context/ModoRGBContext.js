import { createContext, useContext } from 'react';

/**
 * Estado do modo de cores "RGB gamer", compartilhado por todo o site.
 * Fica fora das páginas para que o ciclo de cores não pare ao trocar de aba.
 */
export const ModoRGBContext = createContext({ modoRGB: false, ativarModoRGB: () => {} });

export const useModoRGB = () => useContext(ModoRGBContext);
