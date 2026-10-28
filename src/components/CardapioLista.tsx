import { DIA_SEMANA_OPCOES } from "@/lib/cardapio";
import type { ItemCardapio } from "@/types";
import styles from "./CardapioLista.module.css";

interface CardapioListaProps {
  itens: ItemCardapio[];
}

export function CardapioLista({ itens }: CardapioListaProps) {
  return (
    <div className={styles.lista}>
      {DIA_SEMANA_OPCOES.map(({ valor, label }) => {
        const item = itens.find((i) => i.diaSemana === valor);

        return (
          <div key={valor} className={styles.dia}>
            <div className={styles.diaLabel}>{label}</div>

            <div className={styles.refeicoes}>
              <div className={styles.refeicao}>
                <span className={styles.refeicaoLabel}>Café</span>
                <span className={styles.refeicaoValor}>
                  {item?.cafe || "Não definido"}
                </span>
              </div>
              <div className={styles.refeicao}>
                <span className={styles.refeicaoLabel}>Almoço</span>
                <span className={styles.refeicaoValor}>
                  {item?.almoco || "Não definido"}
                </span>
              </div>
              <div className={styles.refeicao}>
                <span className={styles.refeicaoLabel}>Lanche</span>
                <span className={styles.refeicaoValor}>
                  {item?.lanche || "Não definido"}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
