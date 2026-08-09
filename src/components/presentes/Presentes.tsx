"use client";
import { useState } from "react";
import Link from "next/link";
import type { Presente } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";
import { listarPresentesPreview } from "@/lib/api/presentes";
import { Secao, TituloSecao } from "@/components/ui";
import { Carrossel } from "@/components/ui/Carrossel";
import { PixModal } from "./PixModal";
import { CardPresente } from "./cards";
import { IconeSeta } from "@/components/ui/icons";

export function Presentes() {
  const { data, carregando } = useFetch(listarPresentesPreview);
  const [selecionado, setSelecionado] = useState<Presente | null>(null);

  // Preview do carrossel: 3 presentes + a cota livre (valor livre) ao final, depois "ver lista completa".
  // Busca enxuta na api (não puxa a lista inteira, que tem centenas de itens).
  const preview = data?.preview ?? [];
  const cotaLivre = data?.cotaLivre ?? null;

  return (
    <Secao id="presentes" className="bg-lavanda-suave">
      <TituloSecao eyebrow="Nossa lista" titulo="Lista de Presentes" />
      <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
        Sua presença já é o nosso maior presente. Mas se quiser nos abençoar com um carinho, escolha
        um presente — ou contribua com o valor que desejar — via PIX. 
      </p>

      {carregando ? (
        <p className="mt-12 text-center font-[family-name:var(--font-corpo)] text-tinta/50">
          Carregando presentes...
        </p>
      ) : (
        <div className="mt-12">
          {/* trilho do carrossel: arrasta no toque; roda do mouse + setas no desktop */}
          <Carrossel>
            {/* cota livre sempre como primeiro card do preview */}
            {cotaLivre && (
              <div className="w-[16.5rem] shrink-0 snap-start">
                <CardPresente p={cotaLivre} onPresentear={setSelecionado} />
              </div>
            )}

            {preview.map((p) => (
              <div key={p.id} className="w-[16.5rem] shrink-0 snap-start">
                <CardPresente p={p} onPresentear={setSelecionado} />
              </div>
            ))}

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
          </Carrossel>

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
