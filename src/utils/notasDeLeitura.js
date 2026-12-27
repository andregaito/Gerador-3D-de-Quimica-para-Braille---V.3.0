import { ELEMENTOS } from '../data/elementosQuimicos';
import { formatarEspecie } from './formulaQuimica';

// ============================================================================
// NOTAS DE "COMO O GERADOR ENTENDEU"
// Explica as leituras em que a forma de digitar muda o sentido (C-14 não é
// C⁻¹⁴) e oferece a escrita certa para trocar com um clique.
// Cada nota: { texto, trocas: [{ de, para, rotulo }] }
// ============================================================================

const NUMERO_ATOMICO = Object.fromEntries(ELEMENTOS.map(e => [e.simbolo, e.numero]));
Object.assign(NUMERO_ATOMICO, { D: 1, T: 1 });
const MAIOR_CARGA = 8;

/** A mesma espécie com número de massa (¹⁴C), quando o número serve de massa para o elemento. */
function comoIsotopo(especie, numero) {
  const [unica] = especie.partes;
  if (especie.partes.length !== 1 || unica.tipo !== 'elemento') return null;
  const n = Number(numero);
  const z = NUMERO_ATOMICO[unica.simbolo];
  if (n < z || n > 3 * z + 2) return null; // C-2 não existe; H-3 e C-14, sim
  return formatarEspecie({ ...especie, carga: null, literal: null, partes: [{ tipo: 'massa', valor: numero }, unica] });
}

const comoCarga = (especie, { sinal, numero }) => (Number(numero) >= 1 && Number(numero) <= MAIOR_CARGA
  ? formatarEspecie({ ...especie, literal: null, carga: { sinal, valor: numero === '1' ? '' : numero } })
  : null);

/** Notas de uma fórmula; `bruto` é o trecho como foi digitado. */
export function notasDaEspecie(especie, bruto) {
  const lida = formatarEspecie(especie);
  const notas = [];
  const nota = (texto, ...trocas) => notas.push({ texto, trocas: trocas.filter(t => t && t.para).map(t => ({ de: bruto, ...t })) });

  if (especie.literal) {
    const { sinal, numero } = especie.literal;
    const isotopo = sinal === '-' ? comoIsotopo(especie, numero) : null;
    nota(
      `${lida} sai como está escrito, com ${sinal === '-' ? 'o traço' : 'o sinal de mais'} e o número comuns: não é carga. Para carga, use números e sinais sobrescritos.`,
      isotopo ? { para: isotopo, rotulo: 'número de massa, como pede a norma' } : { para: comoCarga(especie, especie.literal), rotulo: 'carga do íon' }
    );
  }
  if (especie.carga && Number(especie.carga.valor) > MAIOR_CARGA) {
    nota(
      `${lida} foi lido como carga ${especie.carga.valor}${especie.carga.sinal === '+' ? '+' : '−'}.`,
      { para: comoIsotopo(especie, especie.carga.valor), rotulo: 'número de massa do isótopo' }
    );
  }
  // Número pequeno em cima costuma ser índice no lugar errado: H²O em vez de H₂O.
  especie.partes.forEach((p, i) => {
    const elemento = especie.partes.slice(i).find(x => x.tipo === 'elemento')?.simbolo;
    const z = NUMERO_ATOMICO[elemento];
    if (p.tipo === 'massa' && Number(p.valor) < z) {
      nota(`Em ${lida}, o número sobrescrito foi lido como número de massa de ${elemento}. Para quantidade de átomos, use subscrito (H₂O).`);
    } else if (p.tipo === 'atomico' && Number(p.valor) !== z) {
      nota(`Em ${lida}, o número subscrito antes de ${elemento} foi lido como número atômico, que para ${elemento} é ${z}. Para coeficiente, use número comum (2H₂O).`);
    }
  });
  if (especie.partes.some(p => p.tipo === 'massa' && p.depois)) {
    nota(`Em ${lida}, o número de massa vai antes do símbolo no Braille, como pede a norma, mesmo que em tinta venha depois.`);
  }
  if (especie.seta) {
    const gas = especie.seta === '↑';
    const estados = especie.estados.length ? especie.estados : [gas ? 'g' : 's'];
    nota(
      `A norma atual prefere ${gas ? '(g) no lugar da seta ↑ de gás' : '(s) no lugar da seta ↓ de precipitado'}.`,
      { para: formatarEspecie({ ...especie, seta: null, estados }), rotulo: 'estado físico' }
    );
  }
  if (especie.partes.some(p => p.tipo === 'ligacao' && p.char === '=')) {
    nota(`Em ${lida}, o sinal = foi lido como ligação dupla. Para igualdade, deixe um espaço antes e outro depois dele.`);
  }
  if (especie.partes.some(p => p.tipo === 'ligacao' && p.ordem === 1)) {
    nota(`Em ${lida}, o traço foi lido como ligação simples.`);
  }
  return notas;
}

const escaparRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Troca o primeiro `de` que não esteja no meio de outra palavra (C-14, mas não C-141 nem AC-14). */
export function trocarTrecho(texto, de, para) {
  const re = new RegExp(`(?<![\\p{L}\\d])${escaparRegex(de)}(?!\\d)`, 'u');
  return texto.replace(re, () => para);
}
