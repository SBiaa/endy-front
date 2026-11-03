import type { LucideIcon } from "lucide-react";
import { Card } from "./Card";
import styles from "./StatCard.module.css";

interface StatCardProps {
  icon: LucideIcon;
  value: number | string;
  label: string;
}

export function StatCard({ icon: Icon, value, label }: StatCardProps) {
  return (
    <Card className={styles.stat}>
      <div className={styles.icon} aria-hidden="true">
        <Icon size={22} />
      </div>
      <div>
        <div className={styles.value}>{value}</div>
        <div className={styles.label}>{label}</div>
      </div>
    </Card>
  );
}
