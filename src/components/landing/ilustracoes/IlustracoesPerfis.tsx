import s from "./ilustracoes.module.css";

/* Ilustrações dos três perfis. O título do card já diz qual é o perfil,
   então são decorativas. */

const contorno = {
  strokeWidth: 3,
  strokeLinejoin: "round" as const,
};

export function IlustracaoDirecao() {
  return (
    <svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="56" r="40" className={s.fRoxo100} />
      <circle cx="50" cy="38" r="14" strokeWidth="3" className={`${s.fBranco} ${s.sTexto}`} />
      <path
        d="M24 92 c0 -18 12 -28 26 -28 s26 10 26 28"
        {...contorno}
        className={`${s.fRoxo500} ${s.sTexto}`}
      />
      <rect x="74" y="34" width="34" height="44" rx="6" strokeWidth="3" className={`${s.fBranco} ${s.sTexto}`} />
      <rect x="82" y="28" width="18" height="10" rx="3" strokeWidth="3" className={`${s.fLaranja500} ${s.sTexto}`} />
      <path
        d="M81 52 l3 3 5 -5 M81 66 l3 3 5 -5 M94 53 h8 M94 67 h8"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={s.sRoxo500}
      />
    </svg>
  );
}

export function IlustracaoProfessores() {
  return (
    <svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="56" r="40" className={s.fLaranja100} />
      <circle cx="50" cy="38" r="14" strokeWidth="3" className={`${s.fBranco} ${s.sTexto}`} />
      <path d="M38 30 c4 -12 20 -12 24 0" className={s.fTexto} />
      <path
        d="M24 92 c0 -18 12 -28 26 -28 s26 10 26 28"
        {...contorno}
        className={`${s.fLaranja500} ${s.sTexto}`}
      />
      <path
        d="M76 50 l14 -6 l14 6 v26 l-14 -6 l-14 6 z"
        {...contorno}
        className={`${s.fBranco} ${s.sTexto}`}
      />
      <path d="M90 44 v26" strokeWidth="3" className={s.sTexto} />
      <path
        transform="translate(104 26)"
        d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z"
        className={s.fRoxo500}
      />
    </svg>
  );
}

export function IlustracaoFamilias() {
  return (
    <svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <circle cx="56" cy="56" r="40" className={s.fTurquesa200} />
      <circle cx="40" cy="36" r="12" strokeWidth="3" className={`${s.fBranco} ${s.sTexto}`} />
      <path
        d="M18 92 c0 -16 10 -26 22 -26 s22 10 22 26"
        {...contorno}
        className={`${s.fTurquesa500} ${s.sTexto}`}
      />
      <circle cx="78" cy="52" r="9" strokeWidth="3" className={`${s.fBranco} ${s.sTexto}`} />
      <path
        d="M62 92 c0 -12 7 -20 16 -20 s16 8 16 20"
        {...contorno}
        className={`${s.fLaranja500} ${s.sTexto}`}
      />
      <rect x="92" y="18" width="18" height="30" rx="5" className={s.fTexto} />
      <rect x="95" y="22" width="12" height="20" rx="2" className={s.fBranco} />
      <circle cx="108" cy="18" r="6" className={s.fRoxo500} />
    </svg>
  );
}
