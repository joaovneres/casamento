"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import type { Recado } from "@/lib/types";
import { Secao, TituloSecao } from "./ui";
import { FormRecado } from "./FormRecado";
import { CardRecado } from "./recadoCards";
import { RecadoModal } from "./RecadoModal";
import { IconeSeta } from "./presenteCards";

export function Mural() {
  const [recados, setRecados] = useState<Recado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [selecionado, setSelecionado] = useState<Recado | null>(null);

  async function carregar() {
    const { data } = await supabase
      .from("recados")
      .select("*")
      .eq("aprovado", true)
      .order("criado_em", { ascending: false });
    setRecados((data as Recado[]) ?? []);
    setCarregando(false);
  }

  useEffect(() => {
    carregar();
  }, []);

  // Preview do carrossel: 5 recados, depois "ver o mural completo".
  const preview = recados.slice(0, 5);

  return (
    <Secao id="recados" className="bg-lavanda-suave">
      <TituloSecao eyebrow="Deixe seu carinho" titulo="Mural de Recados" />
      <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
        Escreva uma mensagem para os noivos! Depois de aprovada, ela aparece aqui no mural para
        todos os convidados verem. 💜
      </p>

      <FormRecado />

      {!carregando && preview.length > 0 && (
        <div className="mt-12">
          {/* trilho do carrossel (arrasta para o lado) */}
          <div
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {preview.map((r) => (
              <div key={r.id} className="w-[18rem] shrink-0 snap-start">
                <CardRecado r={r} truncar onClick={() => setSelecionado(r)} className="h-full" />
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
          </div>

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

      {selecionado && <RecadoModal recado={selecionado} onClose={() => setSelecionado(null)} />}
    </Secao>
  );
}
