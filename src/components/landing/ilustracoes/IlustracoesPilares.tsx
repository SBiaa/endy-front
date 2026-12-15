import s from "./ilustracoes.module.css";

/* Ilustrações dos três pilares. O título ao lado já explica cada uma,
   então são decorativas. */

export function IlustracaoControle() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="80" height="80" rx="26" className={s.fRoxo100} />
      <rect
        x="20"
        y="24"
        width="48"
        height="40"
        rx="8"
        strokeWidth="3"
        className={`${s.fBranco} ${s.sRoxo500}`}
      />
      <path
        d="M28 54 V46 M38 54 V38 M48 54 V42 M58 54 V32"
        strokeWidth="4"
        strokeLinecap="round"
        className={s.sRoxo500}
      />
      <circle cx="66" cy="24" r="9" className={s.fLaranja500} />
      <path
        d="M62 24 l3 3 5 -5"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={s.sTexto}
      />
    </svg>
  );
}

export function IlustracaoRegistro() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="80" height="80" rx="26" className={s.fLaranja100} />
      <path
        d="M18 30 h18 l5 6 h29 v30 a4 4 0 0 1 -4 4 h-44 a4 4 0 0 1 -4 -4 z"
        strokeWidth="3"
        strokeLinejoin="round"
        className={`${s.fLaranja500} ${s.sTexto}`}
      />
      <rect
        x="28"
        y="20"
        width="32"
        height="26"
        rx="4"
        strokeWidth="3"
        className={`${s.fBranco} ${s.sTexto}`}
      />
      <path
        d="M34 28 h20 M34 35 h14"
        strokeWidth="3"
        strokeLinecap="round"
        className={s.sBege}
      />
    </svg>
  );
}

export function IlustracaoConfianca() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="80" height="80" rx="26" className={s.fTurquesa100} />
      <path
        d="M44 16 L66 24 V42 C66 56, 56 66, 44 72 C32 66, 22 56, 22 42 V24 Z"
        strokeWidth="3"
        strokeLinejoin="round"
        className={`${s.fBranco} ${s.sTurquesa700}`}
      />
      <path
        d="M44 56 c-9 -6 -11 -12 -7 -15 c3 -2 6 0 7 2 c1 -2 4 -4 7 -2 c4 3 2 9 -7 15 z"
        className={s.fTurquesa500}
      />
    </svg>
  );
}
