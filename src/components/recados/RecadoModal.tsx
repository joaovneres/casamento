"use client";
import { useEffect } from "react";
import type { Recado } from "@/lib/types";
import { Botao } from "@/components/ui";
import { CurtirBotao } from "./cards";

export function RecadoModal({
  recado,
  onClose,
  curtidasVisiveis = true,
}: {
  recado: Recado;
  onClose: () => void;
  curtidasVisiveis?: boolean;
}) {
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-offwhite p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <p className="eyebrow min-w-0 text-[10px] text-ameixa/80 [overflow-wrap:anywhere]">Recado de {recado.nome}</p>
          <button onClick={onClose} className="text-2xl leading-none text-tinta/50 hover:text-ameixa">
            ×
          </button>
        </div>

        <p className="mt-4 font-[family-name:var(--font-corpo)] text-xl italic leading-relaxed text-tinta/85 [overflow-wrap:anywhere]">
          “{recado.mensagem}”
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="eyebrow min-w-0 text-[11px] text-ameixa/80 [overflow-wrap:anywhere]">— {recado.nome}</p>
          {curtidasVisiveis && <CurtirBotao id={recado.id} curtidasIniciais={recado.curtidas} />}
        </div>

        <Botao className="mt-6 w-full" onClick={onClose}>
          Fechar
        </Botao>
      </div>
    </div>
  );
}
