import type { ReactNode } from "react";
import { LinhaTracejada } from "./ilustracoes/Formas";
import {
  IconeConversa,
  IconeDocumento,
  IconeEnvelope,
  IconeVideo,
} from "./ilustracoes/Icones";
import styles from "./Implantacao.module.css";

const ETAPAS: { titulo: string; texto: string; icone: ReactNode; destaque?: boolean }[] = [
  {
    titulo: "Conversa",
    texto: "Entendemos a rotina da sua creche.",
    icone: <IconeConversa tamanho={38} />,
  },
  {
    titulo: "Cadastro",
    texto: "Turmas, alunos e famílias, feito por nós.",
    icone: <IconeDocumento tamanho={38} />,
  },
  {
    titulo: "Treinamento",
    texto: "Uma conversa rápida com a equipe.",
    icone: <IconeVideo tamanho={38} />,
  },
  {
    titulo: "Convite às famílias",
    texto: "Cada responsável recebe seu acesso.",
    icone: <IconeEnvelope tamanho={38} />,
    destaque: true,
  },
];

export function Implantacao() {
  return (
    <section id="implantacao" className={styles.secao} aria-labelledby="implantacao-titulo">
      <div className={styles.conteudo}>
        <h2 id="implantacao-titulo" className={styles.titulo}>
          Implantação sem dor de cabeça
        </h2>
        <div className={styles.trilha}>
          <LinhaTracejada className={styles.linha} />
          {/* A lista ordenada já anuncia a ordem; o número no selo é visual. */}
          <ol className={styles.etapas}>
            {ETAPAS.map((etapa, indice) => (
              <li key={etapa.titulo} className={styles.etapa}>
                <span className={`${styles.selo} ${etapa.destaque ? styles.seloDestaque : ""}`}>
                  {etapa.icone}
                  <span className={styles.numero} aria-hidden="true">
                    {indice + 1}
                  </span>
                </span>
                <div className={styles.textos}>
                  <h3 className={styles.etapaTitulo}>{etapa.titulo}</h3>
                  <p className={styles.etapaTexto}>{etapa.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
