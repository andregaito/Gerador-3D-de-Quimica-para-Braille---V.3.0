import cores from 'tailwindcss/colors';

// ============================================================================
// CORES QUE MUDAM COM O TEMA
// As páginas usam as classes normais do Tailwind (bg-white, text-slate-700,
// bg-amber-50...). No tema preto e no alto contraste, essas mesmas classes
// trocam de cor sozinhas, por variáveis CSS: não é preciso escrever nada a mais
// nas páginas. Só mudam os tons de TEXTO escuros e os tons de FUNDO e BORDA
// claros; botões sólidos (bg-blue-700) e textos claros (text-white,
// text-slate-300) ficam iguais. Para um branco que nunca muda: bg-[#ffffff].
// ============================================================================
const PALETAS = ['slate', 'blue', 'red', 'rose', 'orange', 'amber', 'green'];

const canais = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(' ');
const comVariavel = (nome, hex) => `rgb(var(--${nome}, ${canais(hex)}) / <alpha-value>)`;

const TEMA_ESCURO = {
  texto: { 500: 300, 600: 300, 700: 200, 800: 100, 900: 50, 950: 50 },
  fundo: { 50: 950, 100: 900, 200: 800, 300: 700 },
  borda: { 100: 800, 200: 700, 300: 600 }
};
// Os cinzas do fundo combinam com as caixas do tema preto (src/data/theme.js).
const FUNDO_CINZA_ESCURO = { 50: '#162033', 100: '#334155', 200: '#3f4d63', 300: '#475569' };

const tons = (tipo) => Object.fromEntries(PALETAS.map(p => [p, Object.fromEntries(
  Object.keys(TEMA_ESCURO[tipo]).map(tom => [tom, comVariavel(`${tipo}-${p}-${tom}`, cores[p][tom])])
)]));

const variaveisTemaEscuro = { '--fundo-branco': canais('#0f172a') };
const variaveisAltoContraste = {};
for (const tipo of Object.keys(TEMA_ESCURO)) {
  for (const p of PALETAS) {
    for (const [tom, novo] of Object.entries(TEMA_ESCURO[tipo])) {
      const hex = tipo === 'fundo' && p === 'slate' ? FUNDO_CINZA_ESCURO[tom] : cores[p][novo];
      variaveisTemaEscuro[`--${tipo}-${p}-${tom}`] = canais(hex);
    }
  }
}
for (const tom of Object.keys(TEMA_ESCURO.texto)) variaveisAltoContraste[`--texto-slate-${tom}`] = '0 0 0';
for (const tom of Object.keys(TEMA_ESCURO.borda)) variaveisAltoContraste[`--borda-slate-${tom}`] = '0 0 0';
variaveisAltoContraste['--fundo-slate-50'] = '255 255 255';
variaveisAltoContraste['--fundo-blue-50'] = '255 255 255';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      textColor: tons('texto'),
      backgroundColor: { ...tons('fundo'), white: comVariavel('fundo-branco', '#ffffff') },
      borderColor: tons('borda'),
      divideColor: tons('borda'),
    },
  },
  plugins: [
    ({ addBase }) => addBase({
      'html[data-tema="escuro"]': variaveisTemaEscuro,
      'html[data-contraste="alto"]': variaveisAltoContraste,
    }),
  ],
}
