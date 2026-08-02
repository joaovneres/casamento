"use client";
import { useEffect, useRef, useState } from "react";
import { googleAgendaUrl, baixarIcs } from "@/lib/calendar";
import { IconAgenda, IconCalendario, IconDownload } from "@/components/ui/icons";

export function BotaoAgenda({ className = "" }: { className?: string }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setAberto(false);
    };
    window.addEventListener("mousedown", fora);
    return () => window.removeEventListener("mousedown", fora);
  }, [aberto]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        className="eyebrow inline-flex items-center gap-2 rounded-full border border-ameixa/40 bg-white/60 px-6 py-3 text-xs text-ameixa backdrop-blur-sm transition hover:bg-lavanda-suave"
      >
        <IconAgenda /> Adicionar à agenda
      </button>

      {aberto && (
        <div className="absolute left-1/2 z-30 mt-2 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-lavanda/30 bg-white shadow-lg">
          <a
            href={googleAgendaUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setAberto(false)}
            className="flex items-center gap-2.5 px-4 py-3 text-left font-[family-name:var(--font-corpo)] text-sm text-tinta transition hover:bg-lavanda-suave"
          >
            <IconCalendario /> Google Agenda
          </a>
          <button
            type="button"
            onClick={() => {
              baixarIcs();
              setAberto(false);
            }}
            className="flex w-full items-center gap-2.5 border-t border-lavanda/20 px-4 py-3 text-left font-[family-name:var(--font-corpo)] text-sm text-tinta transition hover:bg-lavanda-suave"
          >
            <IconDownload /> Outro (.ics)
          </button>
        </div>
      )}
    </div>
  );
}
