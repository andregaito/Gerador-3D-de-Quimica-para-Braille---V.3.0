import { geometries } from '@jscad/modeling';

const { geom3 } = geometries;

const PRECISAO = 1e4; // vértices a menos de 0,0001 mm viram o mesmo ponto

const TOLERANCIA = 1e-3; // mm: distância máxima de um vértice até a aresta em que ele encosta

/**
 * Fecha as emendas que o corte das letras deixa na malha: onde um triângulo tem
 * uma aresta inteira e o vizinho tem a mesma aresta dividida em pedaços, divide
 * o primeiro nos mesmos pontos. A forma não muda, mas o fatiador recebe um
 * sólido fechado e não precisa consertar nada ao abrir.
 */
function fecharEmendas(vertices, triangulos) {
  const ponto = (i) => [vertices[i * 3], vertices[i * 3 + 1], vertices[i * 3 + 2]];
  let atuais = triangulos;
  for (let passada = 0; passada < 8; passada++) {
    // Aresta aberta: a -> b sem o vizinho b -> a.
    const saldo = new Map();
    const total = vertices.length / 3;
    const chave = (a, b) => a * total + b;
    atuais.forEach(t => t.forEach((a, k) => { const c = chave(a, t[(k + 1) % 3]); saldo.set(c, (saldo.get(c) || 0) + 1); }));
    const aberta = (a, b) => (saldo.get(chave(a, b)) || 0) > (saldo.get(chave(b, a)) || 0);

    const naBorda = new Set();
    atuais.forEach(t => t.forEach((a, k) => { const b = t[(k + 1) % 3]; if (aberta(a, b)) { naBorda.add(a); naBorda.add(b); } }));
    if (!naBorda.size) break;
    const candidatos = [...naBorda].map(i => [i, ...ponto(i)]).sort((p, q) => p[1] - q[1]);
    const primeiroComX = (x) => {
      let ini = 0; let fim = candidatos.length;
      while (ini < fim) { const meio = (ini + fim) >> 1; if (candidatos[meio][1] < x) ini = meio + 1; else fim = meio; }
      return ini;
    };
    const pontosNaAresta = (a, b) => {
      const pa = ponto(a); const pb = ponto(b);
      const d = pb.map((n, e) => n - pa[e]);
      const comprimento2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
      const achados = [];
      const xMax = Math.max(pa[0], pb[0]) + TOLERANCIA;
      for (let k = primeiroComX(Math.min(pa[0], pb[0]) - TOLERANCIA); k < candidatos.length && candidatos[k][1] <= xMax; k++) {
        const [i, x, y, z] = candidatos[k];
        if (i === a || i === b) continue;
        const t = ((x - pa[0]) * d[0] + (y - pa[1]) * d[1] + (z - pa[2]) * d[2]) / comprimento2;
        if (t <= 0 || t >= 1) continue;
        const dist2 = (pa[0] + t * d[0] - x) ** 2 + (pa[1] + t * d[1] - y) ** 2 + (pa[2] + t * d[2] - z) ** 2;
        if (dist2 < TOLERANCIA ** 2) achados.push([t, i]);
      }
      return achados.sort((p, q) => p[0] - q[0]).map(p => p[1]);
    };

    let dividiu = false;
    const novos = [];
    atuais.forEach(t => {
      for (let k = 0; k < 3; k++) {
        const a = t[k]; const b = t[(k + 1) % 3]; const c = t[(k + 2) % 3];
        if (!aberta(a, b)) continue;
        const meio = pontosNaAresta(a, b);
        if (!meio.length) continue;
        dividiu = true;
        if (meio.includes(c)) return; // triângulo sem área: sai, e o vizinho se divide no lugar dele
        const cadeia = [a, ...meio, b];
        for (let i = 0; i < cadeia.length - 1; i++) novos.push([cadeia[i], cadeia[i + 1], c]);
        return; // as outras arestas ficam para a próxima passada
      }
      novos.push(t);
    });
    atuais = novos;
    if (!dividiu) break;
  }
  return atuais;
}

/**
 * Tira os pares de triângulos iguais virados um para o outro: são películas sem
 * espessura, que sobram das emendas e confundem o conserto do fatiador.
 */
function tirarPeliculas(triangulos) {
  const porPontos = new Map(); // três pontos -> [virados para um lado, para o outro]
  triangulos.forEach(t => {
    const [a, b, c] = t;
    const chave = [...t].sort((p, q) => p - q).join(' ');
    let lados = porPontos.get(chave);
    if (!lados) porPontos.set(chave, lados = [[], []]);
    const crescente = (a < b && b < c) || (b < c && c < a) || (c < a && a < b);
    lados[crescente ? 0 : 1].push(t);
  });
  return [...porPontos.values()].flatMap(([um, outro]) => {
    const pares = Math.min(um.length, outro.length);
    return [...um.slice(pares), ...outro.slice(pares)];
  });
}

/** Malha indexada e fechada de um sólido: { vertices: Float32Array, indices: Uint32Array }. */
export function malhaIndexada(geometria) {
  const ids = new Map();
  const vertices = []; const triangulos = [];
  const idDo = (p) => {
    const q = p.map(n => Math.round(n * PRECISAO) / PRECISAO + 0); // + 0: evita "-0"
    const chave = q.join(' ');
    let id = ids.get(chave);
    if (id === undefined) { id = ids.size; ids.set(chave, id); vertices.push(...q); }
    return id;
  };
  geom3.toPolygons(geometria).forEach(({ vertices: v }) => {
    const face = v.map(idDo);
    for (let i = 1; i < face.length - 1; i++) {
      const [a, b, c] = [face[0], face[i], face[i + 1]];
      if (a !== b && b !== c && a !== c) triangulos.push([a, b, c]);
    }
  });
  return { vertices: new Float32Array(vertices), indices: new Uint32Array(tirarPeliculas(fecharEmendas(vertices, triangulos)).flat()) };
}

/** Partes da peça colorida prontas para o visualizador e para o arquivo 3MF. */
export const montarPartes = (partes) => partes.map(({ nome, detalhe, geometria }) => ({ nome, detalhe, ...malhaIndexada(geometria) }));
