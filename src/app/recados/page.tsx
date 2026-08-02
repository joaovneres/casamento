import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Secao, TituloSecao } from "@/components/ui";
import { FormRecado } from "@/components/recados/FormRecado";
import { ListaRecados } from "@/components/recados/ListaRecados";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Mural de Recados · ${site.casal}`,
  description: `Mural de recados do casamento de ${site.casal}. Deixe uma mensagem para os noivos.`,
};

export default function PaginaRecados() {
  return (
    <>
      <Nav />
      <main className="bg-lavanda-suave pt-24">
        <Secao id="recados" className="bg-lavanda-suave">
          <TituloSecao eyebrow="Deixe seu carinho" titulo="Mural de Recados" />
          <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
            As mensagens que os convidados deixaram para os noivos. Aproveite e deixe a sua também. 
          </p>

          <ListaRecados />

          <div className="mt-16 border-t border-lavanda/25 pt-12">
            <h3 className="text-center font-[family-name:var(--font-titulo)] text-2xl tracking-wide text-tinta">
              Deixe o seu recado
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-center font-[family-name:var(--font-corpo)] text-base text-tinta/60">
              Escreva uma mensagem para Geovana &amp; João. Depois de aprovada, ela aparece no mural
              para todos verem.
            </p>
            <FormRecado />
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/#recados"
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
