import { test } from 'vitest';
import { conferirEstudos, sozinho, nomeDo, TODOS } from './todosOsElementos';

// Cada elemento sozinho, nos quatro estudos.
test.each(TODOS.map(z => [nomeDo(z), z]))('%s sozinho', async (nome, z) => {
  await conferirEstudos(sozinho(z), nome);
}, 20_000);
