"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

function calc(alvo: number) {
  const diff = Math.max(0, alvo - Date.now());
  const dias = Math.floor(diff / 86400000);
  const horas = Math.floor((diff % 86400000) / 3600000);
  const min = Math.floor((diff % 3600000) / 60000);
  const seg = Math.floor((diff % 60000) / 1000);
  return { dias, horas, min, seg };
}

export function Countdown() {
  const alvo = new Date(site.dataISO).getTime();
  const [t, setT] = useState<ReturnType<typeof calc> | null>(null);

  useEffect(() => {
    setT(calc(alvo));
    const id = setInterval(() => setT(calc(alvo)), 1000);
    return () => clearInterval(id);
  }, [alvo]);

  const itens = [
    { v: t?.dias, l: "dias" },
    { v: t?.horas, l: "horas" },
    { v: t?.min, l: "min" },
    { v: t?.seg, l: "seg" },
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5" suppressHydrationWarning>
      {itens.map((it, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-lavanda/40 bg-white/60 backdrop-blur-sm sm:h-20 sm:w-20">
            <span className="font-[family-name:var(--font-titulo)] text-2xl text-ameixa sm:text-3xl tabular-nums">
              {t ? String(it.v).padStart(2, "0") : "--"}
            </span>
          </div>
          <span className="eyebrow mt-2 text-[10px] text-tinta/60">{it.l}</span>
        </div>
      ))}
    </div>
  );
}
