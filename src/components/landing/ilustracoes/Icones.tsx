import type { ReactNode } from "react";

/* Ícones de traço da landing. Herdam a cor do texto (currentColor) e são
   sempre decorativos: o texto ao lado diz o que significam. */

interface IconeProps {
  tamanho?: number;
  espessura?: number;
  className?: string;
}

function Icone({
  tamanho = 24,
  espessura = 2,
  className,
  children,
}: IconeProps & { children: ReactNode }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={espessura}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

export const IconeGrafico = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </Icone>
);

export const IconeChamada = (p: IconeProps) => (
  <Icone {...p}>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M8 12l3 3 5-6" />
  </Icone>
);

export const IconeAviso = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M4 5h16v11H9l-5 4z" />
    <path d="M8 9h8M8 12h5" />
  </Icone>
);

export const IconePainel = (p: IconeProps) => (
  <Icone {...p}>
    <rect x="3" y="3" width="7" height="9" rx="2" />
    <rect x="14" y="3" width="7" height="5" rx="2" />
    <rect x="14" y="12" width="7" height="9" rx="2" />
    <rect x="3" y="16" width="7" height="5" rx="2" />
  </Icone>
);

export const IconeTurmas = (p: IconeProps) => (
  <Icone {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 5 2 5 5" />
  </Icone>
);

export const IconePessoa = (p: IconeProps) => (
  <Icone {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
  </Icone>
);

export const IconeFeed = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M4 5h16v11H9l-5 4z" />
  </Icone>
);

export const IconeCardapio = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M5 3v18M5 8h6M19 3c-2 0-3 3-3 6s1 4 3 4v8" />
  </Icone>
);

export const IconeEscola = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M3 10l9-6 9 6v10H3z" />
  </Icone>
);

export const IconeCapelo = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M4 6l8-3 8 3-8 3z" />
    <path d="M8 8v5c0 1.5 2 3 4 3s4-1.5 4-3V8" />
  </Icone>
);

export const IconeCoracao = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M12 20c-5-3.5-8-6.5-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 3.5-3 6.5-8 10z" />
  </Icone>
);

export const IconeAlerta = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M12 3l10 18H2z" />
    <path d="M12 10v5M12 18h.01" />
  </Icone>
);

export const IconeConversa = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M3 6h12v9H8l-5 4z" />
    <path d="M15 9h6v9l-3-2.5h-6v-2" />
  </Icone>
);

export const IconeDocumento = (p: IconeProps) => (
  <Icone {...p}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 8h8M8 12h8M8 16h5" />
  </Icone>
);

export const IconeVideo = (p: IconeProps) => (
  <Icone {...p}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4M10 8l4 2-4 2z" />
  </Icone>
);

export const IconeEnvelope = (p: IconeProps) => (
  <Icone {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Icone>
);

export const IconeMenu = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icone>
);

export const IconeFechar = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icone>
);
