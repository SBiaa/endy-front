import Image from "next/image";
import styles from "./LandingFooter.module.css";

export function LandingFooter() {
  return (
    <footer className={styles.rodape}>
      <Image
        src="/brand/endy-logo-sem-subtitulo.svg"
        alt="Endy"
        width={62}
        height={28}
        className={styles.logo}
      />
      <p className={styles.contatos}>
        <a href="https://www.instagram.com/end.escolar.online" className={styles.link}>
          @end.escolar.online
        </a>
        <span aria-hidden="true"> · </span>
        <a href="mailto:end.online@outlook.com" className={styles.link}>
          end.online@outlook.com
        </a>
      </p>
    </footer>
  );
}
