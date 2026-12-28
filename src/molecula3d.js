import Module from 'manifold-3d';
import wasmUrl from 'manifold-3d/manifold.wasm?url';
import { elemento } from './moleculas/elementos';
import { deitar, esticar, raioDoAtomo, varetas } from './moleculas/tracado';
import { soma, sub, vezes, norma, unitario, perpendicular, vetorial } from './moleculas/vetores';

/**
 * Peça 3D de uma molécula: esferas e varetas unidas em um sólido fechado, e a
 * mesma peça separada por elemento, cada um com a sua cor.
 *
 * As uniões e os cortes usam a biblioteca Manifold (WebAssembly), que sempre
 * devolve malhas fechadas. O JSCAD das outras peças seria lento com dezenas de
 * esferas e deixaria emendas abertas.
 */

let carregando = null;
const carregarManifold = () => {
  // No navegador o arquivo vem do próprio site; no Node (testes) a biblioteca acha o dela.
  carregando ??= Module(typeof self === 'undefined' ? {} : { locateFile: () => wasmUrl })
    .then(m => { m.setup(); return m; })
    .catch(e => { carregando = null; throw e; });
  return carregando;
};

const PINO = 3; // mm que uma cor entra na outra, no meio da vareta, para a emenda não soltar
const RAIO_PINO = 0.55; // parte do raio da vareta

const LASCA = 0.01; // mm³

const malhaDe = (solido) => {
  const { numProp, vertProperties, triVerts } = solido.getMesh();
  const total = vertProperties.length / numProp;
  const vertices = new Float32Array(total * 3);
  for (let i = 0; i < total; i++) for (let e = 0; e < 3; e++) vertices[i * 3 + e] = vertProperties[i * numProp + e];
  return { vertices, indices: new Uint32Array(triVerts) };
};

export async function gerarMolecula(molecula, config) {
  const { Manifold } = await carregarManifold();
  const criados = []; // a memória do WebAssembly não é liberada sozinha
  const guardar = (m) => { criados.push(m); return m; };
  try {
    const mol = deitar(esticar(molecula, config));
    const { escala } = config;
    const lados = mol.atomos.length > 40 ? 32 : 48;

    const cilindro = (p, q, raio) => {
      const z = unitario(sub(q, p));
      const x = perpendicular(z); const y = vetorial(z, x);
      return guardar(guardar(Manifold.cylinder(norma(sub(q, p)), raio, raio, Math.max(16, lados / 2)))
        .transform([...x, 0, ...y, 0, ...z, 0, ...p, 1]));
    };

    // Átomos mais pesados primeiro: é deles o pino que entra na vareta do vizinho.
    const elementos = [...new Set(mol.atomos.map(a => a.z))].sort((a, b) => b - a);
    const solidos = new Map(elementos.map(z => [z, []]));
    mol.atomos.forEach(a => solidos.get(a.z).push(guardar(guardar(Manifold.sphere(raioDoAtomo(a.z, config) * escala, lados)).translate(vezes(a.p, escala)))));
    varetas(mol, config).forEach(v => {
      const [p, meio, q, raio] = [vezes(v.p, escala), vezes(v.m, escala), vezes(v.q, escala), v.raio * escala];
      if (v.za === v.zb) { solidos.get(v.za).push(cilindro(p, q, raio)); return; }
      // Metade de cada cor, com um pino no meio.
      const eixo = unitario(sub(q, p));
      solidos.get(v.za).push(cilindro(p, meio, raio));
      solidos.get(v.zb).push(cilindro(meio, q, raio));
      const doPrimeiro = v.za > v.zb;
      const alcance = Math.min(PINO, norma(sub(doPrimeiro ? q : p, meio)) * 0.8);
      const fim = soma(meio, vezes(eixo, doPrimeiro ? alcance : -alcance));
      const dentro = soma(meio, vezes(eixo, doPrimeiro ? -0.5 : 0.5));
      solidos.get(doPrimeiro ? v.za : v.zb).push(cilindro(dentro, fim, raio * RAIO_PINO));
    });

    const inteiros = elementos.map(z => guardar(Manifold.union(solidos.get(z))));
    const tudo = guardar(Manifold.union(inteiros));
    const caixa = tudo.boundingBox();
    const corte = caixa.min[2] + config.basePlana;
    const centro = [-(caixa.min[0] + caixa.max[0]) / 2, -(caixa.min[1] + caixa.max[1]) / 2, -corte];
    // Onde varetas grossas se cruzam podem sobrar lascas sem volume, que o fatiador conta como peças.
    const semLascas = (m) => {
      const pedacos = m.decompose().map(guardar);
      const inteiros = pedacos.filter(p => p.volume() > LASCA);
      return inteiros.length === pedacos.length ? m : guardar(Manifold.union(inteiros));
    };
    const acabar = (m) => semLascas(guardar((config.basePlana > 0 ? guardar(m.trimByPlane([0, 0, 1], corte)) : m).translate(centro)));

    const peca = acabar(tudo);
    const { min, max } = peca.boundingBox();
    // Cada cor perde o que já é da cor anterior: as partes se encostam sem se sobrepor.
    let ocupado = null;
    const partes = elementos.map((z, i) => {
      const livre = ocupado ? guardar(inteiros[i].subtract(ocupado)) : inteiros[i];
      ocupado = ocupado ? guardar(ocupado.add(inteiros[i])) : inteiros[i];
      const e = elemento(z);
      return { nome: e.nome, cor: e.cor, ...malhaDe(acabar(livre)) };
    }).filter(p => p.indices.length);
    return { malha: malhaDe(peca), partes, medidas: [0, 1, 2].map(i => max[i] - min[i]) };
  } finally {
    criados.forEach(m => m.delete());
  }
}
