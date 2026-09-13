"use client";
import { useEffect, useState, type ReactNode } from "react";

// Modal de confirmação para ações destrutivas (ex.: excluir convite).
// Segue o padrão visual dos modais do site (overlay + card offwhite).
export function ModalConfirmar({
  titulo,
  mensagem,
  confirmarLabel = "Confirmar",
  cancelarLabel = "Cancelar",
  onConfirmar,
  onCancelar,
}: {
  titulo: string;
  mensagem: ReactNode;
  confirmarLabel?: string;
  cancelarLabel?: string;
  onConfirmar: () => void | Promise<void>;
  onCancelar: () => void;
}) {
  const [processando, setProcessando] = useState(false);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onCancelar();
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [onCancelar]);

  async function confirmar() {
    setProcessando(true);
    try {
      await onConfirmar();
    } finally {
      setProcessando(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/40 p-4 backdrop-blur-sm"
      onClick={onCancelar}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className="w-full max-w-sm rounded-3xl bg-offwhite p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-[family-name:var(--font-titulo)] text-xl text-tinta">{titulo}</h3>
        <p className="mt-3 font-[family-name:var(--font-corpo)] text-base leading-relaxed text-tinta/80">
          {mensagem}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancelar}
            className="eyebrow rounded-full border border-lavanda/40 px-5 py-2.5 text-[11px] text-tinta/70 transition hover:bg-lavanda-suave"
          >
            {cancelarLabel}
          </button>
          <button
            onClick={confirmar}
            disabled={processando}
            className="eyebrow rounded-full bg-red-600 px-5 py-2.5 text-[11px] text-offwhite transition hover:bg-red-700 disabled:opacity-50"
          >
            {processando ? "Excluindo…" : confirmarLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
