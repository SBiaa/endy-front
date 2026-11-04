"use client";

import { useId, useRef, useState } from "react";
import { montarLinkWhatsApp, telefoneValido } from "./whatsapp";
import styles from "./DemoForm.module.css";

/** Pedido de demonstração: por enquanto abre o WhatsApp com a mensagem pronta. */
export function DemoForm() {
  const [erroTelefone, setErroTelefone] = useState("");
  const telefoneRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const ids = {
    nome: `${id}-nome`,
    creche: `${id}-creche`,
    telefone: `${id}-telefone`,
    erro: `${id}-erro-telefone`,
    nota: `${id}-nota`,
  };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dados = new FormData(event.currentTarget);
    const nome = String(dados.get("nome") ?? "").trim();
    const creche = String(dados.get("creche") ?? "").trim();
    const telefone = String(dados.get("telefone") ?? "").trim();

    if (!telefoneValido(telefone)) {
      setErroTelefone("Informe o WhatsApp com DDD, por exemplo (11) 98765-4321.");
      telefoneRef.current?.focus();
      return;
    }

    setErroTelefone("");
    window.open(montarLinkWhatsApp({ nome, creche, telefone }), "_blank", "noopener,noreferrer");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-describedby={ids.nota}>
      <div className={styles.campo}>
        <label htmlFor={ids.nome}>Seu nome</label>
        <input
          id={ids.nome}
          name="nome"
          type="text"
          autoComplete="name"
          required
          className={styles.input}
        />
      </div>

      <div className={styles.campo}>
        <label htmlFor={ids.creche}>Nome da creche</label>
        <input
          id={ids.creche}
          name="creche"
          type="text"
          autoComplete="organization"
          required
          className={styles.input}
        />
      </div>

      <div className={styles.campo}>
        <label htmlFor={ids.telefone}>WhatsApp</label>
        <input
          ref={telefoneRef}
          id={ids.telefone}
          name="telefone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(11) 98765-4321"
          required
          aria-invalid={erroTelefone ? true : undefined}
          aria-describedby={erroTelefone ? ids.erro : undefined}
          onChange={() => erroTelefone && setErroTelefone("")}
          className={styles.input}
        />
        {erroTelefone && (
          <p id={ids.erro} className={styles.erro} role="alert">
            {erroTelefone}
          </p>
        )}
      </div>

      <button type="submit" className={styles.botao}>
        Quero ver o Endy
      </button>
      <p id={ids.nota} className={styles.nota}>
        O WhatsApp abre numa nova aba com a mensagem pronta para enviar.
      </p>
    </form>
  );
}
