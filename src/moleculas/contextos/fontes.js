/** Fontes dos contextos: só entra aqui o que foi lido para escrever o texto.
 *
 * `F` guarda as fontes usadas em mais de um texto. As outras vão direto no texto, com
 * `fonte('Nome', 'https://…')`, `wiki('Título')` (Wikipédia em inglês) ou `wikiPt('Título')`.
 */
export const fonte = (nome, url) => ({ nome, url });
export const wiki = (titulo) => fonte(`Wikipédia em inglês: ${titulo}`, `https://en.wikipedia.org/wiki/${encodeURIComponent(titulo.replaceAll(' ', '_'))}`);
/** Artigo encontrado no PubMed, com o endereço permanente (DOI). */
export const artigo = (nome, doi) => fonte(`PubMed: ${nome}`, `https://doi.org/${doi}`);
/** Avaliação de um aroma ou aditivo pelo comitê conjunto da FAO e da OMS (JECFA). */
export const jecfa = (nome, id) => fonte(`Comitê de aditivos da FAO e da OMS (JECFA): ${nome}`, `https://apps.who.int/food-additives-contaminants-jecfa-database/Home/Chemical/${id}`);
export const wikiPt = (titulo) => fonte(`Wikipédia: ${titulo}`, `https://pt.wikipedia.org/wiki/${encodeURIComponent(titulo.replaceAll(' ', '_'))}`);

const anvisa = 'https://www.gov.br/anvisa/pt-br';
const saude = 'https://www.gov.br/saude/pt-br';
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

  // Ambiente
  leiCarbono: fonte('Lei 15.042/2024 (mercado de carbono)', `${planalto}/_ato2023-2026/2024/Lei/L15042.htm`),
  metanoAie: fonte('Agência Internacional de Energia: entender o metano (2025)', 'https://www.iea.org/reports/global-methane-tracker-2025/understanding-methane-emissions'),
  metanoPnuma: fonte('Programa das Nações Unidas para o Meio Ambiente: fatos sobre o metano', 'https://www.unep.org/en/explore-topics/energy/facts-about-methane'),
  metanoBrasil: fonte('Agência Gov: o Brasil e o Compromisso Global do Metano (2026)', 'https://agenciagov.ebc.com.br/noticias/202611/brasil-apresenta-acoes-para-reduzir-emissoes-de-metano-durante-reuniao-ministerial-na-cop31'),
  oxidoNitrosoEpa: fonte('Agência ambiental dos Estados Unidos: óxido nitroso', 'https://19january2025snapshot.epa.gov/ghgemissions/nitrous-oxide-emissions'),
  dioxinasOms: fonte('Organização Mundial da Saúde: dioxinas', 'https://www.who.int/news-room/fact-sheets/detail/dioxins-and-their-effects-on-human-health'),
  leiAguas: fonte('Lei 9.433/1997 (recursos hídricos)', `${planalto}/leis/l9433.htm`),
  arBrasil: fonte('Ministério do Meio Ambiente: guia do índice de qualidade do ar (2025) e Resolução Conama 506/2024', 'https://www.normasbrasil.com.br/norma/resolucao-506-2024_467326.html'),
  arPernambuco: fonte('CPRH (Pernambuco): poluentes do ar', 'https://www2.cprh.pe.gov.br/monitoramento-ambiental/qualidade-do-ar-2/poluentes-atmosfericos/'),
  noaaAcidez: fonte('Agência de oceanos dos Estados Unidos (NOAA): acidificação do mar', 'https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification'),
  conamaDetergentes: fonte('Resolução Conama 359/2005 (fósforo em detergentes)', 'https://www.normasbrasil.com.br/norma/resolucao-359-2005_101052.html'),
  ozonioBrasil: fonte('Ministério do Meio Ambiente: proteção da camada de ozônio no Brasil', 'https://www.gov.br/mma/pt-br/composicao/smc/dpmi/ozonio/repositorio/publicacoes/protecao_camada_ozonio_acoes_brasileiras.pdf'),
  benzenoPostos: fonte('Norma Regulamentadora 20, anexo IV (benzeno em postos)', 'https://benzeno.ensp.fiocruz.br/sites/default/files/nr-20-atualizada-20.pdf'),
  arla: fonte('Ibama: cartilha do Arla 32', 'https://www.gov.br/ibama/pt-br/assuntos/emissoes-e-residuos/emissoes/arquivos/cartilha-arla-32.pdf'),
  arOms: fonte('Organização Mundial da Saúde: poluição do ar', 'https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health'),
  aromaticos: wiki('Polycyclic aromatic hydrocarbon'),
  nr33: fonte('Norma Regulamentadora 33 (espaços confinados)', 'https://www.normasbrasil.com.br/norma/portaria-1690-2022_433071.html'),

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
  fertirrigacao: fonte('Embrapa: adubos na água de irrigação (2021)', 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1138582/1/Fertilizantes-e-agroquimicos-aplicados-via-agua-de-irrigacao-2021.pdf'),
  nitratoPocos: fonte('Embrapa: nitrato na água subterrânea', 'https://www.infoteca.cnptia.embrapa.br/bitstream/doc/546464/1/doc57.pdf'),
  biomaphos: fonte('Pesquisa Fapesp: bactérias que soltam o fósforo do solo', 'https://revistapesquisa.fapesp.br/colaboracao-entre-planta-e-bacteria/'),
  fixacaoNitrogenio: fonte('Pesquisa Fapesp: Johanna Döbereiner e a soja', 'https://revistapesquisa.fapesp.br/mudanca-na-producao/'),
  fixacaoEconomia: fonte('Agência Gov: a economia da fixação de nitrogênio e o Prêmio Mundial da Alimentação (2025)', 'https://agenciagov.ebc.com.br/noticias/202506/cientista-da-embrapa-ganha-premio-mundial-da-alimentacao-nobel-da-agricultura'),
  ureiaPerdas: fonte('Revista Ciência Agronômica: perda de amônia da ureia', 'https://www.scielo.br/j/rca/a/FhLNrdGhTkJCTxqYqNzpRZb/?lang=en'),
  oxidoNitrosoSolo: fonte('Embrapa: óxido nitroso dos solos', 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1171807/1/OK-cap-26.pdf'),
  fertilizantesImportados: fonte('Band Agro: fertilizantes importados (2026)', 'https://www.band.com.br/agro/noticias/brasil-busca-reduzir-dependencia-de-fertilizantes-importados-202605060935'),
  potassioAnm: fonte('ANM: Sumário Mineral 2026, potássio', 'https://www.gov.br/anm/pt-br/assuntos/economia-mineral/publicacoes/sumario-mineral/sumario-mineral-brasileiro-2026/potassio.pdf'),
  nitratoAmonio: fonte('CNN Brasil: nitrato de amônio e o Exército', 'https://www.cnnbrasil.com.br/internacional/nitrato-de-amonio-e-controlado-pelo-exercito-no-brasil-e-serve-como-fertilizante/'),
  haber: wiki('Haber process'),
  eutrofizacao: wiki('Eutrophication'),
  bordalesa: wiki('Bordeaux mixture'),
  daninhasSoja: fonte('Embrapa: plantas daninhas na soja (2020)', 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1128405/1/p.-265-280-de-SP-17-2020-online.pdf'),
  graosGuardados: fonte('Embrapa: pragas de grãos armazenados (2015)', 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1015628/1/MIPgraosarmazenados.pdf'),
  nitratoSaude: artigo('nitrato na água de beber e saúde (2018)', '10.3390/ijerph15071557'),
  amoniaAie: fonte('Agência Internacional de Energia: o futuro da amônia (2021)', 'https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary'),
  fumace: fonte('Agência Gov: como funciona o fumacê', 'https://agenciagov.ebc.com.br/noticias/202403/saiba-como-e-utilizado-o-fumace-no-combate-ao-mosquito-da-dengue'),

  // Saúde, energia, guerra
  iarc: fonte('IARC: lista de agentes classificados', 'https://monographs.iarc.who.int/list-of-classifications'),
  mip: fonte('Anvisa: medicamentos isentos de prescrição (IN 285/2024)', 'https://www.fitoterapiabrasil.com.br/sites/default/files/legislacao/in_285_2024_.pdf'),
  controlados: fonte('Anvisa: listas da Portaria 344/1998', `${anvisa}/assuntos/medicamentos/controlados/lista-substancias`),
  receitaEletronica: fonte('Anvisa: receita eletrônica de remédio controlado (RDC 1.000/2025)', `${anvisa}/assuntos/medicamentos/controlados/sncr/farmacias/perguntas-e-respostas-rdc-1000-2025-2a-edicao.pdf`),
  antibioticos: fonte('Anvisa: antibióticos com retenção de receita (RDC 471/2021)', 'https://ses.sp.bvs.br/wp-content/uploads/2021/02/U_RS-MS-ANVISA-RDC-471_230221.pdf'),
  farmaciaPopular: fonte('Ministério da Saúde: Farmácia Popular', `${saude}/composicao/sectics/farmacia-popular`),
  diabetes: fonte('Ministério da Saúde: diabetes', `${saude}/assuntos/saude-de-a-a-z/d/diabetes`),
  salIodado: fonte('Anvisa: RDC 604/2022 (iodo no sal)', 'https://antigo.anvisa.gov.br/documents/10181/6394607/RDC_604_2022_COMP.pdf/4af228e9-d771-4e53-95f6-a003a86ac020'),
  fluoretos: fonte('Ministério da Saúde: guia do uso de fluoretos', `${saude}/composicao/saps/brasil-sorridente/publicacoes/guia-de-recomendacoes-para-o-uso-de-fluoretos-no-brasil.pdf`),
  formol: fonte('Anvisa: formol e alisantes', `${anvisa}/acessoainformacao/perguntasfrequentes/cosmeticos/alisantes`),
  metanol2025: fonte('Ministério da Saúde: intoxicação por metanol em 2025', `${saude}/assuntos/noticias/2025/dezembro/com-a-reducao-de-novos-casos-governo-do-brasil-encerra-sala-de-situacao-sobre-intoxicacao-por-metanol`),
  vitaminaA: fonte('Ministério da Saúde: suplementação de vitamina A', `${saude}/composicao/saps/nutrisus/programa-nacional-de-suplementacao-de-vitamina-a`),
  triagemNeonatal: fonte('Ministério da Saúde: teste do pezinho (triagem neonatal)', `${saude}/composicao/saes/triagem-neonatal`),
  lactose: fonte('Anvisa: rotulagem de lactose', `${anvisa}/centraisdeconteudo/publicacoes/alimentos/perguntas-e-respostas-arquivos/rotulagem-de-lactose.pdf`),
  acucarOms: fonte('Organização Mundial da Saúde: menos açúcar (2015)', 'https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children'),
  sodioOms: fonte('Organização Mundial da Saúde: menos sódio', 'https://www.who.int/news-room/fact-sheets/detail/sodium-reduction'),
  lupa: fonte('Anvisa: rotulagem nutricional com a lupa', `${anvisa}/assuntos/noticias-anvisa/2022/rotulagem-nutricional-novas-regras-entram-em-vigor-em-75-dias`),
  ozonio: fonte('Ministério da Saúde: ozonioterapia', `${saude}/canais-de-atendimento/sala-de-imprensa/notas-a-imprensa/2023/sobre-a-lei-que-autoriza-a-ozonioterapia-como-tratamento-complementar`),
  misturas: fonte('Anvisa: não misture produtos de limpeza', `${anvisa}/assuntos/noticias-anvisa/2026/misturar-produtos-de-limpeza-nao-e-uma-boa-ideia-e-pode-ser-perigoso`),
  dioxidoCloro: fonte('Ministério da Saúde: dióxido de cloro não é remédio', `${saude}/assuntos/saude-com-ciencia/noticias/2024/abril/ministerio-da-justica-notifica-sites-que-vendem-dioxido-de-cloro-como-solucao-para-201cinativar201d-vacinas-e-201ccurar201d-autismo`),
  policiaFederal: fonte('Polícia Federal: produtos químicos controlados (Portaria MJSP 204/2022)', 'https://www.gov.br/pf/pt-br/assuntos/produtos-quimicos/legislacao/listas204.pdf'),
  fenolAnvisa: fonte('Conselho Federal de Farmácia: Anvisa mantém a proibição do fenol', 'https://site.cff.org.br/noticia/Noticias-gerais/30/09/2024/anvisa-mantem-proibicao-do-uso-de-fenol-para-fins-esteticos-e-outros-nao-autorizados'),
  fenolMorte: fonte('CNN Brasil: fenol proibido após morte em São Paulo', 'https://www.cnnbrasil.com.br/nacional/venda-e-uso-de-fenol-sao-proibidos-pela-avisa-apos-morte-de-paciente-em-sp/'),
  pmma: fonte('Anvisa: preenchedores só nas indicações aprovadas (2026)', `${anvisa}/assuntos/noticias-anvisa/2026/anvisa-recomenda-preenchedores-dermicos-somente-dentro-das-indicacoes-aprovadas`),
  leiAlcoolMenores: fonte('Lei 13.106/2015 (bebida alcoólica e menores de 18 anos)', `${planalto}/_ato2015-2018/2015/lei/l13106.htm`),
  eca: fonte('Estatuto da Criança e do Adolescente, art. 81', 'https://www.legjur.com/legislacao/art/lei_00080691990-81'),
  backer: fonte('Ministério Público de Minas Gerais: o caso Backer', 'https://www.mpmg.mp.br/portal/menu/comunicacao/noticias/mpmg-oferece-denuncia-contra-10-pessoas-envolvidas-na-contaminacao-de-cervejas-da-backer-e-pela-morte-e-lesao-de-consumidores.shtml'),
  jatoAreia: fonte('Portaria 99/2004 (jato de areia)', 'https://www.guiatrabalhista.com.br/legislacao/portaria99.htm'),
  disqueIntoxicacao: fonte('Conselho Federal de Medicina: Disque-Intoxicação da Anvisa', 'https://portal.cfm.org.br/noticias/anvisa-cria-disque-intoxicacao/'),
  ben2026: fonte('NovaCana: Balanço Energético Nacional 2026', 'https://www.novacana.com/noticias/participacao-cana-matriz-energetica-cai-segundo-ano-consecutivo-280726'),
  e32: fonte('Resolução CNPE 9/2026 (etanol na gasolina)', 'https://www.gov.br/mme/pt-br/assuntos/conselhos-e-comites/cnpe/resolucoes-do-cnpe/2026/resolucao-9-dou.pdf'),
  leiHidrogenio: fonte('Lei 14.948/2024 (hidrogênio de baixa emissão)', 'https://www.gov.br/mme/pt-br/acesso-a-informacao/legislacao/leis/lei-n-14-948-2024.pdf'),
  glpAnp: fonte('Resolução ANP 825/2020 (gás de cozinha)', 'https://www.normasbrasil.com.br/norma/resolucao-825-2020_475477.html'),
  braskem: fonte('Jornal do Comércio: plástico de cana em Triunfo (2026)', 'https://www.jornaldocomercio.com/economia/2026/09/1264156-planta-de-plastico-verde-em-triunfo-completa-16-anos-de-producao.html'),
  petReciclado: fonte('Folha de Pernambuco: censo da reciclagem do PET, dados da Abipet (2025)', 'https://www.folhape.com.br/economia/em-dois-anos-pais-aumenta-reciclagem-de-embalagens-pet-em-14/399829/'),
  siliconeIndustrial: fonte('Revista Brasileira de Cirurgia Plástica: silicone industrial (2020)', 'https://scielo.br/j/rbcp/a/6NXSF8C9Hfw3PFx8zbfQtDS/?lang=en'),
  neoprenoJustica: fonte('Departamento de Justiça dos Estados Unidos: processo da fábrica de neopreno (2023)', 'https://www.justice.gov/opa/pr/justice-department-files-complaint-alleging-public-health-endangerment-caused-denka'),
  neoprenoDesistencia: fonte('Departamento de Justiça dos Estados Unidos: fim do processo (2025)', 'https://www.justice.gov/opa/pr/justice-department-dismisses-suit-against-denka-delivering-president-trumps-mandate-end'),
  nobel1963: fonte('Prêmio Nobel: Química, 1963', 'https://www.nobelprize.org/prizes/chemistry/1963/summary/'),
  plaHistoria: fonte('Saylor Academy: a história da NatureWorks e do PLA', 'https://saylordotorg.github.io/text_sustainability-innovation-and-entrepreneurship/s12-01-natureworks-green-chemistry-s-.html'),
  neopentanoUsos: fonte('ChemicalBook: neopentano', 'https://m.chemicalbook.com/ChemicalProductProperty_EN_CB0703130.htm'),
  nitrobenzenoHistoria: fonte('Encyclopædia Britannica de 1911: nitrobenzeno', 'https://studylight.org/encyclopedias/eng/bri/n/nitrobenzene.html'),
  glicerolHistoria: fonte('Encyclopedia.com: glicerol', 'https://www.encyclopedia.com/science/encyclopedias-almanacs-transcripts-and-maps/glycerol'),
  hidroxidoNaAgua: artigo('como o íon hidróxido anda na água (2002)', '10.1038/nature00797'),
  descarteRemedios: fonte('Decreto 10.388/2020 (descarte de remédios)', 'https://www2.camara.leg.br/legin/fed/decret/2020/decreto-10388-5-junho-2020-790285-publicacaooriginal-160824-pe.html'),
  livroVelho: fonte('Smithsonian Magazine: o cheiro de livro velho', 'https://www.smithsonianmag.com/smart-news/that-old-book-smell-is-a-mix-of-grass-and-vanilla-710038/'),
  nobelMedicina2021: fonte('Prêmio Nobel: Medicina, 2021', 'https://www.nobelprize.org/prizes/medicine/2021/summary/'),
  nobelMedicina1998: fonte('Prêmio Nobel: Medicina, 1998', 'https://www.nobelprize.org/prizes/medicine/1998/summary/'),
  bisfenol: fonte('Anvisa: bisfenol A', `${anvisa}/setorregulado/regularizacao/alimentos/bisfenol-a`),
  lenhaOms: fonte('Organização Mundial da Saúde: a fumaça da lenha dentro de casa (2025)', 'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health'),
  glp: fonte('Cartilha do gás de cozinha (Sindigás, no site do Ministério de Minas e Energia)', 'https://www.gov.br/mme/pt-br/arquivos/nova-cartilha-sindigas-10-sem-ibp.pdf'),
  opaq: fonte('OPAQ: Convenção sobre Armas Químicas', 'https://www.opcw.org/chemical-weapons-convention')
};
