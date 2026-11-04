"use client";

import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import { fetchApi } from "@/lib/api";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { Spinner } from "@/components/Spinner";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { validar } from "@/lib/validacao";
import { cardapioSchema } from "@/schemas/cardapio";
import { DIA_SEMANA_OPCOES, getDiaSemanaLabel } from "@/lib/cardapio";
import type { DiaSemana, ItemCardapio } from "@/types";
import styles from "./cardapio.module.css";

interface FormState {
  cafe: string;
  almoco: string;
  lanche: string;
}

const FORM_INICIAL: FormState = { cafe: "", almoco: "", lanche: "" };

export default function CardapioPage() {
  const [itens, setItens] = useState<ItemCardapio[] | null>(null);
  const [listError, setListError] = useState("");

  const [diaEditando, setDiaEditando] = useState<DiaSemana | null>(null);
  const [form, setForm] = useState<FormState>(FORM_INICIAL);
  const [salvando, setSalvando] = useState(false);
  const [erroForm, setErroForm] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});

  // Só atualiza o estado quando a resposta chega, então pode rodar no efeito.
  function buscarCardapio() {
    fetchApi("/cardapio")
      .then(setItens)
      .catch((err) => {
        setListError(err instanceof Error ? err.message : "Erro ao carregar cardápio");
        setItens([]);
      });
  }

  function recarregar() {
    setListError("");
    buscarCardapio();
  }

  useEffect(() => {
    buscarCardapio();
  }, []);

  function abrirModalEditar(dia: DiaSemana) {
    const item = itens?.find((i) => i.diaSemana === dia);
    setDiaEditando(dia);
    setForm({
      cafe: item?.cafe ?? "",
      almoco: item?.almoco ?? "",
      lanche: item?.lanche ?? "",
    });
    setErroForm("");
    setErros({});
  }

  function fecharModal() {
    setDiaEditando(null);
  }

  function atualizarCampo<K extends keyof FormState>(campo: K, valor: FormState[K]) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErroForm("");

    const resultado = validar(cardapioSchema, form);
    if (resultado.erros) {
      setErros(resultado.erros);
      return;
    }
    setErros({});
    setSalvando(true);

    try {
      await fetchApi(`/cardapio/${diaEditando}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
      fecharModal();
      recarregar();
    } catch (err) {
      setErroForm(err instanceof Error ? err.message : "Erro ao salvar cardápio");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div>
      <PageHeader title="Cardápio da semana" />

      {listError && <div className={styles.listError}>{listError}</div>}

      {itens === null && !listError && <Spinner />}

      {itens !== null && (
        <div className={styles.lista}>
          {DIA_SEMANA_OPCOES.map(({ valor, label }) => {
            const item = itens.find((i) => i.diaSemana === valor);

            return (
              <Card key={valor} className={styles.dia}>
                <div className={styles.diaHeader}>
                  <span className={styles.diaLabel}>{label}</span>
                  <button
                    type="button"
                    className={styles.iconButton}
                    onClick={() => abrirModalEditar(valor)}
                    aria-label={`Editar cardápio de ${label}`}
                  >
                    <Pencil size={16} />
                  </button>
                </div>

                <div className={styles.refeicoes}>
                  <div className={styles.refeicao}>
                    <span className={styles.refeicaoLabel}>Café</span>
                    <span className={styles.refeicaoValor}>{item?.cafe || "Não definido"}</span>
                  </div>
                  <div className={styles.refeicao}>
                    <span className={styles.refeicaoLabel}>Almoço</span>
                    <span className={styles.refeicaoValor}>{item?.almoco || "Não definido"}</span>
                  </div>
                  <div className={styles.refeicao}>
                    <span className={styles.refeicaoLabel}>Lanche</span>
                    <span className={styles.refeicaoValor}>{item?.lanche || "Não definido"}</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {diaEditando && (
        <Modal
          title={`Editar cardápio — ${getDiaSemanaLabel(diaEditando)}`}
          onClose={fecharModal}
        >
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="cafe">Café</label>
              <input
                id="cafe"
                value={form.cafe}
                onChange={(e) => atualizarCampo("cafe", e.target.value)}
                autoFocus
              />
              {erros.cafe && <div className={styles.formError}>{erros.cafe}</div>}
            </div>

            <div className={styles.field}>
              <label htmlFor="almoco">Almoço</label>
              <input
                id="almoco"
                value={form.almoco}
                onChange={(e) => atualizarCampo("almoco", e.target.value)}
              />
              {erros.almoco && <div className={styles.formError}>{erros.almoco}</div>}
            </div>

            <div className={styles.field}>
              <label htmlFor="lanche">Lanche</label>
              <input
                id="lanche"
                value={form.lanche}
                onChange={(e) => atualizarCampo("lanche", e.target.value)}
              />
              {erros.lanche && <div className={styles.formError}>{erros.lanche}</div>}
            </div>

            {erroForm && <div className={styles.formError}>{erroForm}</div>}

            <div className={styles.modalActions}>
              <Button type="button" variant="secondary" onClick={fecharModal}>
                Cancelar
              </Button>
              <Button type="submit" disabled={salvando}>
                {salvando ? "Salvando..." : "Salvar"}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
