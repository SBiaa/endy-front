/**
 * Número do WhatsApp que recebe os pedidos de demonstração.
 * Só dígitos, com código do país e DDD. Exemplo: "5511987654321".
 * Enquanto estiver vazio, o WhatsApp abre pedindo para escolher o contato.
 */
export const WHATSAPP_NUMERO = "";

export interface PedidoDemonstracao {
  nome: string;
  creche: string;
  telefone: string;
}

export function montarMensagemDemonstracao({ nome, creche, telefone }: PedidoDemonstracao) {
  return [
    "Olá! Quero agendar uma demonstração do Endy.",
    `Nome: ${nome}`,
    `Creche: ${creche}`,
    `WhatsApp: ${telefone}`,
  ].join("\n");
}

export function montarLinkWhatsApp(pedido: PedidoDemonstracao) {
  const texto = encodeURIComponent(montarMensagemDemonstracao(pedido));
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`;
}

/** Aceita telefones com DDD (10 ou 11 dígitos), com ou sem o 55 do país. */
export function telefoneValido(telefone: string) {
  const digitos = telefone.replace(/\D/g, "");
  return digitos.length >= 10 && digitos.length <= 13;
}
