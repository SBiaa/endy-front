import type { ReactNode } from "react";
import { ManchaPerfis } from "./ilustracoes/Formas";
import {
  IlustracaoDirecao,
  IlustracaoFamilias,
  IlustracaoProfessores,
} from "./ilustracoes/IlustracoesPerfis";
import styles from "./Perfis.module.css";

const PERFIS: { titulo: string; texto: string; fundo: string; ilustracao: ReactNode }[] = [
  {
    titulo: "Direção",
    texto:
      "Painel geral, cadastro de turmas, alunos e usuários, reset de senha, avisos para a escola e cardápio.",
    fundo: styles.fundoRoxo,
    ilustracao: <IlustracaoDirecao />,
  },
  {
    titulo: "Professores",
    texto:
      "Suas turmas, chamada diária, diário de cada aluno, avisos para a turma e perfil com alergias.",
    fundo: styles.fundoCreme,
    ilustracao: <IlustracaoProfessores />,
  },
  {
    titulo: "Famílias",
    texto: "Feed de avisos, diário do dia, histórico de presença e cardápio, filtrando por filho.",
    fundo: styles.fundoTurquesa,
    ilustracao: <IlustracaoFamilias />,
  },
];

export function Perfis() {
  return (
    <section id="perfis" className={styles.secao} aria-labelledby="perfis-titulo">
      <ManchaPerfis className={styles.mancha} />
      <div className={styles.conteudo}>
        <h2 id="perfis-titulo" className={styles.titulo}>
          Cada pessoa da creche vê o que precisa.
        </h2>
        <ul className={styles.grade}>
          {PERFIS.map((perfil) => (
            <li key={perfil.titulo} className={`${styles.card} ${perfil.fundo}`}>
              {perfil.ilustracao}
              <h3 className={styles.cardTitulo}>{perfil.titulo}</h3>
              <p className={styles.cardTexto}>{perfil.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
