"use client";
import { useEffect, useRef, useState } from "react";
import type { Recado } from "@/lib/types";
import { useCurtida } from "@/hooks/useCurtida";
import { IconCoracao } from "@/components/ui/icons";

// Botão de curtida (like). Fica dentro do card clicável, então precisa
// impedir que o clique/tecla vaze e abra o modal.
export function CurtirBotao({ id, curtidasIniciais }: { id: string; curtidasIniciais: number }) {
  const { curtido, curtidas, alternar, ocupado } = useCurtida(id, curtidasIniciais);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        alternar();
      }}
      onKeyDown={(e) => e.stopPropagation()}
      disabled={ocupado}
      aria-pressed={curtido}
      aria-label={curtido ? "Remover curtida" : "Curtir recado"}
      className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition ${
        curtido
          ? "border-ameixa/40 bg-lavanda-suave text-ameixa"
          : "border-lavanda/30 bg-white/60 text-tinta/50 hover:border-ameixa/30 hover:text-ameixa"
      }`}
    >
      <IconCoracao className={`h-4 w-4 ${curtido ? "fill-current" : ""}`} />
      {curtidas > 0 && (
        <span className="font-[family-name:var(--font-corpo)] tabular-nums">{curtidas}</span>
      )}
    </button>
  );
}

export function CardRecado({
  r,
  truncar = false,
  onClick,
  className = "",
  curtidasVisiveis = true,
}: {
  r: Recado;
  truncar?: boolean;
  onClick?: () => void;
  className?: string;
  curtidasVisiveis?: boolean;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [cortado, setCortado] = useState(false);
  const clicavel = !!onClick;

  useEffect(() => {
    if (truncar && ref.current) {
      setCortado(ref.current.scrollHeight > ref.current.clientHeight + 1);
    }
  }, [truncar, r.mensagem]);

  return (
    <div
      onClick={onClick}
      role={clicavel ? "button" : undefined}
      tabIndex={clicavel ? 0 : undefined}
      onKeyDown={(e) => {
        if (clicavel && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick!();
        }
      }}
      className={`flex flex-col rounded-2xl border border-lavanda/20 bg-white/80 p-5 shadow-sm ${
        clicavel ? "cursor-pointer transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ameixa/40" : ""
      } ${className}`}
    >
      {/* mensagem centrada na vertical, mas com texto alinhado à esquerda */}
      <div className="flex flex-1 flex-col justify-center">
        <p
          ref={ref}
          className={`font-[family-name:var(--font-corpo)] text-lg italic text-tinta/80 [overflow-wrap:anywhere] ${
            truncar ? "line-clamp-4" : ""
          }`}
        >
          “{r.mensagem}”
        </p>
        {clicavel && cortado && (
          <span className="eyebrow mt-3 text-[9px] text-ameixa/70">Ler mensagem completa →</span>
        )}
      </div>
      {/* nome + curtida ancorados na base */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="eyebrow min-w-0 text-[10px] text-ameixa/80 [overflow-wrap:anywhere]">— {r.nome}</p>
        {curtidasVisiveis && <CurtirBotao id={r.id} curtidasIniciais={r.curtidas} />}
      </div>
    </div>
  );
}
