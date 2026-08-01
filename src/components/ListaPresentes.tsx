"use client";
import { useState } from "react";
import type { Presente } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";
import { listarPresentesAtivos } from "@/lib/api/presentes";
import { PixModal } from "./PixModal";
import { CardPresente } from "./presenteCards";

export function ListaPresentes() {
  const { data: presentes, carregando } = useFetch(listarPresentesAtivos);
  const [selecionado, setSelecionado] = useState<Presente | null>(null);

  if (carregando) {
    return (
      <p className="mt-12 text-center font-[family-name:var(--font-corpo)] text-tinta/50">
        Carregando presentes...
      </p>
    );
  }

  return (
    <>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {(presentes ?? []).map((p) => (
          <CardPresente key={p.id} p={p} onPresentear={setSelecionado} />
        ))}
      </div>

      {selecionado && <PixModal presente={selecionado} onClose={() => setSelecionado(null)} />}
    </>
  );
}
