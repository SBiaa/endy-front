import s from "./ilustracoes.module.css";

/** Calendário com um dia marcado, ao lado do convite para a demonstração. */
export function IlustracaoCalendario() {
  const pontos = [
    [34, 70],
    [54, 70],
    [74, 70],
    [94, 70],
    [34, 92],
    [54, 92],
    [94, 92],
  ];

  return (
    <svg width="150" height="130" viewBox="0 0 150 130" aria-hidden="true" focusable="false">
      <rect x="10" y="24" width="110" height="96" rx="16" className={s.fBranco} />
      <rect x="10" y="24" width="110" height="28" rx="16" className={s.fRoxo500} />
      <rect x="10" y="40" width="110" height="12" className={s.fRoxo500} />
      <rect x="34" y="14" width="8" height="20" rx="4" className={s.fLaranja500} />
      <rect x="88" y="14" width="8" height="20" rx="4" className={s.fLaranja500} />
      {pontos.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" className={s.fRoxo100} />
      ))}
      <circle cx="74" cy="92" r="11" className={s.fLaranja500} />
      <path
        d="M69 92 l4 4 6 -7"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={s.sTexto}
      />
      <path
        transform="translate(136 30)"
        d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z"
        className={s.fTurquesa500}
      />
    </svg>
  );
}
