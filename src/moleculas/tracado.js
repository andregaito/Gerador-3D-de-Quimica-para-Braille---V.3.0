import { elemento } from './elementos';
import { vizinhos } from './quimica';
import { escalar, norma, perpendicular, soma, sub, unitario, vetorial, vezes } from './vetores';

// Formas da molécula (esferas e varetas), iguais no editor e na peça 3D.
// Aqui tudo está em Å; a peça multiplica pela escala.

export const PADROES_MOLECULA = {
  estilo: 'varetas', // 'varetas' = bolas e varetas; 'cheio' = espaço preenchido
  escala: 15, // mm por Å
  comprimento: 100, // %, alonga ou encurta todas as ligações sem mudar os ângulos
  tamanhoAtomo: 100, // %
  vareta: 100, // %, espessura das ligações (100% = 5 mm na escala inicial)
  basePlana: 1 // mm cortados embaixo, para a peça assentar na mesa
};

const RAIO_BOLA = 0.28; // parte do raio de van der Waals no modelo de bolas e varetas

export const raioDoAtomo = (z, { estilo, tamanhoAtomo }) => elemento(z).vdw * (estilo === 'cheio' ? 1 : RAIO_BOLA) * (tamanhoAtomo / 100);

/** Espessura das ligações em Å. É proporcional à molécula: mudar a escala não a engrossa nem a afina. */
export const raioDaVareta = ({ vareta }) => vareta / 100 / 6;

/** Fator do comprimento das ligações. No espaço preenchido os átomos se encostam, e ele não se aplica. */
export const fatorDoComprimento = ({ estilo, comprimento }) => (estilo === 'cheio' ? 1 : comprimento / 100);

/** A molécula como aparece no editor e na peça, com as ligações alongadas ou encurtadas por igual. */
export function esticar(mol, config) {
  const f = fatorDoComprimento(config);
  return f === 1 ? mol : { ...mol, atomos: mol.atomos.map(a => ({ ...a, p: vezes(a.p, f) })) };
}

/** Largura, profundidade e altura da peça (mm) e diâmetro das ligações simples, antes de gerar. */
export function medidasPrevistas(mol, config) {
  if (!mol.atomos.length) return null;
  const { atomos } = deitar(esticar(mol, config));
  const lados = [0, 1, 2].map(e => (Math.max(...atomos.map(a => a.p[e] + raioDoAtomo(a.z, config))) - Math.min(...atomos.map(a => a.p[e] - raioDoAtomo(a.z, config)))) * config.escala);
  const simples = varetas(mol, config).filter(v => v.ordem === 1).map(v => v.raio);
  return { x: lados[0], y: lados[1], z: Math.max(0, lados[2] - config.basePlana), ligacao: simples.length ? Math.min(...simples) * 2 * config.escala : null };
}

/**
 * Varetas das ligações: [{ a, b, za, zb, ordem, p, m, q, raio }], de centro a centro.
 * `m` é onde a cor de um átomo encontra a do outro: o meio da parte que aparece.
 * Dupla e tripla são duas e três varetas lado a lado, que também se contam pelo tato.
 */
export function varetas(mol, config) {
  if (config.estilo === 'cheio') return [];
  const porId = new Map(mol.atomos.map(a => [a.id, a]));
  const viz = vizinhos(mol);
  const raio = raioDaVareta(config);
  return mol.ligacoes.flatMap(({ a, b, o }) => {
    const [A, B] = [porId.get(a), porId.get(b)];
    const eixo = unitario(sub(B.p, A.p));
    const total = norma(sub(B.p, A.p));
    const aparente = (raioDoAtomo(A.z, config) + total - raioDoAtomo(B.z, config)) / 2;
    const ate = vezes(eixo, Math.min(Math.max(aparente, total * 0.15), total * 0.85));
    const base = { a, b, za: A.z, zb: B.z, ordem: o };
    // As varetas nunca saem para fora da menor bola.
    const limite = Math.min(raioDoAtomo(A.z, config), raioDoAtomo(B.z, config)) * 0.92;
    if (o === 1) return [{ ...base, p: A.p, m: soma(A.p, ate), q: B.p, raio: Math.min(raio, limite) }];
    // As varetas ficam no plano dos vizinhos (o plano da molécula no eteno e no benzeno).
    const outro = [[a, b], [b, a]].flatMap(([x, y]) => viz.get(x).filter(l => l.id !== y).map(l => sub(porId.get(l.id).p, porId.get(x).p)))
      .map(v => sub(v, vezes(eixo, escalar(v, eixo)))).find(v => norma(v) > 0.1);
    const lado = outro ? unitario(outro) : perpendicular(eixo);
    const [fina, afastamento] = o === 2 ? [0.6, 0.95] : [0.46, 1.4];
    const k = Math.min(1, limite / (raio * (fina + afastamento)));
    return (o === 2 ? [-1, 1] : [-1, 0, 1]).map(s => {
      const d = vezes(lado, s * raio * afastamento * k);
      return { ...base, p: soma(A.p, d), m: soma(soma(A.p, d), ate), q: soma(B.p, d), raio: raio * fina * k };
    });
  });
}

/**
 * Gira a molécula para ela deitar na mesa: a direção mais fina vira a altura (Z)
 * e a mais comprida, a largura (X). Usa os eixos principais (método de Jacobi).
 */
export function deitar(mol) {
  const n = mol.atomos.length;
  const c = vezes(mol.atomos.reduce((s, a) => soma(s, a.p), [0, 0, 0]), 1 / n);
  const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  mol.atomos.forEach(a => { const d = sub(a.p, c); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) M[i][j] += d[i] * d[j]; });
  const V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; // linhas = eixos
  for (let volta = 0; volta < 30; volta++) {
    for (const [p, q] of [[0, 1], [0, 2], [1, 2]]) {
      if (Math.abs(M[p][q]) < 1e-12) continue;
      const t = 0.5 * Math.atan2(2 * M[p][q], M[q][q] - M[p][p]);
      const [cs, sn] = [Math.cos(t), Math.sin(t)];
      for (let k = 0; k < 3; k++) { const [x, y] = [M[k][p], M[k][q]]; M[k][p] = cs * x - sn * y; M[k][q] = sn * x + cs * y; }
      for (let k = 0; k < 3; k++) { const [x, y] = [M[p][k], M[q][k]]; M[p][k] = cs * x - sn * y; M[q][k] = sn * x + cs * y; }
      for (let k = 0; k < 3; k++) { const [x, y] = [V[p][k], V[q][k]]; V[p][k] = cs * x - sn * y; V[q][k] = sn * x + cs * y; }
    }
  }
  const ordem = [0, 1, 2].sort((i, j) => M[j][j] - M[i][i]);
  const [ex, ey] = [V[ordem[0]], V[ordem[1]]];
  const ez = vetorial(ex, ey); // sempre um giro, nunca um espelho: a quiralidade é mantida
  return { ...mol, atomos: mol.atomos.map(a => { const d = sub(a.p, c); return { ...a, p: [escalar(d, ex), escalar(d, ey), escalar(d, ez)] }; }) };
}
