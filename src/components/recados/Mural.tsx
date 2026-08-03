"use client";
import { useState } from "react";
import Link from "next/link";
import type { Recado } from "@/lib/types";
import { useFetch } from "@/hooks/useFetch";
import { listarRecadosAprovados } from "@/lib/api/recados";
import { curtidasVisiveis } from "@/lib/api/config";
import { Secao, TituloSecao } from "@/components/ui";
import { Carrossel } from "@/components/ui/Carrossel";
import { FormRecado } from "./FormRecado";
import { CardRecado } from "./cards";
import { RecadoModal } from "./RecadoModal";
import { IconeSeta } from "@/components/ui/icons";

export function Mural() {
  const { data, carregando } = useFetch(listarRecadosAprovados);
  const { data: curtidasOn } = useFetch(curtidasVisiveis);
  const [selecionado, setSelecionado] = useState<Recado | null>(null);
  const recados = data ?? [];
  const mostrarCurtidas = curtidasOn ?? true;

  // Preview do carrossel: 4 recados, depois "ver o mural completo".
  const preview = recados.slice(0, 4);

  return (
    <Secao id="recados" className="bg-lavanda-suave">
      <TituloSecao eyebrow="Deixe seu carinho" titulo="Mural de Recados" />
      <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
        Escreva uma mensagem para os noivos! Depois de aprovada, ela aparece aqui no mural para
        todos os convidados verem. 
      </p>

      <FormRecado />

      {!carregando && preview.length > 0 && (
        <div className="mt-12">
          {/* trilho do carrossel: arrasta no toque; roda do mouse + setas no desktop */}
          <Carrossel>
            {preview.map((r) => (
              <div key={r.id} className="w-[18rem] shrink-0 snap-start">
                <CardRecado
                  r={r}
                  truncar
                  curtidasVisiveis={mostrarCurtidas}
                  onClick={() => setSelecionado(r)}
                  className="h-full"
                />
              </div>
            ))}

            {/* card final: leva a todos os recados */}
            <Link
              href="/recados"
              className="flex w-[18rem] shrink-0 snap-start flex-col items-center justify-center rounded-2xl border border-dashed border-ameixa/40 bg-white/50 p-6 text-center text-ameixa transition hover:bg-white/80"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lavanda-suave text-ameixa">
                <IconeSeta />
              </span>
              <span className="eyebrow mt-4 text-xs">Ver o mural completo</span>
            </Link>
          </Carrossel>

          <div className="mt-4 text-center">
            <Link
              href="/recados"
              className="eyebrow inline-flex rounded-full bg-ameixa px-8 py-3 text-xs text-offwhite shadow-sm transition hover:bg-[#5a3560]"
            >
              Ver mais recados
            </Link>
          </div>
        </div>
      )}

      {selecionado && (
        <RecadoModal
          recado={selecionado}
          curtidasVisiveis={mostrarCurtidas}
          onClose={() => setSelecionado(null)}
        />
      )}
    </Secao>
  );
}
