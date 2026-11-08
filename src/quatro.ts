/**
 * Exercício 4 - Validação da situação de um aluno com callbacks
 *
 * validarAluno contém só a REGRA de negócio (qual é a situação). O que
 * fazer em cada situação fica com quem chama, através dos callbacks.
 *
 * Código original do enunciado (duas situações):
 *
 *   function validarAluno(nota: number, frequencia: number, ok: Notificacao, nok: Notificacao) {
 *     if (frequencia < 0.75 || (frequencia >= 0.75 && nota < 6)) {
 *       nok();
 *     } else {
 *       ok();
 *     }
 *   }
 *
 * Nova regra:
 *
 *   | Frequência              | Nota                       | Situação  |
 *   | Inferior a 75%          | Qualquer nota              | Reprovado |
 *   | Igual ou superior a 75% | Inferior a 4               | Reprovado |
 *   | Igual ou superior a 75% | Maior ou igual a 4 e < 6   | Em exame  |
 *   | Igual ou superior a 75% | Maior ou igual a 6         | Aprovado  |
 */

// ─── Resposta ────────────────────────────────────────────────────────
type Notificacao = () => void;

// A terceira situação pede uma terceira ação: um terceiro callback.
function validarAluno(
  nota: number,
  frequencia: number,
  ok: Notificacao,
  nok: Notificacao,
  exame: Notificacao,
): void {
  if (frequencia < 0.75 || nota < 4) {
    nok();
  } else if (nota < 6) {
    exame();
  } else {
    ok();
  }
}

function aprovar(): void {
  console.log("Você está aprovado!");
}

function reprovar(): void {
  console.log("Você está reprovado!");
}

function emExame(): void {
  console.log("Você está em exame!");
}

// As mesmas chamadas do enunciado, agora com o 5º argumento.
validarAluno(5, 0.8, aprovar, reprovar, emExame); // Você está em exame!   ← mudou
validarAluno(6, 0.7, aprovar, reprovar, emExame); // Você está reprovado!
validarAluno(6, 0.8, aprovar, reprovar, emExame); // Você está aprovado!
validarAluno(5, 0.7, aprovar, reprovar, emExame); // Você está reprovado!
validarAluno(5, 0.8, aprovar, reprovar, emExame); // Você está em exame!   ← mudou

// Caso que faltava nas chamadas do enunciado: frequência ok, nota abaixo de 4.
validarAluno(3, 0.8, aprovar, reprovar, emExame); // Você está reprovado!

/**
 * 1) Da tabela para os ifs: cada teste só acontece quando os anteriores
 *    falharam.
 *
 *   | Teste no código     | Linha da tabela                      | Situação  |
 *   | frequencia < 0.75   | frequência < 75%, qualquer nota      | Reprovado |
 *   | || nota < 4         | frequência ≥ 75% e nota < 4          | Reprovado |
 *   | else if (nota < 6)  | frequência ≥ 75% e 4 ≤ nota < 6      | Em exame  |
 *   | else                | frequência ≥ 75% e nota ≥ 6          | Aprovado  |
 *
 * 2) Por que não escrever frequencia >= 0.75? O || faz curto-circuito:
 *    o lado direito só é avaliado se a frequência já for ≥ 0,75. Pelo
 *    mesmo motivo, o else if (nota < 6) já sabe que a nota é ≥ 4.
 *
 * 3) A ordem importa: se nota < 6 viesse antes de nota < 4, uma nota 3
 *    cairia em "exame". Os testes vão do caso mais restritivo ao mais
 *    amplo.
 */

// 4) Os limites da tabela ("igual ou superior", "inferior"):
validarAluno(4, 0.75, aprovar, reprovar, emExame); // Em exame: 75% e nota 4 entram em "≥"
validarAluno(6, 0.75, aprovar, reprovar, emExame); // Aprovado: 6 é "maior ou igual a 6"
validarAluno(3.9, 1, aprovar, reprovar, emExame); // Reprovado: 3,9 é inferior a 4
validarAluno(10, 0.74, aprovar, reprovar, emExame); // Reprovado: 74% é inferior a 75%

/**
 * 5) As chamadas antigas, com 4 argumentos, deixam de compilar:
 *
 *   validarAluno(5, 0.8, aprovar, reprovar);
 *   TS2554: Expected 5 arguments, but got 4.
 *
 *    É o comportamento desejado: o compilador aponta todos os lugares
 *    que precisam informar o novo callback.
 *
 * 6) O terceiro callback também pode ser escrito inline:
 */
validarAluno(5, 0.8, aprovar, reprovar, () => console.log("Você está em exame! (inline)"));
