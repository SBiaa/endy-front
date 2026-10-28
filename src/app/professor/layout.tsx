"use client";

import { GraduationCap, UtensilsCrossed } from "lucide-react";
import { AppShellLayout, type NavItem } from "@/components/AppShellLayout";

const NAV_ITEMS: NavItem[] = [
  { href: "/professor", label: "Minhas Turmas", icon: GraduationCap },
  { href: "/professor/cardapio", label: "Cardápio", icon: UtensilsCrossed },
];

export default function ProfessorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShellLayout navItems={NAV_ITEMS}>{children}</AppShellLayout>;
}
