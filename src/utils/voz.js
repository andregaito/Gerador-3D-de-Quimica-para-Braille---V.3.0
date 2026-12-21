/**
 * Leitura em voz alta (Web Speech API) com voz em português.
 *
 * O Chrome carrega a lista de vozes depois da primeira consulta: até a versão
 * 3.8, o primeiro clique em "Ouvir" ainda não via nenhuma voz em português e
 * lia com a voz padrão (em inglês). Agora a lista é pedida assim que a página
 * abre e, se ainda estiver vazia no clique, a fala espera até 1,5 s por ela.
 */

const sintese = () => (typeof window !== 'undefined' ? window.speechSynthesis : null);

let vozesEmCache = [];
const atualizarCache = () => { const s = sintese(); if (s) vozesEmCache = s.getVoices() || []; };

if (sintese()) {
  atualizarCache();
  sintese().addEventListener?.('voiceschanged', atualizarCache);
}

const NOMES_NATURAIS = ['Natural', 'Online', 'Google', 'Luciana', 'Francisca', 'Antonio', 'Thalita', 'Felipe'];

/** Melhor voz em português do Brasil disponível (ou de Portugal, se não houver). */
export function escolherVozPt(vozes) {
  const pt = vozes.filter(v => /^pt/i.test(v.lang));
  const br = pt.filter(v => /BR/i.test(v.lang));
  const natural = (lista) => lista.find(v => NOMES_NATURAIS.some(n => v.name.includes(n)));
  return natural(br) || br[0] || natural(pt) || pt[0] || null;
}

function esperarVozes(limiteMs = 1500) {
  const s = sintese();
  if (!s) return Promise.resolve([]);
  atualizarCache();
  if (vozesEmCache.length) return Promise.resolve(vozesEmCache);
  return new Promise(resolve => {
    const fim = () => { clearTimeout(t); s.removeEventListener?.('voiceschanged', fim); atualizarCache(); resolve(vozesEmCache); };
    const t = setTimeout(fim, limiteMs);
    s.addEventListener?.('voiceschanged', fim);
  });
}

export const vozDisponivel = () => !!sintese() && typeof window.SpeechSynthesisUtterance !== 'undefined';

/** Fala o texto em português. Devolve false se o navegador não tem síntese de voz. */
export async function falar(texto, { velocidade = 0.92 } = {}) {
  const s = sintese();
  if (!s || !texto || !vozDisponivel()) return false;
  const vozes = await esperarVozes();
  s.cancel();
  const fala = new window.SpeechSynthesisUtterance(texto);
  fala.lang = 'pt-BR';
  fala.rate = velocidade;
  fala.pitch = 1.0;
  const voz = escolherVozPt(vozes);
  if (voz) { fala.voice = voz; fala.lang = voz.lang; }
  s.speak(fala);
  return true;
}

export function pararFala() { sintese()?.cancel(); }
