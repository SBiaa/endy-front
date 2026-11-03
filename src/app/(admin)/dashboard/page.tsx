"use client";

import { useEffect, useState } from "react";
import {
  GraduationCap,
  Users,
  UserCog,
  UsersRound,
  AlertTriangle,
  Cake,
  MessageSquare,
  UserX,
  BarChart3,
} from "lucide-react";
import { fetchApi } from "@/lib/api";
import { CardGridSkeleton } from "@/components/CardGridSkeleton";
import { Card } from "@/components/Card";
import { StatCard } from "@/components/StatCard";
import { PageHeader } from "@/components/PageHeader";
import type { DashboardAdmin } from "@/types";
import styles from "./dashboard.module.css";

export default function DashboardPage() {
  const [dados, setDados] = useState<DashboardAdmin | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetchApi("/dashboard/admin")
      .then(setDados)
      .catch((err) => {
        setErro(err instanceof Error ? err.message : "Erro ao carregar dashboard");
      });
  }, []);

  const maiorTurma = dados
    ? Math.max(1, ...dados.alunosPorTurma.map((turma) => turma.totalAlunos))
    : 1;

  return (
    <div>
      <PageHeader title="Dashboard" />

      {erro && <div className={styles.listError}>{erro}</div>}

      {!dados && !erro && <CardGridSkeleton count={4} />}

      {dados && (
        <>
          <div className={styles.statsGrid}>
            <StatCard icon={GraduationCap} value={dados.contagens.turmas} label="Turmas" />
            <StatCard icon={Users} value={dados.contagens.alunos} label="Alunos" />
            <StatCard icon={UserCog} value={dados.contagens.professores} label="Professores" />
            <StatCard
              icon={UsersRound}
              value={dados.contagens.responsaveis}
              label="Responsáveis"
            />
          </div>

          <Card
            tone={dados.turmasSemRegistroHoje.length > 0 ? "accent" : "default"}
            className={`${styles.section} ${styles.alerta}`}
          >
            <div className={styles.sectionTitle}>
              <AlertTriangle size={18} />
              Turmas sem registro hoje
            </div>

            {dados.turmasSemRegistroHoje.length === 0 ? (
              <p className={styles.emptyHint}>Todas as turmas já têm registro hoje.</p>
            ) : (
              <div className={styles.list}>
                {dados.turmasSemRegistroHoje.map((turma) => (
                  <div key={turma.id} className={styles.listItem}>
                    <span className={styles.listItemName}>{turma.nome}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <div className={styles.sections}>
            <Card className={styles.section}>
              <div className={styles.sectionTitle}>
                <Cake size={18} />
                Aniversariantes do mês
              </div>

              {dados.aniversariantesDoMes.length === 0 ? (
                <p className={styles.emptyHint}>Nenhum aniversariante esse mês.</p>
              ) : (
                <div className={styles.list}>
                  {dados.aniversariantesDoMes.map((aluno) => (
                    <div key={aluno.id} className={styles.listItem}>
                      <span className={styles.listItemName}>{aluno.nome}</span>
                      <span className={styles.listItemMeta}>
                        dia {new Date(aluno.dataNascimento).getUTCDate()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className={styles.section}>
              <div className={styles.sectionTitle}>
                <UserX size={18} />
                Professores inativos (7+ dias sem publicar)
              </div>

              {dados.professoresInativos.length === 0 ? (
                <p className={styles.emptyHint}>Nenhum professor inativo.</p>
              ) : (
                <div className={styles.list}>
                  {dados.professoresInativos.map((professor) => (
                    <div key={professor.id} className={styles.listItem}>
                      <span className={styles.listItemName}>{professor.nome}</span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <Card className={`${styles.section} ${styles.bloco}`}>
            <div className={styles.sectionTitle}>
              <BarChart3 size={18} />
              Alunos por turma
            </div>

            {dados.alunosPorTurma.length === 0 ? (
              <p className={styles.emptyHint}>Nenhuma turma cadastrada.</p>
            ) : (
              <ul className={styles.bars}>
                {dados.alunosPorTurma.map((turma) => (
                  <li key={turma.turmaId} className={styles.barRow}>
                    <span className={styles.barLabel}>{turma.nomeTurma}</span>
                    <span className={styles.barTrack} aria-hidden="true">
                      <span
                        className={styles.barFill}
                        style={{ width: `${(turma.totalAlunos / maiorTurma) * 100}%` }}
                      />
                    </span>
                    <span className={styles.barValue}>
                      {turma.totalAlunos} {turma.totalAlunos === 1 ? "aluno" : "alunos"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className={`${styles.section} ${styles.bloco}`}>
            <div className={styles.sectionTitle}>
              <MessageSquare size={18} />
              Últimas publicações
            </div>

            {dados.ultimasPublicacoes.length === 0 ? (
              <p className={styles.emptyHint}>Nenhuma publicação ainda.</p>
            ) : (
              <div className={styles.list}>
                {dados.ultimasPublicacoes.map((publicacao) => (
                  <div key={publicacao.id} className={styles.listItem}>
                    <span className={styles.listItemContent}>
                      <strong>{publicacao.autor?.nome ?? "—"}:</strong> {publicacao.conteudo}
                    </span>
                    <span className={styles.listItemMeta}>
                      {new Date(publicacao.createdAt).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
