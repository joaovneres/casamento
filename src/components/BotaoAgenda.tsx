"use client";
import { useEffect, useRef, useState } from "react";
import { googleAgendaUrl, baixarIcs } from "@/lib/calendar";

const IconAgenda = (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="4.5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v3M16 3v3M12 12.5v4M10 14.5h4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconGoogleAgenda = (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ameixa" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4.5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v3M16 3v3" />
  </svg>
);

const IconIcs = (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ameixa" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v10m0 0 4-4m-4 4-4-4" />
    <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  </svg>
);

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
        {IconAgenda} Adicionar à agenda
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
            {IconGoogleAgenda} Google Agenda
          </a>
          <button
            type="button"
            onClick={() => {
              baixarIcs();
              setAberto(false);
            }}
            className="flex w-full items-center gap-2.5 border-t border-lavanda/20 px-4 py-3 text-left font-[family-name:var(--font-corpo)] text-sm text-tinta transition hover:bg-lavanda-suave"
          >
            {IconIcs} Outro (.ics)
          </button>
        </div>
      )}
    </div>
  );
}
