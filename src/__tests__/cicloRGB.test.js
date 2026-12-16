import { describe, expect, test } from 'vitest';
import { corDoTom, corDoCicloRGB, diferencaPerceptual, DURACAO_CICLO_MS, INTERVALO_CICLO_MS } from '../utils/cicloRGB';

const rgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const tomHsl = (hex) => {
  const [r, g, b] = rgb(hex).map(v => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return 0;
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};

describe('ciclo de cores RGB gamer', () => {
  test('sempre gera um hexadecimal válido', () => {
    for (let t = 0; t < 360; t += 7) expect(corDoTom(t)).toMatch(/^#[0-9a-f]{6}$/);
  });

  test('percorre o espectro inteiro: vermelho, amarelo, verde, ciano, azul e magenta aparecem', () => {
    const tons = Array.from({ length: 360 }, (_, i) => tomHsl(corDoTom(i)));
    const faixas = { vermelho: [345, 15], amarelo: [45, 70], verde: [100, 140], ciano: [170, 200], azul: [210, 250], magenta: [285, 325] };
    for (const [nome, [de, ate]] of Object.entries(faixas)) {
      const aparece = tons.some(h => (de > ate ? h >= de || h <= ate : h >= de && h <= ate));
      expect(aparece, nome).toBe(true);
    }
  });

  test('as cores são vivas (nada acinzentado)', () => {
    for (let t = 0; t < 360; t += 5) {
      const [r, g, b] = rgb(corDoTom(t));
      expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeGreaterThan(90);
    }
  });

  test('transição suave: a cor muda sempre no mesmo ritmo percebido, sem saltos', () => {
    const passos = [];
    for (let t = 0; t < DURACAO_CICLO_MS; t += INTERVALO_CICLO_MS) {
      passos.push(diferencaPerceptual(corDoCicloRGB(t), corDoCicloRGB(t + INTERVALO_CICLO_MS)));
    }
    const media = passos.reduce((a, b) => a + b, 0) / passos.length;
    expect(media).toBeLessThan(0.03); // passo pequeno (o CSS ainda suaviza entre eles)
    expect(Math.max(...passos)).toBeLessThan(media * 1.6);
  });

  test('o ciclo depende só do relógio e fecha a volta', () => {
    expect(corDoCicloRGB(1234)).toBe(corDoCicloRGB(1234 + DURACAO_CICLO_MS));
  });
});
