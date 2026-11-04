import type { ReactNode } from "react";
import {
  IlustracaoConfianca,
  IlustracaoControle,
  IlustracaoRegistro,
} from "./ilustracoes/IlustracoesPilares";
import styles from "./Pilares.module.css";

const PILARES: { titulo: string; texto: string; ilustracao: ReactNode }[] = [
  {
    titulo: "Controle",
    texto: "Veja na hora quais turmas registraram o dia, quem faltou e quem está de aniversário.",
    ilustracao: <IlustracaoControle />,
  },
  {
    titulo: "Registro",
    texto: "Presença, diário, alergias e observações ficam documentados, aluno por aluno.",
    ilustracao: <IlustracaoRegistro />,
  },
  {
    titulo: "Confiança",
    texto: "As famílias recebem o dia do filho e os avisos oficiais, sem depender do WhatsApp.",
    ilustracao: <IlustracaoConfianca />,
  },
];

export function Pilares() {
  return (
    <section className={styles.secao} aria-labelledby="pilares-titulo">
      <h2 id="pilares-titulo" className={styles.srOnly}>
        O que o Endy traz para a creche
      </h2>
      <ul className={styles.grade}>
        {PILARES.map((pilar) => (
          <li key={pilar.titulo} className={styles.pilar}>
            {pilar.ilustracao}
            <h3 className={styles.titulo}>{pilar.titulo}</h3>
            <p className={styles.texto}>{pilar.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
