import { AlertTriangle } from 'lucide-react';
import { maiorMedida, passaDaMesa } from '../../brailleMedidas';

const cm = (mm) => (mm / 10).toFixed(1).replace('.', ',');


/**
 * Aviso laranja, abaixo do visualizador 3D, quando a peça passa de 25 cm em
 * alguma direção. As impressoras de mesa mais comuns têm 25,6 cm (Bambu Lab
 * A1 e P1S) ou 26 cm (Anycubic Kobra X); 25 cm deixa margem de segurança.
 *
 * `estimativa`: a medida ainda é uma estimativa (antes de gerar a peça).
 */
const AvisoTamanhoMesa = ({ medidas, estimativa = false, dica }) => {
  const maior = maiorMedida(medidas);
  if (!passaDaMesa(medidas)) return null;
  return (
    <div role="status" className="mt-4 flex items-start gap-3 rounded-lg border-2 border-orange-400 bg-orange-50 p-4 text-sm text-orange-950">
      <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0 text-orange-600" aria-hidden="true" />
      <div className="space-y-1 text-justify">
        <p className="font-bold">
          {estimativa ? 'Pelo tamanho estimado, a peça' : 'A peça'} tem {cm(maior)} cm na maior medida e pode não caber na impressora.
        </p>
        <p>
          As impressoras 3D mais comuns têm mesa de 25,6 cm (Bambu Lab A1 e P1S) ou 26 cm (Anycubic Kobra X).
          Usamos 25 cm como margem de segurança. {dica || 'Diminua o tamanho ou divida a peça antes de imprimir.'}
        </p>
      </div>
    </div>
  );
};

export default AvisoTamanhoMesa;
