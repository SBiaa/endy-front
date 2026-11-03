import { getStatusPresencaInfo } from "@/lib/presenca";
import type { StatusPresenca } from "@/types";
import styles from "./StatusChip.module.css";

const STATUS_CLASS: Record<StatusPresenca, string> = {
  PRESENTE: styles.presente,
  AUSENTE: styles.ausente,
  JUSTIFICADO: styles.justificado,
};

export function StatusChip({ status }: { status: StatusPresenca }) {
  const label = getStatusPresencaInfo(status)?.label ?? status;
  return <span className={`${styles.chip} ${STATUS_CLASS[status]}`}>{label}</span>;
}
