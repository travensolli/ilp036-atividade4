/**
 * Exercício 5 - Aplicação de operações sobre o valor de uma compra
 *
 * calcularValorFinal recebe o valor inicial e um ARRAY DE FUNÇÕES. As
 * operações rodam na ordem do array, e a saída de uma é a entrada da
 * próxima, como numa linha de montagem (pipeline).
 */

// ─── a) calcularValorFinal ───────────────────────────────────────────
type Operacao = (valor: number) => number;

function calcularValorFinal(valorInicial: number, operacoes: Operacao[]): number {
  let valor = valorInicial;

  for (const operacao of operacoes) {
    valor = operacao(valor); // a saída de uma operação é a entrada da próxima
  }

  return valor;
}

/**
 * Array vazio: o laço não executa nenhuma vez e a função devolve o valor
 * inicial sem modificação, sem precisar de if.
 *
 * Por que for...of e não for (let i = 0; ...)? Com noUncheckedIndexedAccess,
 * operacoes[i] tem tipo Operacao | undefined e operacoes[i](valor) não
 * compila (seria preciso operacoes[i]!(valor)). O for...of já entrega
 * cada elemento como Operacao.
 *
 * O mesmo acúmulo com reduce, que também recebe um callback:
 *      operacoes.reduce((valor, operacao) => operacao(valor), valorInicial)
 */
console.log("Array vazio:", calcularValorFinal(200, [])); // 200

// ─── b) As três operações ────────────────────────────────────────────
function aplicarDesconto(valor: number): number {
  return valor * 0.9; // reduz 10% → fica 90% do valor
}

function adicionarFrete(valor: number): number {
  return valor + 20; // acrescenta R$ 20,00
}

function aplicarImposto(valor: number): number {
  return valor * 1.05; // aumenta 5% → fica 105% do valor
}

// ─── c) R$ 200,00 com desconto → frete → imposto ─────────────────────
const valorC = calcularValorFinal(200, [aplicarDesconto, adicionarFrete, aplicarImposto]);
console.log(`c) Valor final: R$ ${valorC.toFixed(2)}`); // R$ 210.00

/**
 *   | Etapa  | Operação                       | Valor  |
 *   | início | -                              | 200,00 |
 *   | 1      | aplicarDesconto → 200 × 0,9    | 180,00 |
 *   | 2      | adicionarFrete → 180 + 20      | 200,00 |
 *   | 3      | aplicarImposto → 200 × 1,05    | 210,00 |
 *
 * toFixed(2) formata com exatamente duas casas e devolve uma string,
 * o que também esconde ruídos de ponto flutuante.
 */

// ─── d) Mesma compra, ordem frete → desconto → imposto ───────────────
const valorD = calcularValorFinal(200, [adicionarFrete, aplicarDesconto, aplicarImposto]);
console.log(`d) Valor final: R$ ${valorD.toFixed(2)}`); // R$ 207.90

/**
 *   | Etapa  | Operação                       | Valor  |
 *   | início | -                              | 200,00 |
 *   | 1      | adicionarFrete → 200 + 20      | 220,00 |
 *   | 2      | aplicarDesconto → 220 × 0,9    | 198,00 |
 *   | 3      | aplicarImposto → 198 × 1,05    | 207,90 |
 *
 * Por que mudou? As operações não são comutativas. Em (d) o frete entra
 * antes do desconto, então os 10% também incidem sobre os R$ 20,00
 * (20 × 0,9 = 18). Antes do imposto o valor fica R$ 2,00 menor, e com o
 * imposto a diferença final é 2 × 1,05 = R$ 2,10.
 */

// ─── e) Cupom de R$ 15,00 inline no final do array do item (c) ───────
const valorE = calcularValorFinal(200, [
  aplicarDesconto,
  adicionarFrete,
  aplicarImposto,
  (valor) => valor - 15, // cupom de R$ 15,00
]);
console.log(`e) Valor final: R$ ${valorE.toFixed(2)}`); // R$ 195.00

/**
 * As três primeiras operações levam a 210,00 (como em c) e o cupom
 * desconta 15: 210,00 − 15,00 = 195,00. Funções nomeadas e uma arrow
 * function inline convivem no mesmo array porque têm a mesma assinatura;
 * na arrow, valor é deduzido como number pelo tipo Operacao[].
 */

// Formato brasileiro, como alternativa ao toFixed:
console.log(valorE.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
