import type { HTMLAttributes } from "react";
import styles from "./Card.module.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "default" | "accent";
}

export function Card({ tone = "default", className = "", ...rest }: CardProps) {
  const toneClass = tone === "accent" ? styles.accent : "";
  return (
    <div className={`${styles.card} ${toneClass} ${className}`} {...rest} />
  );
}
