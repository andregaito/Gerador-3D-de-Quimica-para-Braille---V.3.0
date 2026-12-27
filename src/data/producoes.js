import { NOME_SITE, SITE_URL } from './paginas.js';

// ============================================================================
// CONTEÚDO DA ABA "PRODUÇÕES CIENTÍFICAS"
// Para publicar uma produção, acrescente um item na lista `itens` da seção:
//   { titulo: '...', autores: '...', ano: 2027, onde: 'revista, escola ou evento', link: 'https://...' }
// Título, autores e ano são obrigatórios; `onde` e `link` são opcionais.
// ============================================================================
export const SECOES_PRODUCOES = [
  { id: 'artigos', titulo: 'Artigos', descricao: 'Publicações com os resultados da pesquisa, incluindo as atividades no Instituto Benjamin Constant (IBC).', vazio: 'Nenhum artigo publicado aqui por enquanto.', itens: [] },
  { id: 'trabalhos', titulo: 'Trabalhos', descricao: 'Trabalhos feitos em parceria com escolas e instituições de ensino, públicas e privadas.', vazio: 'Nenhum trabalho publicado aqui por enquanto.', itens: [] },
  { id: 'eventos', titulo: 'Eventos', descricao: 'Apresentações do projeto em congressos e outros eventos.', vazio: 'Nenhum evento publicado aqui por enquanto.', itens: [] }
];

const SUBTITULO = 'gerador 3D de química para Braille';
const MESES_ABNT = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];

/** Data no formato da ABNT: 27 dez. 2026. */
export const dataAbnt = (d) => `${d.getDate()} ${MESES_ABNT[d.getMonth()]} ${d.getFullYear()}`;

/** Referências do projeto, com a versão do site e a data de acesso do visitante. */
export function referenciasDoProjeto({ numero, data }, hoje) {
  const ano = data.slice(0, 4);
  const acesso = [hoje.getFullYear(), hoje.getMonth() + 1, hoje.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  return [
    { id: 'abnt', nome: 'ABNT', texto: `GAITO, André Vinnicios S. ${NOME_SITE}: ${SUBTITULO}. Versão ${numero}. Rio de Janeiro, ${ano}. Disponível em: ${SITE_URL}. Acesso em: ${dataAbnt(hoje)}.` },
    { id: 'apa', nome: 'APA (7ª edição)', texto: `Gaito, A. V. S. (${ano}). ${NOME_SITE}: Gerador 3D de química para Braille (Versão ${numero}) [Software]. ${SITE_URL}` },
    {
      id: 'bibtex', nome: 'BibTeX', codigo: true,
      texto: `@misc{gaito${ano}quimica,\n  author  = {Gaito, André Vinnicios S.},\n  title   = {${NOME_SITE}: ${SUBTITULO}},\n  year    = {${ano}},\n  note    = {Versão ${numero}},\n  url     = {${SITE_URL}},\n  urldate = {${acesso}}\n}`
    }
  ];
}
