import earcut, { deviation } from 'earcut';
import { geometries } from '@jscad/modeling';
import { malhaIndexada } from './partes';

const { geom3, poly3 } = geometries;

// ============================================================================
// MONTAGEM DIRETA DA PEÇA
//
// Uma placa com letras e bolinhas é feita só de faces planas em alturas
// conhecidas e de paredes retas. Dá para montar a malha triângulo por
// triângulo, sem calcular uniões e cortes de sólidos: as paredes usam os mesmos
// vértices das faces, então a peça já nasce fechada, e um texto longo que
// levava ~10 s sai em uma fração de segundo.
//
// Laços: listas de pontos [x, y] em mm. Os de fora giram no sentido
// anti-horário e os furos (ex.: o miolo do "O") no sentido horário.
//
// Quando a forma não permite a montagem direta, as funções devolvem null e quem
// chama usa os cortes 3D do JSCAD (ver braille3d.js).
// ============================================================================

const DESVIO_AREA = 1e-4; // diferença relativa aceita entre a área da forma e a dos triângulos

const areaAssinada = (laco) => {
  let s = 0;
  for (let i = 0; i < laco.length; i++) {
    const [x0, y0] = laco[i]; const [x1, y1] = laco[(i + 1) % laco.length];
    s += x0 * y1 - x1 * y0;
  }
  return s / 2;
};

const contem = (laco, [x, y]) => {
  let dentro = false;
  for (let i = 0, j = laco.length - 1; i < laco.length; j = i++) {
    const [xi, yi] = laco[i]; const [xj, yj] = laco[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
};

/** Move os laços; com `espelharY`, troca y por -y antes (mantendo o sentido de giro). */
export function moverLacos(lacos, dx, dy, espelharY = false) {
  return lacos.map(l => (espelharY
    ? l.map(([x, y]) => [x + dx, dy - y]).reverse()
    : l.map(([x, y]) => [x + dx, y + dy])));
}

/** Os laços estão todos dentro do retângulo [x0, y0, x1, y1], sem encostar nele? */
export const cabeNoRetangulo = (lacos, [x0, y0, x1, y1], folga = 0.01) =>
  lacos.every(l => l.every(([x, y]) => x > x0 + folga && x < x1 - folga && y > y0 + folga && y < y1 - folga));

/**
 * Separa os laços de um texto em áreas simples, cada uma com os seus furos:
 * `tinta` (as letras) e `fundo` (o que sobra dentro delas, como o miolo do "O").
 * `externos` são os laços que não estão dentro de nenhum outro.
 */
function separarAreas(lacos) {
  const itens = lacos.map(laco => {
    const area = areaAssinada(laco);
    return { laco, tamanho: Math.abs(area), furo: area < 0, dentro: [], pai: null };
  });
  itens.forEach(item => {
    itens.forEach(outro => {
      if (outro.furo !== item.furo && outro.tamanho > item.tamanho
        && (!item.pai || outro.tamanho < item.pai.tamanho) && contem(outro.laco, item.laco[0])) item.pai = outro;
    });
    item.pai?.dentro.push(item.laco);
  });
  if (itens.some(i => i.furo && !i.pai)) return null; // furo solto: contorno inesperado
  const area = (i) => [i.laco, ...i.dentro];
  return {
    tinta: itens.filter(i => !i.furo).map(area),
    fundo: itens.filter(i => i.furo).map(area),
    externos: itens.filter(i => !i.furo && !i.pai).map(i => i.laco)
  };
}

/** Triângulos (anti-horários) de uma área com furos, ou null se a forma se cruza. */
function triangular([externo, ...furos]) {
  const pontos = [externo, ...furos].flat();
  const inicios = [];
  let n = externo.length;
  furos.forEach(f => { inicios.push(n); n += f.length; });
  const plano = pontos.flat();
  const indices = earcut(plano, inicios);
  if (deviation(plano, inicios, 2, indices) > DESVIO_AREA) return null;
  const triangulos = [];
  for (let i = 0; i < indices.length; i += 3) {
    const t = [pontos[indices[i]], pontos[indices[i + 1]], pontos[indices[i + 2]]];
    triangulos.push(areaAssinada(t) < 0 ? t.reverse() : t);
  }
  return triangulos;
}

class FormaInvalida extends Error {}

/** Acumula as faces da peça. */
class Malha {
  constructor() { this.faces = []; }

  /** Área plana na altura z, virada para cima ou para baixo. */
  plano(area, z, paraCima) {
    const triangulos = triangular(area);
    if (!triangulos) throw new FormaInvalida();
    triangulos.forEach(t => {
      const face = t.map(([x, y]) => [x, y, z]);
      this.faces.push(paraCima ? face : face.reverse());
    });
  }

  /** Paredes ao longo de um laço, de z0 a z1 (z0 > z1 vira a parede do avesso). */
  parede(laco, z0, z1) {
    laco.forEach(([ax, ay], i) => {
      const [bx, by] = laco[(i + 1) % laco.length];
      this.faces.push([[ax, ay, z0], [bx, by, z0], [bx, by, z1]], [[ax, ay, z0], [bx, by, z1], [ax, ay, z1]]);
    });
  }

  /** As letras, na altura zTexto, e as paredes que ligam elas à face em z. */
  texto(areas, lacos, z, zTexto, paraCima) {
    areas.tinta.forEach(a => this.plano(a, zTexto, paraCima));
    lacos.forEach(l => (paraCima ? this.parede(l, z, zTexto) : this.parede(l, zTexto, z)));
  }

  /**
   * Uma face da placa com texto: o texto fica em `zTexto` (fora ou dentro do
   * corpo) e o resto em `z`. `furos` são outros laços a deixar abertos na face
   * (as bolinhas, que se fecham sozinhas).
   */
  face(contorno, z, paraCima, detalhe, furos = []) {
    let externos = [];
    if (detalhe) {
      const areas = separarAreas(detalhe.lacos);
      if (!areas) throw new FormaInvalida();
      externos = areas.externos;
      areas.fundo.forEach(a => this.plano(a, z, paraCima));
      this.texto(areas, detalhe.lacos, z, detalhe.z, paraCima);
    }
    this.plano([contorno, ...externos, ...furos], z, paraCima);
  }

  geometria() { return geom3.create(this.faces.map(f => poly3.create(f))); }
}

const tentar = (montar) => {
  try {
    const malha = new Malha();
    montar(malha);
    return malha.geometria();
  } catch (e) {
    if (e instanceof FormaInvalida) return null;
    throw e;
  }
};

/** Texto (laços) extrudado de z0 a z1. */
export const extrudarLacos = (lacos, z0, z1) => tentar(malha => {
  const areas = separarAreas(lacos);
  if (!areas) throw new FormaInvalida();
  areas.tinta.forEach(a => { malha.plano(a, z0, false); malha.plano(a, z1, true); });
  lacos.forEach(l => malha.parede(l, z0, z1));
});

/** Laços que contornam um grupo de triângulos vizinhos (índices dos vértices). */
function contornosDe(triangulos) {
  const chave = (a, b) => `${a} ${b}`;
  const arestas = new Set(triangulos.flatMap(([a, b, c]) => [chave(a, b), chave(b, c), chave(c, a)]));
  const proximo = new Map();
  for (const [a, b, c] of triangulos) {
    for (const [de, para] of [[a, b], [b, c], [c, a]]) {
      if (arestas.has(chave(para, de))) continue; // aresta entre dois triângulos do grupo
      if (proximo.has(de)) return null; // dois contornos se tocam num ponto
      proximo.set(de, para);
    }
  }
  const lacos = [];
  while (proximo.size) {
    const [inicio] = proximo.keys();
    const laco = [];
    for (let v = inicio; proximo.has(v);) { laco.push(v); const p = proximo.get(v); proximo.delete(v); v = p; }
    lacos.push(laco);
  }
  return lacos;
}

const seCruzam = (a, b, c, d) => {
  const lado = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return lado(a, b, c) * lado(a, b, d) <= 0 && lado(c, d, a) * lado(c, d, b) <= 0;
};

const lacosSeCruzam = (um, outro) => um.some((a, i) => {
  const b = um[(i + 1) % um.length];
  return outro.some((c, j) => seCruzam(a, b, c, outro[(j + 1) % outro.length]));
});

/**
 * Aplica um texto (laços) numa face plana de um sólido qualquer: a face que
 * está na altura `z`, virada para cima ou para baixo. O texto vai até `zTexto`:
 * para fora da peça fica em relevo, para dentro fica gravado.
 * Devolve null se o texto não couber inteiro na face.
 */
export function aplicarTexto(solido, { lacos, z, zTexto, paraCima }) {
  const { vertices, indices } = malhaIndexada(solido);
  const ponto = (i) => [vertices[i * 3], vertices[i * 3 + 1], vertices[i * 3 + 2]];
  const naFace = []; const resto = [];
  for (let i = 0; i < indices.length; i += 3) {
    const t = [...indices.subarray(i, i + 3)];
    const pontos = t.map(ponto);
    // Uma parede fininha pode ter os três pontos quase na mesma altura: só vale a face virada para o lado certo.
    const plana = pontos.every(p => Math.abs(p[2] - z) < 1e-4);
    if (plana && (areaAssinada(pontos) >= 0) === paraCima) naFace.push(paraCima ? t : t.reverse()); else resto.push(pontos);
  }
  const contornos = contornosDe(naFace)?.map(l => l.map(i => ponto(i).slice(0, 2)));
  if (!contornos?.length) return null;
  const areas = separarAreas(lacos);
  if (!areas || contornos.some(c => lacos.some(l => lacosSeCruzam(c, l)))) return null;
  // Sem cruzamento, basta olhar um ponto de cada letra: dentro da face e fora dos furos dela.
  const dentroDaFace = (p) => contornos.filter(c => contem(c, p)).length % 2 === 1;
  if (!areas.externos.every(l => dentroDaFace(l[0]) && !contornos.some(c => contem(l, c[0])))) return null;

  return tentar(malha => {
    const face = separarAreas([...contornos, ...areas.externos.map(l => [...l].reverse())]);
    if (!face) throw new FormaInvalida();
    malha.faces.push(...resto);
    [...face.tinta, ...areas.fundo].forEach(a => malha.plano(a, z, paraCima));
    malha.texto(areas, lacos, z, zTexto, paraCima);
  });
}

/**
 * Placa de Z = 0 a `espessura`, ou null se não der para montar direto.
 * - `contorno`: laço de fora. `lateral`: faces prontas da lateral (bordas
 *   arredondadas); sem ela, a lateral é reta.
 * - `frente` e `verso`: { lacos, z }, o texto de cada face e a altura dele
 *   (dentro da placa: gravado; fora: em relevo).
 * - `bolinhas`: { centros, perfil, lados }, em relevo na frente. `perfil` são os
 *   pontos [raio, altura] da base até o topo.
 * O texto e as bolinhas não podem se tocar nem encostar no contorno.
 */
export const montarPlaca = ({ contorno, lateral = null, espessura, frente = null, verso = null, bolinhas = null }) => tentar(malha => {
  const furos = [];
  if (bolinhas) {
    const { centros, perfil, lados } = bolinhas;
    const voltas = Array.from({ length: lados }, (_, i) => [Math.cos((2 * Math.PI * i) / lados), Math.sin((2 * Math.PI * i) / lados)]);
    centros.forEach(([cx, cy]) => {
      const aneis = perfil.slice(0, -1).map(([r, h]) => voltas.map(([c, s]) => [cx + r * c, cy + r * s, espessura + h]));
      const topo = [cx, cy, espessura + perfil[perfil.length - 1][1]];
      furos.push(aneis[0].map(([x, y]) => [x, y]));
      aneis.forEach((anel, k) => anel.forEach((a, i) => {
        const b = anel[(i + 1) % lados];
        const acima = aneis[k + 1];
        if (!acima) { malha.faces.push([a, b, topo]); return; }
        const c = acima[(i + 1) % lados];
        malha.faces.push([a, b, c], [a, c, acima[i]]);
      }));
    });
  }
  malha.face(contorno, espessura, true, frente, furos);
  malha.face(contorno, 0, false, verso);
  if (lateral) malha.faces.push(...lateral); else malha.parede(contorno, 0, espessura);
});
