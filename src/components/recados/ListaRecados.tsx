"use client";
import { useState } from "react";
import type { Recado } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";
import { listarRecadosAprovados } from "@/lib/api/recados";
import { curtidasVisiveis } from "@/lib/api/config";
import { CardRecado } from "./cards";
import { RecadoModal } from "./RecadoModal";

export function ListaRecados() {
  const { data, carregando } = useFetch(listarRecadosAprovados);
  const { data: curtidasOn } = useFetch(curtidasVisiveis);
  const [selecionado, setSelecionado] = useState<Recado | null>(null);
  const recados = data ?? [];
  const mostrarCurtidas = curtidasOn ?? true;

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
        Ainda não há recados por aqui. Seja o primeiro a deixar um carinho! 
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
            curtidasVisiveis={mostrarCurtidas}
            onClick={() => setSelecionado(r)}
            className="h-full"
          />
        ))}
      </div>

      {selecionado && (
        <RecadoModal
          recado={selecionado}
          curtidasVisiveis={mostrarCurtidas}
          onClose={() => setSelecionado(null)}
        />
      )}
    </>
  );
}
