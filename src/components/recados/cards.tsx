"use client";
import { useEffect, useRef, useState } from "react";
import type { Recado } from "@/lib/types";

export function CardRecado({
  r,
  truncar = false,
  onClick,
  className = "",
}: {
  r: Recado;
  truncar?: boolean;
  onClick?: () => void;
  className?: string;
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
      <p
        ref={ref}
        className={`font-[family-name:var(--font-corpo)] text-lg italic text-tinta/80 [overflow-wrap:anywhere] ${
          truncar ? "line-clamp-5" : ""
        }`}
      >
        “{r.mensagem}”
      </p>
      <p className="eyebrow mt-3 text-[10px] text-ameixa/80 [overflow-wrap:anywhere]">— {r.nome}</p>
      {clicavel && cortado && (
        <span className="eyebrow mt-3 text-[9px] text-ameixa/70">Ler mensagem completa →</span>
      )}
    </div>
  );
}
