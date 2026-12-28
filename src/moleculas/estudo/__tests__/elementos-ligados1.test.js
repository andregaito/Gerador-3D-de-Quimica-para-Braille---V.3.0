import { test } from 'vitest';
import { conferirEstudos, ligado, nomeDo, TODOS } from './todosOsElementos';

// Cada elemento ligado a um flúor ou cloro, nos quatro estudos.
test.each(TODOS.slice(0, 59).map(z => [nomeDo(z), z]))('%s ligado', async (nome, z) => {
  await conferirEstudos(ligado(z, z === 9 ? 17 : 9), nome);
}, 20_000);
