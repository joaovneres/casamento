"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Presente } from "@/lib/types";
import { PixModal } from "./PixModal";
import { CardPresente } from "./presenteCards";

export function ListaPresentes() {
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
        {presentes.map((p) => (
          <CardPresente key={p.id} p={p} onPresentear={setSelecionado} />
        ))}
      </div>

      {selecionado && <PixModal presente={selecionado} onClose={() => setSelecionado(null)} />}
    </>
  );
}
