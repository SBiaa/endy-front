import s from "./ilustracoes.module.css";

interface GraficoPresencaProps {
  /** Porcentagem de 0 a 100. */
  porcentagem: number;
}

/** Anel de progresso com a presença do dia. Explica um dado, então tem aria-label. */
export function GraficoPresenca({ porcentagem }: GraficoPresencaProps) {
  // r = 15.9 dá uma circunferência de ~100, então o tracejado vira porcentagem.
  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 42 42"
      role="img"
      aria-label={`Presença de hoje: ${porcentagem}%`}
    >
      <circle cx="21" cy="21" r="15.9" fill="none" strokeWidth="6" className={s.sRoxo100} />
      <circle
        cx="21"
        cy="21"
        r="15.9"
        fill="none"
        strokeWidth="6"
        strokeDasharray={`${porcentagem} ${100 - porcentagem}`}
        strokeDashoffset="25"
        strokeLinecap="round"
        className={s.sTurquesa500}
      />
      <text
        x="21"
        y="24.5"
        textAnchor="middle"
        fontSize="10"
        aria-hidden="true"
        className={s.textoGrafico}
      >
        {porcentagem}%
      </text>
    </svg>
  );
}
