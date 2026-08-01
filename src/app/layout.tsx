import type { Metadata } from "next";
import { Great_Vibes, Cormorant_Garamond, Cinzel } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const script = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const corpo = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-corpo",
  display: "swap",
});

const titulo = Cinzel({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-titulo",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.casal} · ${site.dataExtenso}`,
  description: `Casamento de ${site.casal} — ${site.dataExtenso}. Confirme sua presença, veja as informações e a lista de presentes.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${script.variable} ${corpo.variable} ${titulo.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
