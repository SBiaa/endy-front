"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconeFechar, IconeMenu } from "./ilustracoes/Icones";
import styles from "./LandingHeader.module.css";

const ANCORAS = [
  { href: "#perfis", rotulo: "Para cada perfil" },
  { href: "#implantacao", rotulo: "Implantação" },
];

export function LandingHeader() {
  const [aberto, setAberto] = useState(false);
  const menuId = useId();
  const botaoRef = useRef<HTMLButtonElement>(null);

  // Esc fecha o menu do celular e devolve o foco ao botão.
  useEffect(() => {
    if (!aberto) return;

    function aoTeclar(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    }

    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <header className={styles.header}>
      <div className={styles.barra}>
        <Link href="/" className={styles.marca}>
          <Image
            src="/brand/endy-logo-negativo.svg"
            alt="Endy, página inicial"
            width={87}
            height={48}
            priority
          />
        </Link>

        <button
          ref={botaoRef}
          type="button"
          className={styles.botaoMenu}
          aria-expanded={aberto}
          aria-controls={menuId}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((valor) => !valor)}
        >
          {aberto ? <IconeFechar /> : <IconeMenu />}
        </button>

        <nav
          id={menuId}
          aria-label="Principal"
          className={`${styles.nav} ${aberto ? styles.navAberta : ""}`}
        >
          <ul className={styles.lista}>
            {ANCORAS.map((ancora) => (
              <li key={ancora.href}>
                <a href={ancora.href} className={styles.link} onClick={fechar}>
                  {ancora.rotulo}
                </a>
              </li>
            ))}
            <li>
              <Link href="/login" className={styles.link}>
                Entrar
              </Link>
            </li>
            <li>
              <a href="#contato" className={styles.cta} onClick={fechar}>
                Agendar demonstração
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
