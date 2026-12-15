import type { Metadata } from "next";
import { Contato } from "@/components/landing/Contato";
import { Hero } from "@/components/landing/Hero";
import { Implantacao } from "@/components/landing/Implantacao";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Perfis } from "@/components/landing/Perfis";
import { Pilares } from "@/components/landing/Pilares";
import styles from "./page.module.css";

const TITULO = "Endy — gestão da rotina e agenda digital para creches";
const DESCRICAO =
  "Chamada, diário, avisos e cardápio num só lugar. A direção acompanha tudo, a equipe ganha tempo e as famílias ficam tranquilas.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    type: "website",
    locale: "pt_BR",
    siteName: "Endy",
  },
};

export default function Home() {
  return (
    <div className={styles.landing}>
      <LandingHeader />
      <main>
        <Hero />
        <Pilares />
        <Perfis />
        <Implantacao />
        <Contato />
      </main>
      <LandingFooter />
    </div>
  );
}
