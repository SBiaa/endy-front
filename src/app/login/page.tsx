import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Entrar · Endy",
};

export default async function LoginPage() {
  const cookieStore = await cookies();

  return <LoginForm verificarSessao={cookieStore.has("token")} />;
}
