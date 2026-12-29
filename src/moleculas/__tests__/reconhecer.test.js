import { describe, expect, test } from 'vitest';
import { VAZIA, apagarAtomo, definirLigacao, ligarNovo, moverAtomo, mudarCarga, novoAtomo, trocarElemento } from '../edicao';
import { adicionarHidrogenios, arrumarGeometria } from '../geometria';
import { MODELOS } from '../listaModelos';
import { grafoCompleto, montarModelo } from '../modelos';
import { reconhecerModelo } from '../reconhecer';
import { escalar, girar, soma, sub, unitario } from '../vetores';

const arrumarTudo = (mol) => arrumarGeometria(adicionarHidrogenios(mol));
const espelhar = (mol) => ({ ...mol, atomos: mol.atomos.map(a => ({ ...a, p: [-a.p[0], a.p[1], a.p[2]] })) });
// Só nestas a posição dos átomos conta; nas outras bastam as ligações, sem calcular a geometria.
const temIsomeria = ({ id, smiles }) => /[@/\\]/.test(smiles) || id === 'cisplatina';
/** Desenha à mão: elementos em linha e as ligações [de, até, ordem], sem hidrogênios. */
const desenhar = (zs, ligacoes) => ({
  atomos: zs.map((z, i) => ({ id: i + 1, z, q: 0, p: [Math.cos(i) * (3 + i / 4), Math.sin(i) * (3 + i / 4), (i % 2) * 0.3] })),
  ligacoes: ligacoes.map(([a, b, o = 1]) => ({ a, b, o }))
});

describe('a molécula da lista continua reconhecida', () => {
  test('ao abrir, cada uma como ela mesma', () => {
    MODELOS.forEach(m => expect(reconhecerModelo(temIsomeria(m) ? montarModelo(m.id) : grafoCompleto(m.smiles)), m.nome).toBe(m.id));
  });

  test.each(MODELOS.filter(temIsomeria).map(m => m.id))('depois de Arrumar tudo: %s', (id) => {
    expect(reconhecerModelo(arrumarTudo(montarModelo(id)))).toBe(id);
  });

  test('ao desfazer à mão uma modificação, e só depois de desfeita', () => {
    const benzeno = montarModelo('benzeno');
    const h = benzeno.ligacoes.find(l => l.a === 1 && benzeno.atomos.find(a => a.id === l.b).z === 1).b;
    const semH = apagarAtomo(benzeno, h);
    expect(reconhecerModelo(semH)).toBeNull();
    expect(reconhecerModelo(adicionarHidrogenios(semH))).toBe('benzeno');

    const fluorado = trocarElemento(benzeno, h, 9);
    expect(reconhecerModelo(fluorado)).toBeNull();
    expect(reconhecerModelo(trocarElemento(fluorado, h, 1))).toBe('benzeno');

    const etanol = montarModelo('etanol');
    const dupla = definirLigacao(etanol, 1, 2, 2);
    expect(reconhecerModelo(dupla)).toBeNull();
    expect(reconhecerModelo(definirLigacao(dupla, 1, 2, 1))).toBe('etanol');
    expect(reconhecerModelo(mudarCarga(etanol, 3, 1))).toBeNull();
    expect(reconhecerModelo(mudarCarga(mudarCarga(etanol, 3, 1), 3, -1))).toBe('etanol');

    const comAtomoSolto = novoAtomo(etanol, 6, [9, 0, 0]);
    expect(reconhecerModelo(comAtomoSolto.mol)).toBeNull();
    expect(reconhecerModelo(apagarAtomo(comAtomoSolto.mol, comAtomoSolto.id))).toBe('etanol');
  });

  test('com um átomo arrastado ou a molécula girada', () => {
    const mostarda = montarModelo('gas-mostarda');
    expect(reconhecerModelo(moverAtomo(mostarda, 1, [4, 4, 4]))).toBe('gas-mostarda');
    const glicose = montarModelo('glicose');
    expect(reconhecerModelo({ ...glicose, atomos: glicose.atomos.map(a => ({ ...a, p: [a.p[1], a.p[2], a.p[0]] })) })).toBe('glicose');
  });
});

describe('a mesma molécula montada à mão', () => {
  test('átomo a átomo, com os hidrogênios do site', () => {
    const c1 = novoAtomo(VAZIA, 6, [0, 0, 0]);
    const c2 = ligarNovo(c1.mol, c1.id, 6);
    const o = ligarNovo(c2.mol, c2.id, 8);
    expect(reconhecerModelo(o.mol)).toBeNull();
    expect(reconhecerModelo(adicionarHidrogenios(o.mol))).toBe('etanol');
  });

  test('com as duplas do anel aromático nos outros lugares', () => {
    const anel = (primeira) => [1, 2, 3, 4, 5, 6].map(i => [i, (i % 6) + 1, i % 2 === primeira ? 2 : 1]);
    // Aspirina: ácido no carbono 1 e éster no 2, com a dupla entre eles ou fora deles.
    const zs = [6, 6, 6, 6, 6, 6, 6, 8, 8, 8, 6, 8, 6];
    const resto = [[1, 7], [7, 8, 2], [7, 9], [2, 10], [10, 11], [11, 12, 2], [11, 13]];
    for (const primeira of [0, 1]) expect(reconhecerModelo(arrumarTudo(desenhar(zs, [...anel(primeira), ...resto])))).toBe('aspirina');
  });

  test('desenho vazio, molécula de fora da lista e duas moléculas juntas não são reconhecidos', () => {
    expect(reconhecerModelo(VAZIA)).toBeNull();
    const etilamina = arrumarTudo(desenhar([6, 6, 7], [[1, 2], [2, 3]]));
    expect(reconhecerModelo(etilamina)).toBeNull(); // nenhuma da lista tem esta fórmula
    const propanal = arrumarTudo(desenhar([6, 6, 6, 8], [[1, 2], [2, 3], [3, 4, 2]]));
    expect(reconhecerModelo(propanal)).toBeNull(); // C₃H₆O, como a propanona, que está na lista
    const agua = montarModelo('agua');
    const duas = { atomos: [...agua.atomos, ...agua.atomos.map(a => ({ ...a, id: a.id + 10, p: [a.p[0] + 6, a.p[1], a.p[2]] }))], ligacoes: [...agua.ligacoes, ...agua.ligacoes.map(l => ({ ...l, a: l.a + 10, b: l.b + 10 }))] };
    expect(reconhecerModelo(duas)).toBeNull();
    // Dois ciclopropanos têm os mesmos átomos, com os mesmos vizinhos, de um ciclo-hexano.
    const anelDe3 = (n) => [[n, n + 1], [n + 1, n + 2], [n, n + 2]];
    expect(reconhecerModelo(arrumarTudo(desenhar([6, 6, 6, 6, 6, 6], [...anelDe3(1), ...anelDe3(4)])))).toBeNull();
  });
});

describe('isômeros não se confundem', () => {
  /** Põe dois átomos um no lugar do outro e arruma a geometria. */
  const trocarDeLugar = (mol, a, b) => {
    const lugar = (id) => mol.atomos.find(x => x.id === id).p;
    return arrumarGeometria(moverAtomo(moverAtomo(mol, a, lugar(b)), b, lugar(a)));
  };
  const ligadosA = (mol, id) => mol.ligacoes.filter(l => [l.a, l.b].includes(id)).map(l => mol.atomos.find(x => x.id === l.a + l.b - id));

  test.each([['cis-but-2-eno', 'trans-but-2-eno'], ['trans-but-2-eno', 'cis-but-2-eno'], ['acido-maleico', 'acido-fumarico'], ['acido-oleico', null]])('cis e trans: %s com um grupo do outro lado da dupla vira %s', (id, outro) => {
    const mol = montarModelo(id);
    const dupla = mol.ligacoes.find(l => l.o === 2 && [l.a, l.b].every(i => mol.atomos.find(a => a.id === i).z === 6));
    const [grupo, h] = [6, 1].map(z => ligadosA(mol, dupla.b).find(a => a.id !== dupla.a && a.z === z).id);
    expect(reconhecerModelo(trocarDeLugar(mol, grupo, h))).toBe(outro);
  });

  test('a cisplatina com os ligantes em posições opostas é a transplatina, que não está na lista', () => {
    const cis = montarModelo('cisplatina');
    const pt = cis.atomos.find(a => a.z === 78);
    const rumo = (a) => unitario(sub(a.p, pt.p));
    const [cl1, cl2] = ligadosA(cis, pt.id).filter(a => a.z === 17);
    const n = ligadosA(cis, pt.id).find(a => a.z === 7 && escalar(rumo(a), rumo(cl1)) < -0.9); // de frente para o primeiro Cl
    // Meia-volta entre os dois: o segundo Cl vai para o lugar do NH3, e o NH3 para o dele.
    const mudam = [cl2.id, n.id, ...ligadosA(cis, n.id).filter(a => a.z === 1).map(a => a.id)];
    const trans = arrumarGeometria({ ...cis, atomos: cis.atomos.map(a => (mudam.includes(a.id) ? { ...a, p: girar(a.p, pt.p, unitario(soma(rumo(n), rumo(cl2))), 180) } : a)) });
    expect(reconhecerModelo(trans)).toBeNull();
    expect(reconhecerModelo(arrumarTudo(cis))).toBe('cisplatina');
  });

  test('a imagem no espelho só é outra molécula quando o nome diz L ou D', () => {
    for (const id of ['alanina', 'glicose', 'frutose']) expect(reconhecerModelo(espelhar(montarModelo(id))), id).toBeNull();
    for (const id of ['ibuprofeno', 'talidomida', 'mentol', 'acido-latico', 'gas-mostarda', 'malationa', 'trans-but-2-eno']) expect(reconhecerModelo(espelhar(montarModelo(id))), id).toBe(id);
  });
});
