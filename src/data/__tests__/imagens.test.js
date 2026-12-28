import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('as imagens publicadas não levam metadados', () => {
  const pastas = ['src/assets', 'public'].map(p => fileURLToPath(new URL(`../../../${p}`, import.meta.url)));
  const imagens = pastas.flatMap(p => readdirSync(p, { recursive: true }).map(a => join(p, a))).filter(a => /\.(png|jpe?g|webp)$/i.test(a));
  expect(imagens.length).toBeGreaterThan(20);
  const comMetadados = imagens.filter(a => /<x:xmpmeta|<\?xpacket|Exif\0\0|eXIf/.test(readFileSync(a).toString('latin1')));
  expect(comMetadados).toEqual([]);
});
