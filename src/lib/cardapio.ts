import type { DiaSemana } from "@/types";

export const DIA_SEMANA_OPCOES: { valor: DiaSemana; label: string }[] = [
  { valor: "SEGUNDA", label: "Segunda-feira" },
  { valor: "TERCA", label: "Terça-feira" },
  { valor: "QUARTA", label: "Quarta-feira" },
  { valor: "QUINTA", label: "Quinta-feira" },
  { valor: "SEXTA", label: "Sexta-feira" },
];

export function getDiaSemanaLabel(valor: DiaSemana): string {
  return DIA_SEMANA_OPCOES.find((opcao) => opcao.valor === valor)?.label ?? valor;
}
