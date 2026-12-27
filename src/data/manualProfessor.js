// ============================================================================
// CONTEÚDO DA ABA "MANUAL DO PROFESSOR"
// Para publicar um plano de aula, acrescente um item na lista `planos` do kit:
//   { titulo: '...', etapa: '...', duracao: '...', objetivo: '...', passos: ['...', '...'],
//     adaptacoes: '...', avaliacao: '...', arquivo: '/downloads/planos/nome.pdf' }
// Só o título é obrigatório; o que faltar não aparece na página.
// ============================================================================
export const KITS_MANUAL = [
  { path: 'gerador', nome: 'Placas do Gerador Braille', temas: 'Fórmulas, íons e equações químicas em Braille', planos: [] },
  { path: 'ionicos', nome: 'Blocos Iônicos', temas: 'Ligação iônica, valência e balanceamento', planos: [] },
  { path: 'dados-radioativos', nome: 'Dados Radioativos', temas: 'Decaimento radioativo e meia-vida', planos: [] },
  { path: 'giroscopios', nome: 'Giroscópios Atômicos', temas: 'Modelo atômico e elétrons por camada', planos: [] },
  { path: 'reguas', nome: 'Réguas Químicas', temas: 'Desenho de vidrarias e moléculas', planos: [] }
];

export const PARTES_DO_PLANO = [
  ['Tema e etapa de ensino', 'o conteúdo de química e a série indicada.'],
  ['Objetivos', 'o que o estudante deve conseguir fazer ao final.'],
  ['Materiais e preparo', 'as peças para imprimir, a quantidade por grupo e o tempo de aula.'],
  ['Passo a passo', 'a condução da atividade, do início ao fechamento.'],
  ['Acessibilidade', 'orientações para estudantes cegos, com baixa visão e com daltonismo.'],
  ['Avaliação', 'como verificar o que foi aprendido.']
];
