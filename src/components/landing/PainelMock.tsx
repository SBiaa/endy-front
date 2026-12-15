import type { ReactNode } from "react";
import Image from "next/image";
import { CardFlutuante } from "./CardFlutuante";
import { GraficoPresenca } from "./ilustracoes/GraficoPresenca";
import {
  IconeAlerta,
  IconeAviso,
  IconeCapelo,
  IconeCardapio,
  IconeChamada,
  IconeCoracao,
  IconeEscola,
  IconeFeed,
  IconePainel,
  IconePessoa,
  IconeTurmas,
} from "./ilustracoes/Icones";
import styles from "./PainelMock.module.css";

/* Prévia do painel da direção. Os números são de exemplo e fixos:
   esta página é pública e não chama a API. */

const MENU: { rotulo: string; icone: ReactNode; ativo?: boolean }[] = [
  { rotulo: "Painel", icone: <IconePainel tamanho={18} />, ativo: true },
  { rotulo: "Turmas", icone: <IconeTurmas tamanho={18} /> },
  { rotulo: "Alunos", icone: <IconePessoa tamanho={18} /> },
  { rotulo: "Feed", icone: <IconeFeed tamanho={18} /> },
  { rotulo: "Cardápio", icone: <IconeCardapio tamanho={18} /> },
];

const NUMEROS: { rotulo: string; valor: number; tom: string; icone: ReactNode }[] = [
  { rotulo: "Turmas", valor: 6, tom: styles.tomRoxo, icone: <IconeEscola tamanho={18} /> },
  { rotulo: "Alunos", valor: 112, tom: styles.tomLaranja, icone: <IconePessoa tamanho={18} /> },
  { rotulo: "Professores", valor: 14, tom: styles.tomTurquesa, icone: <IconeCapelo tamanho={18} /> },
  { rotulo: "Responsáveis", valor: 186, tom: styles.tomRoxo, icone: <IconeCoracao tamanho={18} /> },
];

const ALUNOS_POR_TURMA = [
  { turma: "Berçário I", alunos: 14 },
  { turma: "Berçário II", alunos: 18 },
  { turma: "Maternal I", alunos: 22 },
];
const ESCALA_BARRAS = 30; // alunos que enchem a barra inteira

const PRESENCA = { presentes: 101, total: 112 };

export function PainelMock() {
  const porcentagem = Math.round((PRESENCA.presentes / PRESENCA.total) * 100);

  return (
    <div className={styles.palco}>
      <CardFlutuante
        className={styles.cardChamada}
        tom="turquesa"
        icone={<IconeChamada tamanho={22} espessura={2.2} />}
        titulo="Chamada concluída"
        detalhe="Maternal I · 18 de 20 presentes"
      />
      <CardFlutuante
        className={styles.cardAviso}
        tom="laranja"
        icone={<IconeAviso tamanho={22} espessura={2.2} />}
        titulo="Aviso enviado"
        detalhe="Para 24 famílias do Berçário II"
      />

      <figure className={styles.painel} aria-label="Prévia do painel da direção no Endy">
        {/* Menu de mentira: não navega, então fica fora da leitura de tela. */}
        <div className={styles.lateral} aria-hidden="true">
          <Image
            src="/brand/endy-logo-sem-subtitulo.svg"
            alt=""
            width={57}
            height={26}
            className={styles.logo}
          />
          <ul className={styles.menu}>
            {MENU.map((item) => (
              <li
                key={item.rotulo}
                className={`${styles.item} ${item.ativo ? styles.itemAtivo : ""}`}
              >
                {item.icone}
                {item.rotulo}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.principal}>
          <div className={styles.topo}>
            <span className={styles.saudacao}>Bom dia, Direção</span>
            <span className={styles.avatar} aria-hidden="true">
              DM
            </span>
          </div>

          <ul className={styles.numeros}>
            {NUMEROS.map((numero) => (
              <li key={numero.rotulo} className={styles.numero}>
                <span className={`${styles.numeroIcone} ${numero.tom}`}>{numero.icone}</span>
                <span className={styles.numeroTexto}>
                  <span className={styles.numeroRotulo}>{numero.rotulo}</span>
                  <span className={styles.numeroValor}>{numero.valor}</span>
                </span>
              </li>
            ))}
          </ul>

          <p className={styles.alerta}>
            <IconeAlerta tamanho={22} espessura={2.2} />
            <strong className={styles.alertaTitulo}>2 turmas ainda sem registro hoje</strong>
            <span className={styles.alertaDetalhe}>Berçário I · Maternal II</span>
          </p>

          <div className={styles.graficos}>
            <div className={styles.cartao}>
              <p className={styles.cartaoTitulo}>Alunos por turma</p>
              <ul className={styles.barras}>
                {ALUNOS_POR_TURMA.map(({ turma, alunos }) => (
                  <li key={turma} className={styles.barra}>
                    <span className={styles.barraRotulo}>{turma}</span>
                    <span
                      className={styles.barraValor}
                      style={{ width: `${(alunos / ESCALA_BARRAS) * 100}%` }}
                      aria-hidden="true"
                    />
                    <span className={styles.srOnly}>{alunos} alunos</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${styles.cartao} ${styles.presenca}`}>
              <GraficoPresenca porcentagem={porcentagem} />
              <span className={styles.presencaTexto}>
                <strong className={styles.cartaoTitulo}>Presença hoje</strong>
                <span className={styles.presencaDetalhe}>
                  {PRESENCA.presentes} de {PRESENCA.total} alunos
                </span>
              </span>
            </div>
          </div>
        </div>
      </figure>
    </div>
  );
}
