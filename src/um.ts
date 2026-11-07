/**
 * Exercício 1 - Referência a uma função e resultado de uma chamada
 *
 * Em JavaScript/TypeScript uma função é um VALOR: pode ser guardada em
 * variável, passada como argumento e devolvida por outra função. O que
 * decide se ela é executada são os parênteses.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
function somar(a: number, b: number): number {
  return a + b;
}

const referencia = somar;
const resultado = somar(2, 3);

/**
 * a) Qual é o tipo de cada variável: referencia e resultado?
 *
 *   | Variável   | typeof (execução) | Tipo estático no TypeScript        | Valor            |
 *   | referencia | "function"        | (a: number, b: number) => number   | a função somar   |
 *   | resultado  | "number"          | number                             | 5                |
 *
 * const referencia = somar;   → NÃO executa nada. Sem parênteses, só
 *                               copia uma referência à mesma função:
 *                               referencia === somar é true.
 * const resultado = somar(2, 3); → EXECUTA a função com a = 2 e b = 3
 *                               e guarda o RETORNO, 5.
 */
console.log("typeof referencia:", typeof referencia); // function
console.log("typeof resultado:", typeof resultado); // number
console.log("referencia === somar:", referencia === somar); // true

// Em posição de TIPO, o typeof do TypeScript devolve o tipo estático:
type TipoSomar = typeof somar; // (a: number, b: number) => number
const outraReferencia: TipoSomar = referencia;
console.log("outraReferencia(1, 1):", outraReferencia(1, 1)); // 2

/**
 * b) Como utilizar a variável referencia para somar 4 e 6?
 *
 * Como referencia guarda uma função, basta CHAMÁ-LA como se fosse somar.
 */
console.log("referencia(4, 6):", referencia(4, 6)); // 10

/**
 * O que NÃO funciona: resultado é o número 5, e número não pode ser
 * chamado. O compilador recusa a linha (TS2349: This expression is not
 * callable) e, se ela rodasse, o JavaScript lançaria um TypeError.
 */
try {
  // @ts-expect-error resultado é number, e number não tem assinatura de chamada
  resultado(4, 6);
} catch (erro) {
  if (erro instanceof TypeError) {
    console.log("resultado(4, 6) em execução:", erro.message);
  }
}

/**
 * Regra de bolso: sem parênteses → passo a função;
 *                 com parênteses → passo o que ela retornou.
 */
