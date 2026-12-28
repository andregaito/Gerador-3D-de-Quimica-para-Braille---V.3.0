import { createContext, createElement, useContext } from 'react';

/**
 * Um contexto para cada ferramenta (Gerador Braille, Blocos Iônicos,
 * Giroscópios, Réguas e Moléculas). O estado continua guardado no App (para não perder o
 * que foi digitado ao trocar de página), mas cada página lê só a sua
 * ferramenta, em vez de receber o estado de todas por props.
 */
export const GeradorBrailleContext = createContext(null);
export const BlocoIonicoContext = createContext(null);
export const GiroscopioContext = createContext(null);
export const ReguaContext = createContext(null);
export const MoleculaContext = createContext(null);

const useContextoObrigatorio = (contexto, nome) => {
  const valor = useContext(contexto);
  if (!valor) throw new Error(`${nome} precisa estar dentro do provedor no App.jsx`);
  return valor;
};

export const useGeradorBraille = () => useContextoObrigatorio(GeradorBrailleContext, 'useGeradorBraille');
export const useBlocoIonicoContexto = () => useContextoObrigatorio(BlocoIonicoContext, 'useBlocoIonicoContexto');
export const useGiroscopioContexto = () => useContextoObrigatorio(GiroscopioContext, 'useGiroscopioContexto');
export const useReguaContexto = () => useContextoObrigatorio(ReguaContext, 'useReguaContexto');
export const useMoleculaContexto = () => useContextoObrigatorio(MoleculaContext, 'useMoleculaContexto');

/** Junta os provedores das ferramentas num só componente. */
export function ProvedorFerramentas({ gerador, ionico, giroscopio, regua, molecula, children }) {
  const camadas = [
    [MoleculaContext, molecula],
    [ReguaContext, regua], [GiroscopioContext, giroscopio],
    [BlocoIonicoContext, ionico], [GeradorBrailleContext, gerador]
  ];
  return camadas.reduce((filho, [ctx, valor]) => createElement(ctx.Provider, { value: valor }, filho), children);
}
