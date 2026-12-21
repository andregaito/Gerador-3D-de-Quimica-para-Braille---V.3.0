// ============================================================================
// MEDIDAS PADRÃO DA CELA BRAILLE (arquivo leve, sem JSCAD: pode ser usado
// pela página para estimar o tamanho da placa antes de gerar a peça).
// Normas Técnicas para a Produção de Textos em Braille (MEC/SECADI, 2018),
// Apêndice D, que reproduz a ABNT NBR 9050 (item 5.6.1.3):
//   diâmetro do ponto na base 2 mm · altura do ponto 0,65 mm
//   distância entre pontos (centro a centro) 2,7 mm
//   separação entre celas 6,6 mm · separação entre linhas 10,8 mm
// (até a versão 3.8 o site usava 1,9 / 0,75 / 2,5 / 6,0 / 10,0 mm)
// ============================================================================
export const MEDIDAS_BRAILLE_NORMA = {
  alturaPonto: 0.65,
  diametroPonto: 2.0,
  distPontos: 2.7,
  distCelas: 6.6,
  distLinhas: 10.8
};

// Maior medida de peça sem aviso: 25 cm, margem de segurança para as
// impressoras de mesa comuns de 25,6 cm (Bambu Lab A1 e P1S) e 26 cm
// (Anycubic Kobra X).
export const LIMITE_MESA_MM = 250;

/**
 * Tamanho da placa Braille (mm) antes de gerar, pela mesma conta do gerador 3D.
 * Não considera o texto do verso, que pode fazer a placa crescer.
 */
export function estimarPlacaBraille(celas, config = {}) {
  const N = MEDIDAS_BRAILLE_NORMA;
  const dp = Number(config.distPontos ?? N.distPontos);
  const dc = Number(config.distCelas ?? N.distCelas);
  const dl = Number(config.distLinhas ?? N.distLinhas);
  const margem = Number(config.margem ?? 2);
  let maxCols = 0; let col = 0; let linhas = 1;
  celas.forEach(c => {
    if (c.isNewline) { linhas++; col = 0; } else { col++; maxCols = Math.max(maxCols, col); }
  });
  if (!maxCols) return null;
  const x = (maxCols - 1) * dc + dp + 2 * margem;
  const y = (linhas - 1) * dl + 2 * dp + 2 * margem;
  const z = Number(config.espessuraPlaca ?? 5) + Number(config.alturaPonto ?? N.alturaPonto);
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, z: Math.round(z * 10) / 10, colunas: maxCols, linhas };
}

/** Maior medida da peça (mm), ou 0 sem medidas. */
export const maiorMedida = (medidas) => (medidas ? Math.max(Number(medidas.x) || 0, Number(medidas.y) || 0, Number(medidas.z) || 0) : 0);

/** A peça passa dos 25 cm de margem segura da mesa? */
export const passaDaMesa = (medidas) => maiorMedida(medidas) > LIMITE_MESA_MM;
