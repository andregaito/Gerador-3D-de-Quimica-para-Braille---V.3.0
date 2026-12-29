/** Fontes dos contextos: só entra aqui o que foi lido para escrever o texto.
 *
 * `F` guarda as fontes usadas em mais de um texto. As outras vão direto no texto, com
 * `fonte('Nome', 'https://…')`, `wiki('Título')` (Wikipédia em inglês) ou `wikiPt('Título')`.
 */
export const fonte = (nome, url) => ({ nome, url });
export const wiki = (titulo) => fonte(`Wikipédia em inglês: ${titulo}`, `https://en.wikipedia.org/wiki/${encodeURIComponent(titulo.replaceAll(' ', '_'))}`);
export const wikiPt = (titulo) => fonte(`Wikipédia: ${titulo}`, `https://pt.wikipedia.org/wiki/${encodeURIComponent(titulo.replaceAll(' ', '_'))}`);

const anvisa = 'https://www.gov.br/anvisa/pt-br';
const planalto = 'https://www.planalto.gov.br/ccivil_03';

export const F = {
  // Leis e normas
  constituicao: fonte('Constituição Federal, art. 225', `${planalto}/constituicao/constituicao.htm`),
  leiAmbiente: fonte('Lei 6.938/1981 (Política Nacional do Meio Ambiente)', `${planalto}/leis/l6938.htm`),
  leiCrimesAmbientais: fonte('Lei 9.605/1998 (crimes ambientais)', `${planalto}/leis/l9605.htm`),
  leiAgrotoxicos: fonte('Lei 14.785/2023 (agrotóxicos)', `${planalto}/_ato2023-2026/2023/lei/L14785.htm`),
  leiDdt: fonte('Lei 11.936/2009 (DDT)', `${planalto}/_ato2007-2010/2009/Lei/L11936.htm`),
  leiFertilizantes: fonte('Lei 6.894/1980 (fertilizantes)', `${planalto}/leis/1980-1988/L6894.htm`),
  leiResiduos: fonte('Lei 12.305/2010 (resíduos sólidos)', `${planalto}/_ato2007-2010/2010/lei/l12305.htm`),
  leiMedicamentos: fonte('Lei 6.360/1976 (medicamentos)', `${planalto}/leis/l6360.htm`),
  decretoPlasticos: fonte('Decreto 12.688/2025 (embalagens plásticas)', `${planalto}/_ato2023-2026/2025/decreto/d12688.htm`),
  decretoExercito: fonte('Decreto 10.030/2019 (produtos controlados pelo Exército)', `${planalto}/_ato2019-2022/2019/decreto/d10030.htm`),
  ghs: fonte('Norma Regulamentadora 26 (rotulagem GHS)', 'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/arquivos/normas-regulamentadoras/nr-26-atualizada-2022.pdf'),
  agua: fonte('Portaria GM/MS 888/2021 (água para beber)', 'https://cecol.fsp.usp.br/dcms/app/webroot/fck/file/PORTARIA%20GM-MS-888%20DE%204%20DE%20MAIO%20DE%202021-Vigil%c3%a2ncia%20%c3%81gua.pdf'),
  aditivosAnvisa: fonte('Anvisa: RDC 778/2023 (aditivos alimentares)', 'https://antigo.anvisa.gov.br/documents/10181/6561857/RDC_778_2023_.pdf/a89bb838-62e4-4471-a28f-ff28e3e97241'),

  // Agrotóxicos e adubos
  anvisaAutorizados: fonte('Anvisa: agrotóxicos autorizados', `${anvisa}/setorregulado/regularizacao/agrotoxicos/monografias/monografias-autorizadas-por-letra`),
  anvisaExcluidos: fonte('Anvisa: agrotóxicos excluídos', `${anvisa}/setorregulado/regularizacao/agrotoxicos/monografias/monografias-excluidas-por-letra`),
  anvisaReavaliacao: fonte('Anvisa: reavaliação de agrotóxicos', `${anvisa}/acessoainformacao/perguntasfrequentes/agrotoxicos/reavaliacao-de-agrotoxicos-2/reavaliacao-de-agrotoxicos`),
  para2025: fonte('Anvisa: resíduos de agrotóxicos em alimentos, ciclo 2025', 'https://agenciagov.ebc.com.br/noticias/202612/anvisa-divulga-resultados-do-monitoramento-de-residuos-de-agrotoxicos-em-alimentos'),
  maisVendidos: fonte('Agrolink: os 10 mais vendidos (Ibama, 2022)', 'https://www.agrolink.com.br/noticias/10-defensivos-mais-vendidos--confira_486687.html'),
  cetesbPops: fonte('Cetesb: poluentes orgânicos persistentes no Brasil', 'https://cetesb.sp.gov.br/wp-content/uploads/sites/19/2018/06/Historico-e-legislacao-de-poluentes-organicos-persistentes-POPs-no-Brasil.pdf'),
  mipSoja: fonte('Manejo integrado na soja (Embrapa e IDR-Paraná)', 'https://www.noticiasagricolas.com.br/noticia/363145'),
  biocontrole: fonte('Embrapa: controle biológico no Brasil', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1159882/1/Como-o-Brasil-se-tornou-o-maior-produtor-e-consumidor-de-produtos-de-biocontrole.pdf'),
  daninhas: fonte('Embrapa: plantas daninhas resistentes a glifosato', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1158894/1/Dispersao-de-plantas-daninhas-resistentes-a-glifosato-no-Brasil.pdf'),
  solarizacao: fonte('Embrapa: solarização do solo', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/580530/1/GhiniSolarizacao.pdf'),
  calagem: fonte('Embrapa: calagem', 'https://ainfo.cnptia.embrapa.br/digital/bitstream/item/27335/1/Fertilidade-de-solos-Calagem.pdf'),
  gessagem: fonte('Embrapa: gessagem do solo', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1184642/1/CAP-9-GESSAGEM-DO-SOLO.pdf'),
  biomaphos: fonte('Pesquisa Fapesp: bactérias que soltam o fósforo do solo', 'https://revistapesquisa.fapesp.br/colaboracao-entre-planta-e-bacteria/'),
  fixacaoNitrogenio: fonte('Pesquisa Fapesp: Johanna Döbereiner e a soja', 'https://revistapesquisa.fapesp.br/mudanca-na-producao/'),
  ureiaPerdas: fonte('Revista Ciência Agronômica: perda de amônia da ureia', 'https://www.scielo.br/j/rca/a/FhLNrdGhTkJCTxqYqNzpRZb/?lang=en'),
  oxidoNitrosoSolo: fonte('Embrapa: óxido nitroso dos solos', 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1171807/1/OK-cap-26.pdf'),
  fertilizantesImportados: fonte('Band Agro: fertilizantes importados (2026)', 'https://www.band.com.br/agro/noticias/brasil-busca-reduzir-dependencia-de-fertilizantes-importados-202605060935'),
  potassioAnm: fonte('ANM: Sumário Mineral 2026, potássio', 'https://www.gov.br/anm/pt-br/assuntos/economia-mineral/publicacoes/sumario-mineral/sumario-mineral-brasileiro-2026/potassio.pdf'),
  nitratoAmonio: fonte('CNN Brasil: nitrato de amônio e o Exército', 'https://www.cnnbrasil.com.br/internacional/nitrato-de-amonio-e-controlado-pelo-exercito-no-brasil-e-serve-como-fertilizante/'),
  haber: wiki('Haber process'),
  eutrofizacao: wiki('Eutrophication'),
  bordalesa: wiki('Bordeaux mixture'),
  fumace: fonte('Agência Gov: como funciona o fumacê', 'https://agenciagov.ebc.com.br/noticias/202403/saiba-como-e-utilizado-o-fumace-no-combate-ao-mosquito-da-dengue'),

  // Saúde, energia, guerra
  iarc: fonte('IARC: lista de agentes classificados', 'https://monographs.iarc.who.int/list-of-classifications'),
  mip: fonte('Anvisa: medicamentos isentos de prescrição (IN 285/2024)', 'https://www.fitoterapiabrasil.com.br/sites/default/files/legislacao/in_285_2024_.pdf'),
  controlados: fonte('Anvisa: listas da Portaria 344/1998 (RDC 999/2025)', `${anvisa}/assuntos/medicamentos/controlados/RDC9992025.pdf`),
  antibioticos: fonte('Anvisa: antibióticos com retenção de receita (RDC 973/2025)', 'https://www.gov.br/anvisa/en/rules-and-regulations/arquivos/rdc-973-2025-e.pdf'),
  disqueIntoxicacao: fonte('Disque-Intoxicação (Anvisa)', 'https://portal.cfm.org.br/noticias/anvisa-cria-disque-intoxicacao/'),
  ben2026: fonte('Balanço Energético Nacional 2026 (EPE)', 'https://www.novacana.com/noticias/participacao-cana-matriz-energetica-cai-segundo-ano-consecutivo-280726'),
  opaq: fonte('OPAQ: Convenção sobre Armas Químicas', 'https://www.opcw.org/chemical-weapons-convention')
};
