import { ATOMOS } from './atomos';

/** Camadas do elemento: [{ nome, n, l, eletrons, energia, exponents, coefficients }], a interna primeiro. */
export const camadasDe = (z) => ATOMOS[z - 1][1].map(([nome, eletrons, energia, dureza, exponents, coefficients]) => ({ nome, n: Number(nome[0]), l: 'spdf'.indexOf(nome[1]), eletrons, energia, dureza, exponents, coefficients }));
