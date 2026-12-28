import { diferencaPerceptual } from '../utils/cicloRGB';

// Primeira linha: As 7 cores originais
export const CORES_LINHA_1 = [
  { nome: 'Azul', hex: '#0e52c2' }, { nome: 'Roxo', hex: '#511576' }, { nome: 'Rosa', hex: '#db2777' },
  { nome: 'Vermelho', hex: '#dc2626' }, { nome: 'Laranja', hex: '#ea580c' }, { nome: 'Amarelo', hex: '#ca8a04' },
  { nome: 'Verde', hex: '#1a8441' }
];

// Segunda linha: As novas cores e o botão especial "rainbow"
export const CORES_LINHA_2 = [
  { nome: 'Ciano', hex: '#06b6d4' }, { nome: 'Lilás', hex: '#a855f7' }, { nome: 'Bege', hex: '#f5f5dc' },
  { nome: 'Marrom', hex: '#8b4513' }, { nome: 'Branco', hex: '#ffffff' }, { nome: 'Preto', hex: '#000000' },
  { nome: 'Arco-Íris (RGB)', hex: 'rainbow' } // Identificador especial
];

// Terceira linha: paletas de acessibilidade. Cada bolinha tem as duas cores
// que aquele tipo de visão confunde, com a inicial do nome no meio.
// As cores dos temas vêm da paleta Okabe-Ito (segura para daltonismo) e todos
// os textos e botões passam de 4,5:1 de contraste (WCAG AA).
export const CORES_ACESSIBILIDADE = [
  { nome: 'Protanopia e protanomalia (dificuldade com o vermelho)', letra: 'P', hex: '#0072b2', metades: ['#d62728', '#2ca02c'] },
  { nome: 'Deuteranopia e deuteranomalia (dificuldade com o verde)', letra: 'D', hex: '#005a9c', metades: ['#2ca02c', '#d62728'] },
  { nome: 'Tritanopia e tritanomalia (dificuldade com azul e amarelo)', letra: 'T', hex: '#ad1457', metades: ['#1f77b4', '#f2c94c'] },
  { nome: 'Acromatopsia (visão sem cores)', letra: 'A', hex: '#3d3d3d', metades: ['#4d4d4d', '#bdbdbd'] },
  { nome: 'Alto contraste (baixa visão)', letra: 'óculos', hex: '#010101', metades: ['#ffffff', '#000000'], altoContraste: true }
];

/** O tema escolhido é o de alto contraste? */
export const ehAltoContraste = (hex) => hex === '#010101';

// Paletas de tema completas para cada cor predefinida do site.
const TEMAS_PREDEFINIDOS = {
  '#0e52c2': { cabecalho: '#ffffff', abaNormal: '#0e52c2', abaAtiva: '#0a3d91', fundoPrincipal: '#869fd8', btnVisualizar: '#0e52c2', btnBaixar: '#047857', fundoCaixa: '#ffffff', fundoSubCaixa: '#f8fafc', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#0e52c2', textoSubCaixa: '#1e293b' },
  '#1a8441': { cabecalho: '#ffffff', abaNormal: '#1a8441', abaAtiva: '#1c6030', fundoPrincipal: '#87a194', btnVisualizar: '#1c6030', btnBaixar: '#066a63', fundoCaixa: '#eaf6f0', fundoSubCaixa: '#c3e4d3', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#1a8441', textoSubCaixa: '#1e293b' },
  '#511576': { cabecalho: '#d8cff6', abaNormal: '#511576', abaAtiva: '#380d60', fundoPrincipal: '#87a2da', btnVisualizar: '#591884', btnBaixar: '#93e450', fundoCaixa: '#ede9fe', fundoSubCaixa: '#e8dafd', textoAba: '#a0f658', textoAbaNormal: 'rgba(160,246,88,0.6)', textoBtnVis: '#a0f658', borderBtnVis: '#a0f658', textoBtnBaixar: '#591884', borderBtnBaixar: '#591884', bordaGeral: '#cdc7f3', textoSubCaixa: '#000000' },
  '#db2777': { cabecalho: '#ffffff', abaNormal: '#db2777', abaAtiva: '#be185d', fundoPrincipal: '#f4a6c8', btnVisualizar: '#db2777', btnBaixar: '#047857', fundoCaixa: '#fdf2f8', fundoSubCaixa: '#fce7f3', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#db2777', textoSubCaixa: '#1e293b' },
  '#dc2626': { cabecalho: '#ffffff', abaNormal: '#dc2626', abaAtiva: '#b91c1c', fundoPrincipal: '#f19e9e', btnVisualizar: '#dc2626', btnBaixar: '#047857', fundoCaixa: '#fef2f2', fundoSubCaixa: '#fee2e2', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#dc2626', textoSubCaixa: '#1e293b' },
  '#ea580c': { cabecalho: '#ffffff', abaNormal: '#ea580c', abaAtiva: '#c2410c', fundoPrincipal: '#f8bd9d', btnVisualizar: '#ea580c', btnBaixar: '#047857', fundoCaixa: '#fff7ed', fundoSubCaixa: '#ffedd5', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#ea580c', textoSubCaixa: '#1e293b' },
  '#ca8a04': { cabecalho: '#ffffff', abaNormal: '#ca8a04', abaAtiva: '#a16207', fundoPrincipal: '#f7dfa4', btnVisualizar: '#ca8a04', btnBaixar: '#047857', fundoCaixa: '#fefce8', fundoSubCaixa: '#fef9c3', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#ca8a04', textoSubCaixa: '#1e293b' },
  
  // NOVOS TEMAS
  '#06b6d4': { cabecalho: '#ffffff', abaNormal: '#06b6d4', abaAtiva: '#0891b2', fundoPrincipal: '#a5f3fc', btnVisualizar: '#0891b2', btnBaixar: '#047857', fundoCaixa: '#ecfeff', fundoSubCaixa: '#cffafe', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#06b6d4', textoSubCaixa: '#1e293b' },
  '#a855f7': { cabecalho: '#ffffff', abaNormal: '#a855f7', abaAtiva: '#9333ea', fundoPrincipal: '#e9d5ff', btnVisualizar: '#9333ea', btnBaixar: '#047857', fundoCaixa: '#faf5ff', fundoSubCaixa: '#f3e8ff', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#a855f7', textoSubCaixa: '#1e293b' },
  '#f5f5dc': { corDestaque: '#7a6347', cabecalho: '#ffffff', abaNormal: '#e5e5cb', abaAtiva: '#d5d5b9', fundoPrincipal: '#fefee2', btnVisualizar: '#7a6347', btnBaixar: '#047857', fundoCaixa: '#ffffff', fundoSubCaixa: '#f5f5dc', textoAba: '#4a3f35', textoAbaNormal: 'rgba(74,63,53,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#e5e5cb', textoSubCaixa: '#1e293b' },
  '#8b4513': { cabecalho: '#ffffff', abaNormal: '#8b4513', abaAtiva: '#6b340e', fundoPrincipal: '#d2b48c', btnVisualizar: '#6b340e', btnBaixar: '#047857', fundoCaixa: '#fff8dc', fundoSubCaixa: '#ffebcd', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.7)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#8b4513', textoSubCaixa: '#1e293b' },
  
  // TEMAS DE ACESSIBILIDADE (bolinhas P, D, T, A e alto contraste)
  // Protan: azul + laranja/amarelo; o vermelho some (fica escuro) para quem é protan.
  '#0072b2': { cabecalho: '#ffffff', abaNormal: '#0072b2', abaAtiva: '#004f7c', fundoPrincipal: '#9cc7e4', btnVisualizar: '#0072b2', btnBaixar: '#8a5a00', fundoCaixa: '#ffffff', fundoSubCaixa: '#f2f8fc', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.85)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#0072b2', textoSubCaixa: '#0f172a' },
  // Deutan: azul escuro + laranja; nada de verde contra vermelho.
  '#005a9c': { cabecalho: '#ffffff', abaNormal: '#005a9c', abaAtiva: '#003f6e', fundoPrincipal: '#a8c5de', btnVisualizar: '#005a9c', btnBaixar: '#a64b00', fundoCaixa: '#ffffff', fundoSubCaixa: '#f1f6fb', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.85)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#005a9c', textoSubCaixa: '#0f172a' },
  // Tritan: magenta + cinza-azulado escuro; nada de azul contra amarelo.
  '#ad1457': { cabecalho: '#ffffff', abaNormal: '#ad1457', abaAtiva: '#7a0e3d', fundoPrincipal: '#e8b3c8', btnVisualizar: '#ad1457', btnBaixar: '#37474f', fundoCaixa: '#ffffff', fundoSubCaixa: '#fcf2f6', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.85)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#ad1457', textoSubCaixa: '#0f172a' },
  // Acromatopsia: só tons de cinza, diferenças pela claridade.
  '#3d3d3d': { cabecalho: '#ffffff', abaNormal: '#3d3d3d', abaAtiva: '#111111', fundoPrincipal: '#c8c8c8', btnVisualizar: '#1f1f1f', btnBaixar: '#000000', fundoCaixa: '#ffffff', fundoSubCaixa: '#f2f2f2', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.85)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#3d3d3d', textoSubCaixa: '#000000' },
  // Alto contraste: preto, branco e amarelo, bordas grossas (ver index.css).
  '#010101': { textoSolido: '#ffff00', cabecalho: '#ffffff', abaNormal: '#000000', abaAtiva: '#000000', fundoPrincipal: '#ffffff', btnVisualizar: '#000000', btnBaixar: '#000000', fundoCaixa: '#ffffff', fundoSubCaixa: '#ffffff', textoAba: '#ffff00', textoAbaNormal: '#ffffff', textoBtnVis: '#ffff00', borderBtnVis: '#000000', textoBtnBaixar: '#ffff00', borderBtnBaixar: '#000000', bordaGeral: '#000000', textoSubCaixa: '#000000' },

  // TEMA BRANCO (Com contraste forçado)
  '#ffffff': { corDestaque: '#0f172a', cabecalho: '#ffffff', abaNormal: '#ffffff', abaAtiva: '#f1f5f9', fundoPrincipal: '#e2e8f0', btnVisualizar: '#0f172a', btnBaixar: '#047857', fundoCaixa: '#ffffff', fundoSubCaixa: '#f8fafc', textoAba: '#0f172a', textoAbaNormal: 'rgba(15,23,42,0.6)', textoBtnVis: '#ffffff', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#cbd5e1', textoSubCaixa: '#1e293b' },
  // TEMA PRETO (Com contraste forçado)
  '#000000': { corDestaque: '#ffffff', cabecalho: '#0f172a', abaNormal: '#000000', abaAtiva: '#1e293b', fundoPrincipal: '#334155', btnVisualizar: '#ffffff', btnBaixar: '#047857', fundoCaixa: '#1e293b', fundoSubCaixa: '#0f172a', textoAba: '#ffffff', textoAbaNormal: 'rgba(255,255,255,0.6)', textoBtnVis: '#000000', borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: '#475569', textoSubCaixa: '#f8fafc' }
};

/**
 * Retorna o objeto de tema (cores derivadas) para uma cor principal.
 * Contém cálculo matemático de contraste para cores customizadas.
 */
export const getTheme = (idOrHex) => garantirContraste(montarTema(idOrHex));

const montarTema = (idOrHex) => {
  if (TEMAS_PREDEFINIDOS[idOrHex]) return { corPrincipal: idOrHex, ...TEMAS_PREDEFINIDOS[idOrHex] };
  
  // Cálculo de luminância para cores livres (RGB). Define se o texto será preto ou branco
  let r = 0, g = 0, b = 0;
  if (idOrHex && idOrHex.length === 7) {
    r = parseInt(idOrHex.slice(1, 3), 16);
    g = parseInt(idOrHex.slice(3, 5), 16);
    b = parseInt(idOrHex.slice(5, 7), 16);
  }
  const isLight = (r * 0.299 + g * 0.587 + b * 0.114) > 186;
  const textColor = isLight ? '#0f172a' : '#ffffff';
  const textNormal = isLight ? 'rgba(15,23,42,0.7)' : 'rgba(255,255,255,0.7)';

  return {
    corPrincipal: idOrHex, cabecalho: '#ffffff', abaNormal: idOrHex, abaAtiva: 'rgba(0,0,0,0.25)',
    fundoPrincipal: `${idOrHex}20`, btnVisualizar: idOrHex, btnBaixar: '#047857', fundoCaixa: '#ffffff',
    fundoSubCaixa: '#f8fafc', textoAba: textColor, textoAbaNormal: textNormal, textoBtnVis: textColor,
    borderBtnVis: 'transparent', textoBtnBaixar: '#ffffff', borderBtnBaixar: 'transparent', bordaGeral: idOrHex,
    textoSubCaixa: '#1e293b'
  };
};

// ============================================================================
// CONTRASTE MÍNIMO (WCAG 2.1 AA = 4,5:1) PARA TODOS OS TEXTOS QUE USAM A COR
// DO TEMA
// A cor principal serve para pintar, mas nem sempre para escrever: bege e
// branco somem na caixa branca, e preto some na caixa escura. Por isso, nas
// páginas, use:
// - corTexto:    textos, ícones e bordas na cor do tema sobre as caixas
// - corSolida + textoSolido: botões e faixas pintados com a cor do tema
// - corNoEscuro: textos na cor do tema sobre o rodapé azul-escuro
// Quando a cor do tema já é legível, ela não muda.
// ============================================================================
const CONTRASTE_MINIMO = 4.5;

const lerCor = (cor) => {
  if (!cor) return null;
  if (cor.startsWith('#') && cor.length === 7) {
    return [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16)).concat(1);
  }
  const m = cor.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(',').map(v => parseFloat(v));
  return [r, g, b, a];
};

// Sobrepõe uma cor (possivelmente transparente) sobre um fundo opaco.
const misturar = ([r, g, b, a], [fr, fg, fb]) => [r * a + fr * (1 - a), g * a + fg * (1 - a), b * a + fb * (1 - a), 1];

const luminancia = ([r, g, b]) => {
  const canal = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b);
};

export const razaoContraste = (corA, corB) => {
  const [l1, l2] = [luminancia(corA), luminancia(corB)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const corLegivel = (texto, fundo) => {
  const corFundo = lerCor(fundo);
  if (!corFundo) return texto;
  const corTexto = lerCor(texto);
  if (corTexto && razaoContraste(misturar(corTexto, corFundo), corFundo) >= CONTRASTE_MINIMO) return texto;
  if (razaoContraste([255, 255, 255], corFundo) >= CONTRASTE_MINIMO) return '#ffffff';
  return razaoContraste([15, 23, 42], corFundo) >= CONTRASTE_MINIMO ? '#0f172a' : '#000000';
};

const paraHex = (cor) => '#' + cor.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const opaca = (cor, base) => paraHex(misturar(lerCor(cor), lerCor(base)));

/** A caixa das páginas deste tema é escura? (liga as cores claras de texto, ver tailwind.config.js) */
export const ehTemaEscuro = (tema) => luminancia(lerCor(tema.fundoCaixa)) < 0.18;

/** Escurece (ou clareia, em fundo escuro) a cor só o necessário para ser lida em todos os fundos. */
const ajustarAteLer = (cor, fundos, minimo) => {
  const original = lerCor(cor);
  const lidos = fundos.map(lerCor);
  const alvo = luminancia(lidos[0]) < 0.18 ? [255, 255, 255] : [0, 0, 0];
  for (let parte = 0; parte < 1; parte += 0.04) {
    const candidata = misturar([...alvo, parte], original);
    // Os selos usam a própria cor bem clarinha (até 12,5%) atrás do texto.
    const legivel = lidos.every(fundo => [fundo, misturar([...original.slice(0, 3), 0.125], fundo), misturar([...candidata.slice(0, 3), 0.125], fundo)]
      .every(f => razaoContraste(candidata, f) >= minimo));
    if (legivel) return paraHex(candidata);
  }
  return paraHex(alvo);
};

/** Uma cor fixa (vermelho do eixo X, verde do Y...) no tom que dá para ler nas caixas deste tema. */
export const corLegivelNaCaixa = (tema, cor) => ajustarAteLer(cor, [tema.fundoCaixa, tema.fundoSubCaixa], CONTRASTE_MINIMO);

const FUNDO_RODAPE = '#0f172a';

/** Peça preta ou quase preta: a cor não aparece no fundo azul-escuro do visualizador 3D. */
export const someNoVisualizador = (cor) => razaoContraste(lerCor(cor), [15, 23, 42]) < 1.6;

const CONTRASTE_RODAPE = 7; // letra miúda: usa o nível AAA

const garantirContraste = (tema) => {
  const destaque = tema.corDestaque || tema.corPrincipal || '#000000';
  // Opaca: na Cor Livre a aba ativa é uma sombra transparente, e o submenu deixava ver a página atrás.
  const abaAtiva = opaca(tema.abaAtiva, tema.abaNormal);
  return {
    ...tema,
    abaAtiva,
    textoAbaNormal: corLegivel(tema.textoAbaNormal, tema.abaNormal),
    textoAba: corLegivel(tema.textoAba, abaAtiva),
    textoCabecalho: corLegivel('#0f172a', tema.cabecalho),
    textoBtnVis: corLegivel(tema.textoBtnVis, tema.btnVisualizar),
    textoBtnBaixar: corLegivel(tema.textoBtnBaixar, tema.btnBaixar),
    corTexto: ajustarAteLer(destaque, [tema.fundoCaixa, tema.fundoSubCaixa], CONTRASTE_MINIMO),
    corSolida: destaque,
    textoSolido: corLegivel(tema.textoSolido || '#ffffff', destaque),
    corNoEscuro: ajustarAteLer(tema.corPrincipal === '#511576' ? '#a0f658' : tema.corPrincipal || '#ffffff', [FUNDO_RODAPE], CONTRASTE_RODAPE)
  };
};

// ============================================================================
// BLOCOS IÔNICOS: PAR DE CORES DE CADA PALETA (definido por André Gaito)
// O cátion e o ânion usam o mesmo par nos botões, na peça 3D e no arquivo 3MF.
// Uma cor não troca de carga entre as paletas: azuis, verdes e amarelos são
// cátions; vermelhos, laranjas, marrons, roxos e lilases são ânions. Nos cinzas,
// o tom claro é o cátion.
// Exceção: protanopia, deuteranopia e alto contraste têm ânion amarelado.
// Assim, kits impressos em paletas diferentes podem ser usados juntos.
// ============================================================================
const MAPA_COR_ION = {
  '#0e52c2': { cation: '#0e52c2', anion: '#dc2626' },
  '#dc2626': { cation: '#0e52c2', anion: '#dc2626' },
  '#511576': { cation: '#1a8441', anion: '#511576' },
  '#db2777': { cation: '#db2777', anion: '#a855f7' },
  '#ea580c': { cation: '#339b9b', anion: '#ea580c' },
  '#ca8a04': { cation: '#ca8a04', anion: '#5b35c9' },
  '#1a8441': { cation: '#1a8441', anion: '#ea580c' },
  '#06b6d4': { cation: '#06b6d4', anion: '#ea580c' },
  '#a855f7': { cation: '#7cc4f5', anion: '#8764d1' },
  // Bege: as letras e o Braille usam a outra cor do par (ver corDetalhesIon).
  '#f5f5dc': { cation: '#e1cdb4', anion: '#b78a5c', detalhesDoPar: true },
  '#8b4513': { cation: '#3d6d8c', anion: '#8a5a3a' },
  '#ffffff': { cation: '#ffffff', anion: '#64748b' },
  '#000000': { cation: '#ffffff', anion: '#000000' },
  // Acessibilidade: pares que cada tipo de visão distingue bem.
  '#0072b2': { cation: '#0072b2', anion: '#e69f00' },
  '#005a9c': { cation: '#005a9c', anion: '#e69f00' },
  '#ad1457': { cation: '#009e73', anion: '#ad1457' },
  '#3d3d3d': { cation: '#bbbbbb', anion: '#222222' },
  '#010101': { cation: '#ffffff', anion: '#ffd400' }
};

const DIFERENCA_MINIMA_PAR = 0.3;

/**
 * Cor oposta na roda de cores (mesma saturação e claridade), para a Cor Livre e
 * o Arco-Íris. Em cinzas e tons apagados a oposta é quase igual: aí ela clareia
 * ou escurece até ficar bem diferente.
 */
const corOposta = (hex) => {
  const cor = lerCor(hex);
  const soma = Math.max(...cor.slice(0, 3)) + Math.min(...cor.slice(0, 3));
  const oposta = [...cor.slice(0, 3).map(v => soma - v), 1];
  const alvo = luminancia(cor) < 0.18 ? [255, 255, 255] : [0, 0, 0];
  for (let parte = 0; parte < 1; parte += 0.05) {
    const candidata = paraHex(misturar([...alvo, parte], oposta));
    if (diferencaPerceptual(hex, candidata) >= DIFERENCA_MINIMA_PAR) return candidata;
  }
  return paraHex(alvo);
};

/** Posição na roda de cores (0 a 360), ou null nos cinzas. */
const tom = (hex) => {
  const [r, g, b] = lerCor(hex);
  const max = Math.max(r, g, b), faixa = max - Math.min(r, g, b);
  if (faixa < 20) return null;
  return 60 * (max === r ? ((g - b) / faixa + 6) % 6 : max === g ? (b - r) / faixa + 2 : (r - g) / faixa + 4);
};

// Do amarelo ao azul, e o rosa, são cores de cátion; as outras, de ânion.
const tomDeCation = (t) => (t >= 40 && t < 250) || (t >= 320 && t < 345);

/** Par da Cor Livre: a cor escolhida fica com a carga que ela tem nas paletas. */
const parDaCorLivre = (hex) => {
  const t = tom(hex);
  const oposta = corOposta(hex);
  if (t === null) return luminancia(lerCor(hex)) > luminancia(lerCor(oposta)) ? { cation: hex, anion: oposta } : { cation: oposta, anion: hex };
  if (!tomDeCation(t)) return { cation: oposta, anion: hex };
  if (!tomDeCation((t + 180) % 360)) return { cation: hex, anion: oposta };
  // A cor oposta também seria de cátion: usa o ânion da paleta mais parecida.
  const paleta = t < 80 ? '#ca8a04' : t < 180 ? '#1a8441' : t < 260 ? '#0e52c2' : '#db2777';
  return { cation: hex, anion: MAPA_COR_ION[paleta].anion };
};

/**
 * Cor do cátion ou do ânion em cada paleta. No Arco-Íris todas as cores
 * passam: o cátion é a cor do site e o ânion, a oposta.
 */
export const getIonColorBasedOnTheme = (themeHex, ionType, modoRGB = false) => {
  if (modoRGB) return ionType === 'cation' ? themeHex : corOposta(themeHex);
  return (MAPA_COR_ION[themeHex] || parDaCorLivre(themeHex))[ionType];
};

/** Cor das letras e do Braille no bloco: `automatica`, menos no alto contraste e na paleta bege. */
export const corDetalhesIon = (themeHex, corPeca, automatica) => {
  if (ehAltoContraste(themeHex)) return automatica === '#ffffff' ? automatica : '#000000';
  const par = MAPA_COR_ION[themeHex];
  if (par?.detalhesDoPar && corPeca === par.cation) return par.anion;
  if (par?.detalhesDoPar && corPeca === par.anion) return par.cation;
  return automatica;
};

/** Cores dos botões "Cátion +1", "Ânion -1"...: cheio quando escolhido, clarinho quando não. */
export const coresBotaoIon = (tema, ionType, modoRGB = false) => {
  const cor = getIonColorBasedOnTheme(tema.corPrincipal, ionType, modoRGB);
  // O tom clarinho parte do branco: sobre uma caixa amarelada, o azul viraria verde.
  const base = ehTemaEscuro(tema) ? tema.fundoCaixa : '#ffffff';
  const fundoInativo = paraHex(misturar([...lerCor(cor).slice(0, 3), 0.15], lerCor(base)));
  const legivel = ehAltoContraste(tema.corPrincipal) ? '#000000' : ajustarAteLer(cor, [tema.fundoCaixa, fundoInativo], CONTRASTE_MINIMO);
  return {
    // O anel em volta mostra o escolhido mesmo quando a cor é igual à da caixa (branco, bege, preto).
    ativo: { fundo: cor, texto: ehAltoContraste(tema.corPrincipal) ? '#000000' : corLegivel('#ffffff', cor), borda: legivel, anel: tema.corTexto },
    inativo: { fundo: fundoInativo, texto: legivel, borda: legivel }
  };
};
