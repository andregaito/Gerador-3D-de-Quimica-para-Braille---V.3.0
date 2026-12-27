/** Arestas sem a face vizinha: 0 quando o sólido está fechado. */
export const arestasAbertas = ({ indices }) => {
  const saldo = new Map();
  for (let i = 0; i < indices.length; i += 3) {
    const t = indices.slice(i, i + 3);
    t.forEach((a, k) => {
      const b = t[(k + 1) % 3];
      const [chave, sentido] = a < b ? [`${a} ${b}`, 1] : [`${b} ${a}`, -1];
      saldo.set(chave, (saldo.get(chave) || 0) + sentido);
    });
  }
  return [...saldo.values()].filter(n => n !== 0).length;
};
