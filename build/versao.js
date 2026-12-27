// Versão e data mostradas no rodapé, lidas do CHANGELOG.md no build. Assim o
// rodapé acompanha cada publicação sem ninguém precisar editar o texto.
import { readFileSync } from 'node:fs';

/** Primeira versão listada no changelog: { numero: '3.17.0', data: '2026-12-27' }. */
export function versaoDoChangelog(changelog) {
  const m = changelog.match(/^## \[(\d+\.\d+\.\d+)\] - (\d{4}-\d{2}-\d{2})\s*$/m);
  if (!m) throw new Error('CHANGELOG.md: não encontrei uma versão no formato "## [1.2.3] - AAAA-MM-DD"');
  return { numero: m[1], data: m[2] };
}

export function lerVersao() {
  const ler = (arquivo) => readFileSync(new URL(`../${arquivo}`, import.meta.url), 'utf8');
  const versao = versaoDoChangelog(ler('CHANGELOG.md'));
  const doPacote = JSON.parse(ler('package.json')).version;
  if (versao.numero !== doPacote) {
    throw new Error(`Versões diferentes: CHANGELOG.md tem ${versao.numero} e package.json tem ${doPacote}`);
  }
  return versao;
}
