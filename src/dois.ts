/**
 * Exercício 2 - Função como parâmetro
 *
 * operar não sabe somar nem multiplicar: ela só sabe PERCORRER o array
 * acumulando. Quem decide o que acontece em cada passo é a função
 * recebida no parâmetro operacao (o callback).
 */

// ─── Código do enunciado ─────────────────────────────────────────────
type Operacao = (a: number, b: number) => number;

function somar(a: number, b: number): number {
  return a + b;
}

function multiplicar(a: number, b: number): number {
  return a * b;
}

/**
 * Observação sobre o tsconfig estrito: com noUncheckedIndexedAccess,
 * valores[0] tem tipo number | undefined (o array pode estar vazio), e o
 * operar do enunciado não compila:
 *
 *   TS2345: Argument of type 'number | undefined' is not assignable to
 *           parameter of type 'number'.
 *
 * A versão abaixo mantém a lógica e só trata o array vazio com uma
 * exceção (Aula 6). Depois do if, total é estreitado para number; o "!"
 * em valores[i] é seguro porque i < valores.length.
 */
function operar(valores: number[], operacao: Operacao): number {
  let total = valores[0];

  if (total === undefined) {
    throw new Error("O array não pode estar vazio.");
  }

  for (let i = 1; i < valores.length; i++) {
    total = operacao(total, valores[i]!); // ← aqui o callback é chamado de volta
  }

  return total;
}

const numeros = [4, 8, 5, 2];

/**
 * Resposta (lacunas): somar e multiplicar vão SEM parênteses, porque a
 * ideia é entregar a função para operar chamar, e não chamá-la aqui.
 */
console.log(`Somatório: ${operar(numeros, somar)}`); // 19
console.log(`Produto: ${operar(numeros, multiplicar)}`); // 320

/**
 * Maior valor com uma arrow function inline, sem Math.max: o ternário
 * devolve o maior dos dois valores recebidos. a e b não precisam de
 * tipo: o TypeScript deduz number pelo tipo Operacao do parâmetro
 * (tipagem contextual).
 */
console.log(`Maior valor: ${operar(numeros, (a, b) => (a > b ? a : b))}`); // 8

/**
 * Teste de mesa com numeros = [4, 8, 5, 2]:
 *
 *   | Passo  | i | Somatório         | Produto                   | Maior      |
 *   | início | - | total = 4         | total = 4                 | total = 4  |
 *   | 1      | 1 | somar(4, 8) = 12  | multiplicar(4, 8) = 32    | (4, 8) → 8 |
 *   | 2      | 2 | somar(12, 5) = 17 | multiplicar(32, 5) = 160  | (8, 5) → 8 |
 *   | 3      | 3 | somar(17, 2) = 19 | multiplicar(160, 2) = 320 | (8, 2) → 8 |
 *
 * Trocando > por <, a mesma operar encontra o MENOR valor: um único laço
 * serve para várias operações diferentes.
 */
console.log(`Menor valor: ${operar(numeros, (a, b) => (a < b ? a : b))}`); // 2

// O array vazio agora é tratado pela exceção, em vez de devolver undefined.
try {
  operar([], somar);
} catch (erro) {
  if (erro instanceof Error) {
    console.log("operar([], somar):", erro.message);
  }
}
