import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Secao, TituloSecao } from "@/components/ui";
import { ListaPresentes } from "@/components/presentes/ListaPresentes";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Lista de Presentes · ${site.casal}`,
  description: `Lista de presentes do casamento de ${site.casal}. Escolha um presente e contribua via PIX.`,
};

export default function PaginaPresentes() {
  return (
    <>
      <Nav />
      <main className="bg-lavanda-suave pt-24">
        <Secao id="presentes" className="bg-lavanda-suave">
          <TituloSecao eyebrow="Nossa lista" titulo="Lista de Presentes" />
          <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
            Sua presença já é o nosso maior presente. Mas se quiser nos abençoar com um carinho, é só
            escolher um presente abaixo e contribuir via PIX.
          </p>

          <ListaPresentes />

          <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-lavanda/25 bg-white/60 p-6 text-center">
            <p className="eyebrow text-[15px] text-ameixa/80">Prefere um presente físico?</p>
            <p className="mt-3 font-[family-name:var(--font-corpo)] text-lg font-medium leading-relaxed text-tinta">
              Se você deseja presentear os noivos com um item físico, ficaremos muito felizes! É só
              entrar em contato conosco para combinarmos os detalhes com todo o carinho.
            </p>
          </div>

          <div className="mt-10 text-center">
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
