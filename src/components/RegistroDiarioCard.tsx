import {
  Smile,
  Moon,
  Coffee,
  Utensils,
  Apple,
  Baby,
  Palette,
  NotebookText,
  Backpack,
  type LucideIcon,
} from "lucide-react";
import {
  getHumorInfo,
  getSonoInfo,
  getRefeicaoInfo,
  formatarDataLabel,
} from "@/lib/registroDiario";
import { Card } from "./Card";
import type { QuantidadeRefeicao, RegistroDiario } from "@/types";
import styles from "./RegistroDiarioCard.module.css";

interface RegistroDiarioCardProps {
  registro: RegistroDiario;
  destaque?: boolean;
}

const NIVEL_REFEICAO: Record<QuantidadeRefeicao, number | null> = {
  TUDO: 100,
  METADE: 50,
  POUCO: 25,
  RECUSOU: 0,
  NAO_SE_APLICA: null,
};

function SecaoTitulo({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <div className={styles.secaoTitulo}>
      <span className={styles.secaoIcone} aria-hidden="true">
        <Icon size={16} />
      </span>
      {children}
    </div>
  );
}

export function RegistroDiarioCard({ registro, destaque }: RegistroDiarioCardProps) {
  const humor = getHumorInfo(registro.humor);
  const sono = getSonoInfo(registro.sono);

  const refeicoes: { label: string; icon: LucideIcon; valor: QuantidadeRefeicao }[] = [
    { label: "Café", icon: Coffee, valor: registro.cafe },
    { label: "Almoço", icon: Utensils, valor: registro.almoco },
    { label: "Lanche", icon: Apple, valor: registro.lanche },
  ];

  return (
    <div className={styles.dia}>
      <div className={styles.header}>
        <span className={styles.data}>
          {formatarDataLabel(registro.data.slice(0, 10))}
        </span>
        {destaque && <span className={styles.badgeHoje}>Hoje</span>}
      </div>

      <div className={styles.duplo}>
        {humor && (
          <Card className={styles.bloco}>
            <SecaoTitulo icon={Smile}>Humor</SecaoTitulo>
            <div className={styles.destaqueItem}>
              <span className={styles.emoji}>{humor.emoji}</span>
              <span className={styles.destaqueLabel}>{humor.label}</span>
            </div>
          </Card>
        )}
        {sono && (
          <Card className={styles.bloco}>
            <SecaoTitulo icon={Moon}>Sono</SecaoTitulo>
            <div className={styles.destaqueItem}>
              <span className={styles.emoji}>{sono.emoji}</span>
              <span className={styles.destaqueLabel}>{sono.label}</span>
            </div>
          </Card>
        )}
      </div>

      <Card className={styles.bloco}>
        <SecaoTitulo icon={Utensils}>Refeições</SecaoTitulo>
        <div className={styles.refeicoes}>
          {refeicoes.map(({ label, icon: Icon, valor }) => {
            const nivel = NIVEL_REFEICAO[valor];
            return (
              <div key={label} className={styles.refeicaoLinha}>
                <span className={styles.refeicaoNome}>
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </span>
                {nivel !== null && (
                  <span className={styles.nivelTrilho} aria-hidden="true">
                    <span className={styles.nivelPreenchido} style={{ width: `${nivel}%` }} />
                  </span>
                )}
                <span className={styles.refeicaoValor}>
                  {getRefeicaoInfo(valor)?.label ?? valor}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {(registro.trocasFralda != null || registro.evacuou != null) && (
        <Card className={styles.bloco}>
          <SecaoTitulo icon={Baby}>Cuidados</SecaoTitulo>
          <div className={styles.extras}>
            {registro.trocasFralda != null && (
              <span>
                {registro.trocasFralda}{" "}
                {registro.trocasFralda === 1 ? "troca de fralda" : "trocas de fralda"}
              </span>
            )}
            {registro.evacuou != null && (
              <span>Evacuou: {registro.evacuou ? "Sim" : "Não"}</span>
            )}
          </div>
        </Card>
      )}

      {registro.atividades && (
        <Card className={styles.bloco}>
          <SecaoTitulo icon={Palette}>Atividades</SecaoTitulo>
          <p className={styles.textoValor}>{registro.atividades}</p>
        </Card>
      )}

      {registro.observacoes && (
        <Card className={styles.bloco}>
          <SecaoTitulo icon={NotebookText}>Observações</SecaoTitulo>
          <p className={styles.textoValor}>{registro.observacoes}</p>
        </Card>
      )}

      {registro.materiaisNecessarios && (
        <Card tone="accent" className={styles.bloco}>
          <SecaoTitulo icon={Backpack}>O que levar amanhã</SecaoTitulo>
          <p className={styles.textoValor}>{registro.materiaisNecessarios}</p>
        </Card>
      )}

      {registro.professor && (
        <div className={styles.autor}>Registrado por {registro.professor.nome}</div>
      )}
    </div>
  );
}
