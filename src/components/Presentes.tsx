"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import type { Presente } from "@/lib/types";
import { Secao, TituloSecao } from "./ui";
import { PixModal } from "./PixModal";
import { CardPresente, IconeSeta } from "./presenteCards";

export function Presentes() {
  const [presentes, setPresentes] = useState<Presente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [selecionado, setSelecionado] = useState<Presente | null>(null);

  useEffect(() => {
    supabase
      .from("presentes")
      .select("*")
      .eq("ativo", true)
      .order("ordem", { ascending: true })
      .then(({ data }) => {
        setPresentes((data as Presente[]) ?? []);
        setCarregando(false);
      });
  }, []);

  // Preview do carrossel: 4 presentes + a cota livre (valor livre) ao final, depois "ver lista completa".
  const cotaLivre = presentes.find((p) => p.valor_fixo === false);
  const preview = presentes.filter((p) => p !== cotaLivre).slice(0, 4);

  return (
    <Secao id="presentes" className="bg-lavanda-suave">
      <TituloSecao eyebrow="Nossa lista" titulo="Lista de Presentes" />
      <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
        Sua presença já é o nosso maior presente. Mas se quiser nos abençoar com um carinho, escolha
        um presente — ou contribua com o valor que desejar — via PIX. 💜
      </p>

      {carregando ? (
        <p className="mt-12 text-center font-[family-name:var(--font-corpo)] text-tinta/50">
          Carregando presentes...
        </p>
      ) : (
        <div className="mt-12">
          {/* trilho do carrossel (arrasta para o lado) */}
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {preview.map((p) => (
              <div key={p.id} className="w-[16.5rem] shrink-0 snap-start">
                <CardPresente p={p} onPresentear={setSelecionado} />
              </div>
            ))}

            {/* cota livre sempre ao final do preview */}
            {cotaLivre && (
              <div className="w-[16.5rem] shrink-0 snap-start">
                <CardPresente p={cotaLivre} onPresentear={setSelecionado} />
              </div>
            )}

            {/* card final: leva à lista completa */}
            <Link
              href="/presentes"
              className="flex w-[16.5rem] shrink-0 snap-start flex-col items-center justify-center rounded-3xl border border-dashed border-ameixa/40 bg-white/50 p-6 text-center text-ameixa transition hover:bg-white/80"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lavanda-suave text-ameixa">
                <IconeSeta />
              </span>
              <span className="eyebrow mt-4 text-xs">Ver a lista completa</span>
            </Link>
          </div>

          <div className="mt-4 text-center">
            <Link
              href="/presentes"
              className="eyebrow inline-flex rounded-full bg-ameixa px-8 py-3 text-xs text-offwhite shadow-sm transition hover:bg-[#5a3560]"
            >
              Ver mais presentes
            </Link>
          </div>
        </div>
      )}

      {selecionado && <PixModal presente={selecionado} onClose={() => setSelecionado(null)} />}
    </Secao>
  );
}
