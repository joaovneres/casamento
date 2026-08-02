"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/#historia", label: "História" },
  { href: "/#informacoes", label: "Informações" },
  { href: "/#manual", label: "Manual" },
  { href: "/presentes", label: "Presentes" },
  { href: "/#rsvp", label: "Confirmar" },
  { href: "/recados", label: "Recados" },
];

export function Nav() {
  const pathname = usePathname();
  const naHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    // Só na home o nav começa transparente (sobre o Hero) e fica sólido ao rolar.
    if (!naHome) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [naHome]);

  // Fora da home, o nav é sempre sólido (senão a logo cruza o fundo da seção).
  const solid = !naHome || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors ${
        solid ? "bg-offwhite/90 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-6">
        <a href="/#topo" aria-label={site.casal} className="flex items-center">
          <Image src="/logo.png" alt={site.casal} width={160} height={166} priority className="h-14 w-auto sm:h-16" />
        </a>
        <ul className="hidden gap-5 md:flex md:gap-6 lg:gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="eyebrow text-[11px] text-tinta/70 transition hover:text-ameixa lg:text-xs">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="eyebrow text-[11px] text-ameixa md:hidden"
          onClick={() => setAberto((v) => !v)}
          aria-label="Menu"
        >
          {aberto ? "Fechar" : "Menu"}
        </button>
      </nav>
      {aberto && (
        <ul className="flex flex-col gap-1 border-t border-lavanda/20 bg-offwhite/95 px-6 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setAberto(false)}
                className="eyebrow block py-2 text-[11px] text-tinta/70"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
