"use client";

import { useEffect, useState } from "react";
import { fetchApi } from "@/lib/api";
import { EmptyState } from "@/components/EmptyState";
import { Spinner } from "@/components/Spinner";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { StatusChip } from "@/components/StatusChip";
import { SeletorFilhos } from "@/components/SeletorFilhos";
import { hojeISO, formatarDataLabel } from "@/lib/registroDiario";
import type { Aluno, Presenca } from "@/types";
import styles from "./presenca.module.css";

export default function PresencaPage() {
  const [alunos, setAlunos] = useState<Aluno[] | null>(null);
  const [alunoSelecionadoId, setAlunoSelecionadoId] = useState("");
  const [presencas, setPresencas] = useState<Presenca[] | null>(null);
  const [listError, setListError] = useState("");

  useEffect(() => {
    fetchApi("/alunos")
      .then((data: Aluno[]) => {
        setAlunos(data);
        if (data[0]) setAlunoSelecionadoId(data[0].id);
      })
      .catch((err) => {
        setListError(err instanceof Error ? err.message : "Erro ao carregar filhos");
        setAlunos([]);
      });
  }, []);

  useEffect(() => {
    if (!alunoSelecionadoId) return;

    fetchApi(`/presencas?alunoId=${alunoSelecionadoId}`)
      .then((data: Presenca[]) => {
        const ordenadas = [...data].sort(
          (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()
        );
        setPresencas(ordenadas);
      })
      .catch((err) => {
        setListError(err instanceof Error ? err.message : "Erro ao carregar presenças");
        setPresencas([]);
      });
  }, [alunoSelecionadoId]);

  const presencaHoje = presencas?.find((p) => p.data.slice(0, 10) === hojeISO());
  const presencasAnteriores = presencas?.filter((p) => p !== presencaHoje) ?? [];

  return (
    <div>
      <PageHeader title="Presença" />

      {alunos && alunos.length > 1 && (
        <SeletorFilhos
          alunos={alunos}
          valor={alunoSelecionadoId}
          onChange={setAlunoSelecionadoId}
        />
      )}

      {listError && <div className={styles.listError}>{listError}</div>}

      {presencas === null && !listError && <Spinner />}

      {presencas !== null && presencas.length === 0 && !listError && (
        <EmptyState message="Ainda não há registros de presença. Assim que a escola fizer a chamada, eles aparecem aqui." />
      )}

      {presencaHoje && (
        <div className={styles.destaqueWrap}>
          <PresencaLinha presenca={presencaHoje} destaque />
        </div>
      )}

      {presencasAnteriores.length > 0 && (
        <div className={styles.lista}>
          {presencasAnteriores.map((presenca) => (
            <PresencaLinha key={presenca.id} presenca={presenca} />
          ))}
        </div>
      )}
    </div>
  );
}

function PresencaLinha({
  presenca,
  destaque,
}: {
  presenca: Presenca;
  destaque?: boolean;
}) {
  return (
    <Card className={`${styles.linha} ${destaque ? styles.destaque : ""}`}>
      <div className={styles.linhaTopo}>
        <span className={styles.data}>{formatarDataLabel(presenca.data.slice(0, 10))}</span>
        <div className={styles.linhaStatus}>
          {destaque && <span className={styles.badgeHoje}>Hoje</span>}
          <StatusChip status={presenca.status} />
        </div>
      </div>
      {presenca.motivo && <div className={styles.motivo}>{presenca.motivo}</div>}
    </Card>
  );
}
