"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Recado } from "@/lib/types";
import { CardRecado } from "./recadoCards";
import { RecadoModal } from "./RecadoModal";

export function ListaRecados() {
  const [recados, setRecados] = useState<Recado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [selecionado, setSelecionado] = useState<Recado | null>(null);

  useEffect(() => {
    supabase
      .from("recados")
      .select("*")
      .eq("aprovado", true)
      .order("criado_em", { ascending: false })
      .then(({ data }) => {
        setRecados((data as Recado[]) ?? []);
        setCarregando(false);
      });
  }, []);

  if (carregando) {
    return (
      <p className="mt-12 text-center font-[family-name:var(--font-corpo)] text-tinta/50">
        Carregando recados...
      </p>
    );
  }

  if (recados.length === 0) {
    return (
      <p className="mt-12 text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/50">
        Ainda não há recados por aqui. Seja o primeiro a deixar um carinho! 💜
      </p>
    );
  }

  return (
    <>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recados.map((r) => (
          <CardRecado
            key={r.id}
            r={r}
            truncar
            onClick={() => setSelecionado(r)}
            className="h-full"
          />
        ))}
      </div>

      {selecionado && (
        <RecadoModal recado={selecionado} onClose={() => setSelecionado(null)} />
      )}
    </>
  );
}
