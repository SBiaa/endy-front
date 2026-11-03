const rtf = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

export function formatarDataRelativa(iso: string): string {
  const data = new Date(iso);
  const diffSegundos = Math.round((data.getTime() - Date.now()) / 1000);
  const abs = Math.abs(diffSegundos);

  if (abs < 60) return "agora";
  if (abs < 3600) return rtf.format(Math.round(diffSegundos / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diffSegundos / 3600), "hour");
  if (abs < 7 * 86400) return rtf.format(Math.round(diffSegundos / 86400), "day");

  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
