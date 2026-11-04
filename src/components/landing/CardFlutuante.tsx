import type { ReactNode } from "react";
import styles from "./CardFlutuante.module.css";

interface CardFlutuanteProps {
  icone: ReactNode;
  tom: "turquesa" | "laranja";
  titulo: string;
  detalhe: string;
  /** Posição e inclinação vêm de quem usa o card. */
  className?: string;
}

/** Notificação que "flutua" sobre o mock do painel no hero. */
export function CardFlutuante({ icone, tom, titulo, detalhe, className = "" }: CardFlutuanteProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <span className={`${styles.icone} ${styles[tom]}`}>{icone}</span>
      <span className={styles.texto}>
        <strong className={styles.titulo}>{titulo}</strong>
        <span className={styles.detalhe}>{detalhe}</span>
      </span>
    </div>
  );
}
