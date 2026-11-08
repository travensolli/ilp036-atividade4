/**
 * Exercício 3 - Notificações por callback
 *
 * prepararPedido conhece as ETAPAS do pedido (recebido → processado →
 * enviado). O CANAL de notificação (SMS, e-mail, ligação) chega pelo
 * parâmetro notificar, como callback.
 */

// ─── Código do enunciado ─────────────────────────────────────────────
type Notificacao = (mensagem: string) => void;

function prepararPedido(nome: string, notificar: Notificacao): void {
  notificar(`${nome} pedido recebido.`);
  notificar(`${nome} pedido processado.`);
  notificar(`${nome} pedido enviado.`);
}

function celular(mensagem: string): void {
  console.log(`SMS: ${mensagem}`);
}

function mail(mensagem: string): void {
  console.log(`E-mail: ${mensagem}`);
}

// ─── Respostas (lacunas) ─────────────────────────────────────────────

// a) callback nomeado, passado sem parênteses
prepararPedido("Ana Maria", celular);

// b) callback nomeado, passado sem parênteses
prepararPedido("Pedro Silva", mail);

// c) callback inline: a arrow function é criada dentro da própria
//    chamada; mensagem é deduzida como string pelo tipo Notificacao
prepararPedido("Carla Souza", (mensagem) => console.log(`Chamada: ${mensagem}`));

/**
 * Saída (idêntica ao resultado esperado do enunciado):
 *      SMS: Ana Maria pedido recebido.
 *      SMS: Ana Maria pedido processado.
 *      SMS: Ana Maria pedido enviado.
 *      E-mail: Pedro Silva pedido recebido.
 *      E-mail: Pedro Silva pedido processado.
 *      E-mail: Pedro Silva pedido enviado.
 *      Chamada: Carla Souza pedido recebido.
 *      Chamada: Carla Souza pedido processado.
 *      Chamada: Carla Souza pedido enviado.
 */

/**
 * Por que celular e mail são aceitos? Porque recebem uma string e
 * retornam void, exatamente a assinatura (mensagem: string) => void.
 *
 * Erro comum: escrever celular("...") CHAMA a função na hora e passa o
 * retorno dela (undefined, do tipo void) no lugar da função:
 *
 *   prepararPedido("Ana Maria", celular("oi"));
 *   TS2345: Argument of type 'void' is not assignable to parameter of
 *           type 'Notificacao'.
 *
 * Ganho de design: um canal novo é só outra função com a mesma
 * assinatura. prepararPedido não muda e não precisa de nenhum if.
 */
function whatsapp(mensagem: string): void {
  console.log(`WhatsApp: ${mensagem}`);
}

prepararPedido("Davi Lima", whatsapp);
