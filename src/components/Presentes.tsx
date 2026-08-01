"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { brl, type Presente } from "@/lib/types";
import { Secao, TituloSecao } from "./ui";
import { PixModal } from "./PixModal";
import { CardPresente, IconeSeta, MidiaPresente, SeloPresenteado, montarBlocos } from "./presenteCards";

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

  const blocos = useMemo(() => montarBlocos(presentes), [presentes]);
  // Preview do carrossel: 4 itens + a cota livre (valor livre) ao final, depois "ver lista completa".
  const cotaLivre = blocos.find((b) => b.partes.length === 1 && b.partes[0].valor_fixo === false);
  const preview = blocos.filter((b) => b !== cotaLivre).slice(0, 4);

  return (
    <Secao id="presentes" className="bg-lavanda-suave">
      <TituloSecao eyebrow="Nossa lista" titulo="Lista de Presentes" />
      <p className="mx-auto mt-6 max-w-xl text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
        Sua presença já é o nosso maior presente. Mas se quiser nos abençoar com um carinho, é só
        escolher uma cota e contribuir via PIX. 💜
      </p>

      {carregando ? (
        <p className="mt-12 text-center font-[family-name:var(--font-corpo)] text-tinta/50">
          Carregando presentes...
        </p>
      ) : (
        <div className="mt-12">
          {/* trilho do carrossel (arrasta para o lado) */}
          <div
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {preview.map((b) =>
              b.grupo ? (
                <CartaoGrupoCarrossel key={b.grupo} grupo={b.grupo} partes={b.partes} />
              ) : (
                <div key={b.partes[0].id} className="w-[16.5rem] shrink-0 snap-start">
                  <CardPresente p={b.partes[0]} onPresentear={setSelecionado} />
                </div>
              ),
            )}

            {/* cota livre sempre ao final do preview */}
            {cotaLivre && (
              <div className="w-[16.5rem] shrink-0 snap-start">
                <CardPresente p={cotaLivre.partes[0]} onPresentear={setSelecionado} />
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

// Card compacto de "presente em partes" para o carrossel — leva à lista completa.
function CartaoGrupoCarrossel({ grupo, partes }: { grupo: string; partes: Presente[] }) {
  const total = partes.length;
  const dados = partes.filter((p) => p.presenteado).length;
  const imagem = partes.find((p) => p.imagem_url)?.imagem_url ?? null;
  const categoria = partes.find((p) => p.categoria)?.categoria;
  const menor = Math.min(...partes.map((p) => Number(p.valor_sugerido)));

  return (
    <div className="flex w-[16.5rem] shrink-0 snap-start flex-col items-center rounded-3xl border border-lavanda/25 bg-white/80 p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <MidiaPresente src={imagem} alt={grupo} />
      {categoria && <span className="eyebrow mt-4 text-[9px] text-salvia-escuro">{categoria}</span>}
      <h3 className="mt-2 font-[family-name:var(--font-titulo)] text-lg text-tinta">{grupo}</h3>
      <p className="mt-2 grow font-[family-name:var(--font-corpo)] text-base text-tinta/70">
        Presente em {total} partes — escolha uma cota.
      </p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-lavanda/20">
        <div
          className="h-full rounded-full bg-ameixa"
          style={{ width: `${total ? (dados / total) * 100 : 0}%` }}
        />
      </div>
      <span className="mt-2 text-[11px] text-tinta/50">{dados} de {total} presenteadas</span>
      <p className="mt-3 font-[family-name:var(--font-titulo)] text-xl text-ameixa">
        a partir de {brl(menor)}
      </p>
      {dados >= total ? (
        <SeloPresenteado className="mt-4 w-full" />
      ) : (
        <Link
          href="/presentes"
          className="eyebrow mt-4 inline-flex w-full items-center justify-center rounded-full bg-ameixa px-7 py-3 text-sm text-offwhite transition hover:bg-[#5a3560]"
        >
          Ver cotas
        </Link>
      )}
    </div>
  );
}
