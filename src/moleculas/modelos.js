import { adicionarHidrogenios, arrumarGeometria, posicionarGrafo } from './geometria';
import { hidrogeniosFaltando, lerSmiles, vizinhos } from './quimica';
import { deitar } from './tracado';
import { MODELOS } from './listaModelos';
import { POSICOES } from './posicoesModelos';

/** Calcula um modelo a partir do SMILES: hidrogênios e geometria. */
export const calcularModelo = (id) => {
  const grafo = lerSmiles(MODELOS.find(m => m.id === id).smiles);
  // Deitada no plano da tela, para aparecer de frente ao abrir.
  return deitar(arrumarGeometria(adicionarHidrogenios(posicionarGrafo(grafo)), { tentativas: 20, manterLados: false }));
};

/** Átomos e ligações do modelo, com os hidrogênios na mesma ordem de adicionarHidrogenios. */
export function grafoCompleto(smiles) {
  const grafo = lerSmiles(smiles);
  const viz = vizinhos(grafo);
  let id = grafo.atomos.length + 1;
  const pares = grafo.atomos.flatMap(a => Array.from({ length: hidrogeniosFaltando(a, viz.get(a.id).reduce((s, l) => s + l.o, 0)) }, () => ({ a: a.id, b: id++, o: 1 })));
  return { atomos: [...grafo.atomos, ...pares.map(l => ({ id: l.b, z: 1, q: 0 }))], ligacoes: [...grafo.ligacoes, ...pares] };
}

/** Monta um modelo pronto. Os grandes têm as posições guardadas, para abrir na hora também no celular. */
export const montarModelo = (id) => {
  const guardadas = POSICOES[id];
  if (!guardadas) return calcularModelo(id);
  const { atomos, ligacoes } = grafoCompleto(MODELOS.find(m => m.id === id).smiles);
  return { atomos: atomos.map((a, i) => ({ ...a, p: guardadas.slice(i * 3, i * 3 + 3).map(x => x / 1000) })), ligacoes };
};
