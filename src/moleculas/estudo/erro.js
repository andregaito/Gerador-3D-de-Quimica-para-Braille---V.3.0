/** Erro com uma explicação para o visitante. */
export class ErroDeCalculo extends Error {
  constructor(mensagem) { super(mensagem); this.name = 'ErroDeCalculo'; }
}
