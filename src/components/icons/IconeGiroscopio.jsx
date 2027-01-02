/** Giroscópio: anel de fora, anel inclinado e núcleo, com os pinos. */
const IconeGiroscopio = (props) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" {...props}>
    <circle cx="24" cy="24" r="18" />
    <ellipse cx="24" cy="24" rx="18" ry="7" />
    <ellipse cx="24" cy="24" rx="6" ry="12.5" />
    <circle cx="24" cy="24" r="2.5" fill="currentColor" stroke="none" />
    <path d="M24 2v4M24 42v4" />
  </svg>
);

export default IconeGiroscopio;
