import { PainelMock } from "./PainelMock";
import { AnelHero, Brilho, QuadradoHero, Sublinhado } from "./ilustracoes/Formas";
import { IconeGrafico } from "./ilustracoes/Icones";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-titulo">
      <AnelHero className={styles.anel} />
      <QuadradoHero className={styles.quadrado} />
      <Brilho tamanho={60} cor="laranja" className={styles.brilhoLaranja} />
      <Brilho tamanho={40} cor="turquesa" className={styles.brilhoTurquesa} />

      <div className={styles.conteudo}>
        <p className={styles.selo}>
          <span className={styles.seloIcone}>
            <IconeGrafico tamanho={14} espessura={2.5} />
          </span>
          Gestão da rotina para creches
        </p>

        <h1 id="hero-titulo" className={styles.titulo}>
          A rotina da sua creche,{" "}
          <span className={styles.destaque}>
            organizada
            <Sublinhado className={styles.sublinhado} />
          </span>{" "}
          e registrada.
        </h1>

        <p className={styles.subtitulo}>
          Chamada, diário, avisos e cardápio num só lugar. A direção acompanha tudo, a
          equipe ganha tempo e as famílias ficam tranquilas.
        </p>

        <a href="#contato" className={styles.cta}>
          Ver o Endy com os dados da minha creche
        </a>

        <PainelMock />
      </div>
    </section>
  );
}
