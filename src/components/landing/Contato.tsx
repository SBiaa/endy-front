import { DemoForm } from "./DemoForm";
import { AnelContato } from "./ilustracoes/Formas";
import { IlustracaoCalendario } from "./ilustracoes/IlustracaoCalendario";
import styles from "./Contato.module.css";

export function Contato() {
  return (
    <section id="contato" className={styles.secao} aria-labelledby="contato-titulo">
      <div className={styles.cartao}>
        <AnelContato className={styles.anel} />
        <div className={styles.convite}>
          <IlustracaoCalendario />
          <h2 id="contato-titulo" className={styles.titulo}>
            Agende uma demonstração
          </h2>
          <p className={styles.texto}>
            Mostramos o Endy funcionando e tiramos suas dúvidas em 20 minutos.
          </p>
        </div>
        <DemoForm />
      </div>
    </section>
  );
}
