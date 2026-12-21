/**
 * Silhueta de impressora 3D no mesmo traço dos ícones do site (Lucide:
 * 24 x 24, linha de 2 px, cantos arredondados, cor do texto).
 * Desenho próprio: gabinete, eixo com o bico, filamento e a peça na mesa.
 */
const IconeImpressora3D = ({ className = 'w-6 h-6', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}
  >
    {/* Gabinete e base */}
    <path d="M4 18V4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14" />
    <rect x="2" y="18" width="20" height="3" rx="1" />
    {/* Eixo X e carro com o bico */}
    <path d="M4 7h16" />
    <rect x="9.5" y="5.5" width="5" height="3.5" rx="0.5" />
    <path d="M11 9l1 2 1-2" />
    {/* Peça sendo impressa sobre a mesa */}
    <path d="M9 15.5h6" />
    <rect x="10" y="12.5" width="4" height="3" rx="0.5" />
    {/* LED do painel */}
    <path d="M6 19.5h.01" />
  </svg>
);

export default IconeImpressora3D;
