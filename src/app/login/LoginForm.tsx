"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { fetchApi } from "@/lib/api";
import { Button } from "@/components/Button";
import type { Usuario } from "@/types";
import styles from "./login.module.css";

const REDIRECT_POR_PAPEL: Record<Usuario["papel"], string> = {
  ADMIN: "/dashboard",
  PROFESSOR: "/professor",
  RESPONSAVEL: "/responsavel",
};

interface LoginFormProps {
  /** Há um cookie de sessão: confere se ainda vale e leva direto ao painel. */
  verificarSessao: boolean;
}

export function LoginForm({ verificarSessao }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (!verificarSessao) return;

    let ativo = true;
    fetchApi("/usuarios/me")
      .then((usuario: Usuario) => {
        if (ativo) router.replace(REDIRECT_POR_PAPEL[usuario.papel]);
      })
      .catch(() => {
        // Sessão expirada ou inválida: segue no formulário de login.
      });

    return () => {
      ativo = false;
    };
  }, [verificarSessao, router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      await fetchApi("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, senha }),
      });

      const usuario: Usuario = await fetchApi("/usuarios/me");
      router.push(REDIRECT_POR_PAPEL[usuario.papel]);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao fazer login");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <Image
          src="/brand/endy-logo.svg"
          alt="Endy — agenda digital para creches"
          width={444}
          height={244}
          priority
          className={styles.logo}
        />
        <h1 className={styles.title}>Entrar</h1>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        {erro && (
          <p className={styles.error} role="alert">
            {erro}
          </p>
        )}

        <Button className={styles.button} type="submit" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </div>
  );
}
