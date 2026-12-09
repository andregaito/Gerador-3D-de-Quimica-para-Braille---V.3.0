import { useEffect, useState } from 'react';

/**
 * Igual ao useState, mas guarda o valor no localStorage do navegador para que
 * a escolha do visitante (ex.: cor do tema) continue na próxima visita.
 * Se o navegador bloquear o armazenamento (modo privado), funciona sem salvar.
 */
export function usePersistedState(chave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const salvo = window.localStorage.getItem(chave);
      return salvo !== null ? JSON.parse(salvo) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    try { window.localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* armazenamento indisponível */ }
  }, [chave, valor]);

  return [valor, setValor];
}
