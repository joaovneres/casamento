import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Secao, TituloSecao } from "@/components/ui";
import { ListaPresentes } from "@/components/presentes/ListaPresentes";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Lista de Presentes · ${site.casal}`,
  description: `Lista de presentes do casamento de ${site.casal}. Escolha uma cota e contribua via PIX.`,
};

export default function PaginaPresentes() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Secao id="presentes" className="bg-lavanda-suave">
          <TituloSecao eyebrow="Nossa lista" titulo="Lista de Presentes" />
          <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
            Sua presença já é o nosso maior presente. Mas se quiser nos abençoar com um carinho, é só
            escolher uma cota abaixo e contribuir via PIX. 💜
          </p>

          <ListaPresentes />

          <div className="mt-12 text-center">
            <Link
              href="/#presentes"
              className="eyebrow inline-flex rounded-full border border-ameixa/40 px-8 py-3 text-xs text-ameixa transition hover:bg-white/70"
            >
              ← Voltar ao site
            </Link>
          </div>
        </Secao>
      </main>
      <Footer />
    </>
  );
}
