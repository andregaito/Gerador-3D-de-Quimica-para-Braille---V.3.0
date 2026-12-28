import { strToU8, zipSync } from 'fflate';

/**
 * Arquivo colorido: um 3MF padrão com a peça em sólidos separados (o corpo e
 * os detalhes: textos, Braille, elétrons, escala), cada um de uma cor só.
 *
 * Por que não um OBJ colorido: o Bambu Studio junta o OBJ inteiro num objeto e
 * pinta triângulo por triângulo, o que demora em peças com muitos pontos. No
 * 3MF, uma parte de cor única recebe o filamento inteiro, sem pintura, e no
 * fatiador dá para trocar a cor de cada parte com um clique.
 *
 * O Bambu Studio atual lê as cores do próprio 3MF. O OrcaSlicer e versões
 * antigas do Bambu não olham a cor de cada parte: para eles, o arquivo leva
 * também Metadata/model_settings.config, com o nome e o filamento (1 = corpo,
 * 2 = detalhes) de cada parte.
 *
 * Nas moléculas, cada parte (elemento) traz a sua própria cor em `cor`, e o
 * arquivo leva uma cor e um filamento para cada uma.
 */

/** Cores do arquivo, na ordem dos filamentos, e a posição da cor de cada parte. */
const coresDoArquivo = (partes, corPeca, corDetalhes) => {
  if (!partes.some(p => p.cor)) return { cores: [corPeca, corDetalhes], indiceDa: (p) => (p.detalhe ? 1 : 0) };
  const cores = [...new Set(partes.map(p => p.cor))];
  return { cores, indiceDa: (p) => cores.indexOf(p.cor) };
};

const CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/><Default Extension="config" ContentType="text/xml"/></Types>`;

const RELS = `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`;

const textoXml = (s) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const numero = (n) => String(+n.toFixed(4));

const malhaXml = ({ vertices, indices }) => {
  const linhas = ['<mesh><vertices>'];
  for (let i = 0; i < vertices.length; i += 3) {
    linhas.push(`<vertex x="${numero(vertices[i])}" y="${numero(vertices[i + 1])}" z="${numero(vertices[i + 2])}"/>`);
  }
  linhas.push('</vertices><triangles>');
  for (let i = 0; i < indices.length; i += 3) {
    linhas.push(`<triangle v1="${indices[i]}" v2="${indices[i + 1]}" v3="${indices[i + 2]}"/>`);
  }
  linhas.push('</triangles></mesh>');
  return linhas.join('\n');
};

/** Monta o XML do modelo. Exportado para os testes. */
export function modelo3mfXml(partes, corPeca, corDetalhes, nome) {
  const { cores, indiceDa } = coresDoArquivo(partes, corPeca, corDetalhes);
  const primeiroObjeto = cores.length + 1; // os ids 1, 2... são dos grupos de cor
  const idPeca = primeiroObjeto + partes.length;
  const objetos = partes.map((p, i) => `<object id="${primeiroObjeto + i}" type="model" name="${textoXml(p.nome)}" pid="${indiceDa(p) + 1}" pindex="0">${malhaXml(p)}</object>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:m="http://schemas.microsoft.com/3dmanufacturing/material/2015/02">
<metadata name="Title">${textoXml(nome)}</metadata>
<resources>
${cores.map((cor, i) => `<m:colorgroup id="${i + 1}"><m:color color="${cor.toUpperCase()}FF"/></m:colorgroup>`).join('\n')}
${objetos.join('\n')}
<object id="${idPeca}" type="model" name="${textoXml(nome)}"><components>${partes.map((_, i) => `<component objectid="${primeiroObjeto + i}"/>`).join('')}</components></object>
</resources>
<build><item objectid="${idPeca}"/></build>
</model>`;
}

/** Nome e filamento de cada parte, no formato do OrcaSlicer e do Bambu Studio. */
export function configuracaoPartesXml(partes, nome) {
  const { cores, indiceDa } = coresDoArquivo(partes);
  const primeiroObjeto = cores.length + 1;
  const dado = (chave, valor) => `<metadata key="${chave}" value="${textoXml(String(valor))}"/>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<config>
<object id="${primeiroObjeto + partes.length}">
${dado('name', nome)}${dado('extruder', 1)}
${partes.map((p, i) => `<part id="${primeiroObjeto + i}" subtype="normal_part">${dado('name', p.nome)}${dado('extruder', indiceDa(p) + 1)}</part>`).join('\n')}
</object>
</config>`;
}

/** 3MF pronto para baixar (Uint8Array). */
export function arquivo3mf(partes, corPeca, corDetalhes, nome) {
  return zipSync({
    '[Content_Types].xml': strToU8(CONTENT_TYPES),
    '_rels/.rels': strToU8(RELS),
    '3D/3dmodel.model': strToU8(modelo3mfXml(partes, corPeca, corDetalhes, nome)),
    'Metadata/model_settings.config': strToU8(configuracaoPartesXml(partes, nome))
  });
}
