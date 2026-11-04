import s from "./ilustracoes.module.css";

/* Formas decorativas da landing. Todas são só enfeite: aria-hidden. */

interface FormaProps {
  className?: string;
}

const COR_BRILHO = {
  laranja: s.fLaranja500,
  turquesa: s.fTurquesa500,
} as const;

interface BrilhoProps extends FormaProps {
  tamanho: number;
  cor: keyof typeof COR_BRILHO;
}

/** Estrela de quatro pontas. */
export function Brilho({ tamanho, cor, className }: BrilhoProps) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="-30 -30 60 60"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5 Z"
        className={COR_BRILHO[cor]}
      />
    </svg>
  );
}

/** Anel grosso do canto esquerdo do hero. */
export function AnelHero({ className }: FormaProps) {
  return (
    <svg
      width="340"
      height="340"
      viewBox="0 0 340 340"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle
        cx="170"
        cy="170"
        r="140"
        fill="none"
        strokeWidth="40"
        className={s.sRoxo450}
      />
    </svg>
  );
}

/** Quadrado arredondado e girado do canto direito do hero. */
export function QuadradoHero({ className }: FormaProps) {
  return (
    <svg
      width="260"
      height="260"
      viewBox="0 0 260 260"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect
        x="40"
        y="40"
        width="180"
        height="180"
        rx="48"
        fill="none"
        strokeWidth="30"
        transform="rotate(18 130 130)"
        className={s.sRoxo450}
      />
    </svg>
  );
}

/** Traço laranja à mão sob uma palavra do título. */
export function Sublinhado({ className }: FormaProps) {
  return (
    <svg
      width="100%"
      height="16"
      viewBox="0 0 300 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M4 11 C 80 2, 200 2, 296 9"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        className={s.sLaranja500}
      />
    </svg>
  );
}

/** Mancha lilás do canto da seção de perfis. */
export function ManchaPerfis({ className }: FormaProps) {
  return (
    <svg
      width="240"
      height="240"
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M100 10 C 170 10, 200 80, 180 140 S 60 210, 30 150 S 30 10, 100 10 Z"
        className={s.fRoxo50}
      />
    </svg>
  );
}

/** Linha tracejada que liga as etapas da implantação. */
export function LinhaTracejada({ className }: FormaProps) {
  return (
    <svg
      viewBox="0 0 1000 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M0 10 H1000"
        strokeWidth="3"
        strokeDasharray="8 10"
        className={s.sRoxo200}
      />
    </svg>
  );
}

/** Anel escuro no canto do bloco de contato. */
export function AnelContato({ className }: FormaProps) {
  return (
    <svg
      width="220"
      height="220"
      viewBox="0 0 220 220"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle
        cx="110"
        cy="110"
        r="90"
        fill="none"
        strokeWidth="28"
        className={s.sRoxo800}
      />
    </svg>
  );
}
