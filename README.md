# Atividade 4 — Funções como parâmetro e callbacks em TypeScript

Cinco exercícios sobre funções como valor em TypeScript: a diferença entre referenciar e chamar uma função, tipos de função, funções recebidas como parâmetro e callbacks escritos como função nomeada ou como arrow function inline. Cada arquivo traz o código do enunciado, a resposta e chamadas executáveis, com a explicação em comentário.

## O que foi praticado

- Referência × chamada: `somar` é a própria função, `somar(2, 3)` é o resultado dela.
- Tipos de função, como `type Operacao = (a: number, b: number) => number`, no lugar do tipo genérico `Function`, que não confere os argumentos.
- Funções de ordem superior: `operar` percorre um array acumulando e delega a cada callback o que fazer em cada passo.
- Callbacks nomeados, passados sem parênteses, e callbacks inline, com tipagem contextual nos parâmetros.
- Regra de negócio separada da ação: `validarAluno` decide a situação e os callbacks decidem o que fazer com ela.
- Pipeline de operações sobre um valor com um array de funções, mostrando que a ordem altera o resultado.
- Compilação em modo estrito (`noUncheckedIndexedAccess`), com os ajustes que o código do enunciado precisa para compilar sob essa regra.

## Exercícios

| # | Tema | Executar |
| --- | --- | --- |
| 1 | Tipo de uma referência a função e do resultado de uma chamada | `npm run um` |
| 2 | Somatório, produto e maior valor de um array com a mesma função `operar` | `npm run dois` |
| 3 | Notificações de pedido por SMS, e-mail e callback inline | `npm run tres` |
| 4 | Situação do aluno com um terceiro callback para "em exame" | `npm run quatro` |
| 5 | Valor final de uma compra com desconto, frete, imposto e cupom | `npm run cinco` |

## Resultados

| Exercício | Saída |
| --- | --- |
| 2 | `Somatório: 19`, `Produto: 320`, `Maior valor: 8` para `[4, 8, 5, 2]` |
| 4 | Nota 5 com 80% de frequência passa de "reprovado" para "em exame"; nota 3 com 80% continua reprovado |
| 5 (c) | Desconto → frete → imposto sobre R$ 200,00: `R$ 210.00` |
| 5 (d) | Frete → desconto → imposto: `R$ 207.90`, porque o desconto passa a incidir também sobre o frete |
| 5 (e) | Item (c) com um cupom de R$ 15,00 inline no fim do array: `R$ 195.00` |

## O código do enunciado e o modo estrito

Com `noUncheckedIndexedAccess`, `valores[0]` tem tipo `number | undefined` e a função `operar` do enunciado não compila. A versão do exercício 2 mantém a lógica e trata o array vazio com uma exceção. No exercício 5, `calcularValorFinal` usa `for...of`, que entrega cada callback já como `Operacao`, sem precisar de `!`.

## Como executar

Requisitos: Node.js 18 ou superior e npm.

```bash
npm install
npm run um
```

Cada script compila o projeto e executa o arquivo correspondente a partir de `dist/`. Troque `um` pelo número do exercício por extenso (`um`, `dois`, `tres`, `quatro`, `cinco`). Para apenas verificar a tipagem, use `npm run build`.

## Estrutura

```
.
├── src/
│   ├── um.ts       referência × chamada
│   ├── dois.ts     função como parâmetro
│   ├── tres.ts     notificações por callback
│   ├── quatro.ts   situação do aluno
│   └── cinco.ts    operações sobre o valor de uma compra
├── package.json
├── tsconfig.json
└── README.md
```

## Contexto

Atividade 4 da disciplina Técnicas de Programação I (ILP-036), do 2º semestre do curso de Desenvolvimento de Software Multiplataforma da Fatec Jacareí.
