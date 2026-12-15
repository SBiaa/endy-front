import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Páginas abertas a qualquer visitante: a landing e o login.
const ROTAS_PUBLICAS = new Set(["/", "/login"]);

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token");
  const rotaPublica = ROTAS_PUBLICAS.has(request.nextUrl.pathname);

  if (!rotaPublica && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Quem já está logado e abre /login é levado ao painel pela própria
  // página de login, que confere o perfil na API.
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|brand/|manifest.webmanifest).*)",
  ],
};
