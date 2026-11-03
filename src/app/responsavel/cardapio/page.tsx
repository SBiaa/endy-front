"use client";

import { useEffect, useState } from "react";
import { fetchApi } from "@/lib/api";
import { Spinner } from "@/components/Spinner";
import { CardapioLista } from "@/components/CardapioLista";
import { PageHeader } from "@/components/PageHeader";
import type { ItemCardapio } from "@/types";
import styles from "./cardapio.module.css";

export default function CardapioPage() {
  const [itens, setItens] = useState<ItemCardapio[] | null>(null);
  const [listError, setListError] = useState("");

  useEffect(() => {
    fetchApi("/cardapio")
      .then(setItens)
      .catch((err) => {
        setListError(err instanceof Error ? err.message : "Erro ao carregar cardápio");
        setItens([]);
      });
  }, []);

  return (
    <div>
      <PageHeader title="Cardápio da semana" />

      {listError && <div className={styles.listError}>{listError}</div>}

      {itens === null && !listError && <Spinner />}

      {itens !== null && <CardapioLista itens={itens} />}
    </div>
  );
}
