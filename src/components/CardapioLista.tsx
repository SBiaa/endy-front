import { Coffee, Utensils, Apple, type LucideIcon } from "lucide-react";
import { DIA_SEMANA_OPCOES } from "@/lib/cardapio";
import { Card } from "./Card";
import type { ItemCardapio } from "@/types";
import styles from "./CardapioLista.module.css";

interface CardapioListaProps {
  itens: ItemCardapio[];
}

const REFEICOES: {
  campo: "cafe" | "almoco" | "lanche";
  label: string;
  icon: LucideIcon;
}[] = [
  { campo: "cafe", label: "Café", icon: Coffee },
  { campo: "almoco", label: "Almoço", icon: Utensils },
  { campo: "lanche", label: "Lanche", icon: Apple },
];

export function CardapioLista({ itens }: CardapioListaProps) {
  return (
    <div className={styles.lista}>
      {DIA_SEMANA_OPCOES.map(({ valor, label }) => {
        const item = itens.find((i) => i.diaSemana === valor);

        return (
          <Card key={valor} className={styles.dia}>
            <div className={styles.diaLabel}>{label}</div>

            <div className={styles.refeicoes}>
              {REFEICOES.map(({ campo, label: refeicao, icon: Icon }) => (
                <div key={campo} className={styles.refeicao}>
                  <span className={styles.refeicaoIcone} aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span className={styles.refeicaoLabel}>{refeicao}</span>
                  <span className={styles.refeicaoValor}>
                    {item?.[campo] || "Não definido"}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
