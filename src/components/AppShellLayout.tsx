"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { UserRound, LogOut, type LucideIcon } from "lucide-react";
import { fetchApi } from "@/lib/api";
import { Avatar } from "./Avatar";
import type { Usuario } from "@/types";
import styles from "./AppShellLayout.module.css";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface AppShellLayoutProps {
  navItems: NavItem[];
  children: React.ReactNode;
}

export function AppShellLayout({ navItems, children }: AppShellLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [menuAberto, setMenuAberto] = useState(false);

  function isActive(href: string): boolean {
    if (pathname === href) return true;
    if (!pathname.startsWith(`${href}/`)) return false;

    const maisEspecifico = navItems.some(
      (item) =>
        item.href !== href &&
        item.href.startsWith(href) &&
        pathname.startsWith(item.href)
    );
    return !maisEspecifico;
  }

  useEffect(() => {
    fetchApi("/usuarios/me")
      .then(setUsuario)
      .catch(() => {});
  }, []);

  async function handleLogout() {
    try {
      await fetchApi("/auth/logout", { method: "POST" });
    } finally {
      router.push("/login");
    }
  }

  return (
    <div>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <Image
            src="/brand/endy-logo.svg"
            alt="Endy — agenda digital para creches"
            width={444}
            height={244}
            priority
            className={styles.brandLogo}
          />
        </div>

        <nav className={styles.nav}>
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`${styles.navLink} ${
                isActive(href) ? styles.navLinkActive : ""
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className={styles.footer}>
          {usuario && (
            <div className={styles.user}>
              <Avatar nome={usuario.nome} size="sm" />
              <span className={styles.userName}>{usuario.nome}</span>
            </div>
          )}
          <button
            type="button"
            className={styles.logoutButton}
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>

      <header className={styles.topBar}>
        <Image
          src="/brand/endy-simbolo.svg"
          alt="Endy"
          width={122}
          height={140}
          priority
          className={styles.topBarLogo}
        />
      </header>

      <nav className={styles.bottomNav} data-compact={navItems.length > 4}>
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`${styles.bottomNavLink} ${
              isActive(href) ? styles.bottomNavLinkActive : ""
            }`}
          >
            <Icon size={20} />
            {label}
          </Link>
        ))}
        <button
          type="button"
          className={styles.bottomNavLink}
          onClick={() => setMenuAberto((v) => !v)}
        >
          <UserRound size={20} />
          Perfil
        </button>
      </nav>

      {menuAberto && (
        <div className={styles.profileMenu}>
          {usuario && (
            <div className={styles.profileMenuName}>{usuario.nome}</div>
          )}
          <button
            type="button"
            className={styles.logoutButton}
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      )}

      <main className={styles.content}>
        <div className={styles.contentInner}>{children}</div>
      </main>
    </div>
  );
}
