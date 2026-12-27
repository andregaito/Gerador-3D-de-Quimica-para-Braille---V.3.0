// ============================================================================
// PEÇA COLORIDA: QUANTO A SEGUNDA COR ENTRA NO CORPO
// Regra única para todas as peças (Braille, blocos iônicos, giroscópios, réguas).
// ============================================================================

// A segunda cor entra 1,5 mm no corpo, para ficar presa em várias linhas de
// impressão e não descolar.
export const PROFUNDIDADE_ENCAIXE = 1.5;
const PAREDE_ENCAIXE = 0.6; // material mínimo entre a segunda cor e a gravação do verso (ou o furo do pino)

/** Quanto a segunda cor entra no corpo; em peças finas entra menos, para não atravessar. */
export const profundidadeEncaixe = (disponivel) => Math.min(PROFUNDIDADE_ENCAIXE, Math.max(disponivel - PAREDE_ENCAIXE, disponivel / 2));

// O corte passa um pouco da face, para não deixar faces coincidentes.
export const SOBRA_CORTE = 0.2;
