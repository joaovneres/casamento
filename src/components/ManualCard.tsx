"use client";
import { useRef, useState } from "react";

export type ItemManual = {
  icone: React.ReactNode;
  titulo: string;
  texto: string;
  dicas: string[];
};

export function ManualCard({ item }: { item: ItemManual }) {
  const [virado, setVirado] = useState(false);
  const [i, setI] = useState(0);
  // Marca que houve um arraste, para não "virar" o card no clique que segue o swipe.
  const arrastou = useRef(false);
  const inicioX = useRef<number | null>(null);

  const total = item.dicas.length;
  const vai = (dir: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setI((v) => (v + dir + total) % total);
  };

  // ----- Swipe (toque no celular + arraste no desktop) -----
  const LIMIAR = 40; // px mínimos para contar como swipe
  function onPointerDown(e: React.PointerEvent) {
    inicioX.current = e.clientX;
    arrastou.current = false;
  }
  function onPointerUp(e: React.PointerEvent) {
    if (inicioX.current === null) return;
    const dx = e.clientX - inicioX.current;
    inicioX.current = null;
    if (Math.abs(dx) > LIMIAR) {
      arrastou.current = true;
      vai(dx < 0 ? 1 : -1);
    }
  }

  function toggleVirar() {
    // Se o gesto foi um arraste, não vira o card.
    if (arrastou.current) {
      arrastou.current = false;
      return;
    }
    setVirado((v) => !v);
  }

  return (
    <div className="min-h-[320px] [perspective:1400px]">
      <div
        role="button"
        tabIndex={0}
        aria-label={`${item.titulo} — toque para ${virado ? "voltar" : "ver dicas"}`}
        onClick={toggleVirar}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setVirado((v) => !v);
          }
          if (virado && e.key === "ArrowRight") vai(1);
          if (virado && e.key === "ArrowLeft") vai(-1);
        }}
        className="relative h-full min-h-[320px] w-full cursor-pointer transition-transform duration-500 [transform-style:preserve-3d] focus:outline-none"
        style={{ transform: virado ? "rotateY(180deg)" : undefined }}
      >
        {/* Frente */}
        <div className="absolute inset-0 flex flex-col items-center rounded-3xl border border-lavanda/25 bg-white/70 p-6 text-center shadow-sm [backface-visibility:hidden]">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lavanda-suave text-ameixa">
            {item.icone}
          </div>
          <h3 className="mt-4 font-[family-name:var(--font-titulo)] text-xl text-tinta">{item.titulo}</h3>
          <p className="mt-2 grow font-[family-name:var(--font-corpo)] text-base text-tinta/70">{item.texto}</p>
          <span className="eyebrow mt-4 inline-flex items-center gap-1.5 text-[10px] text-ameixa/70">
            <IconVirar /> Toque para dicas
          </span>
        </div>

        {/* Verso — carrossel de dicas (setas + swipe) */}
        <div className="absolute inset-0 flex flex-col rounded-3xl border border-ameixa/25 bg-lavanda-suave p-6 text-center shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="eyebrow text-[10px] text-ameixa/80">{item.titulo}</p>

          {/* área de arraste: cobre a dica para permitir swipe em qualquer ponto do card */}
          <div
            className="flex grow touch-pan-y select-none items-center justify-center px-1"
            style={{ touchAction: "pan-y" }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <p className="font-[family-name:var(--font-corpo)] text-base leading-relaxed text-tinta">
              {item.dicas[i]}
            </p>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={(e) => vai(-1, e)}
              aria-label="Dica anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ameixa/40 bg-white/60 text-2xl leading-none text-ameixa shadow-sm transition hover:bg-white active:scale-95"
            >
              ‹
            </button>

            <div className="flex items-center gap-1.5">
              {item.dicas.map((_, d) => (
                <span
                  key={d}
                  className={`h-1.5 rounded-full transition-all ${
                    d === i ? "w-4 bg-ameixa" : "w-1.5 bg-ameixa/30"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => vai(1, e)}
              aria-label="Próxima dica"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ameixa/40 bg-white/60 text-2xl leading-none text-ameixa shadow-sm transition hover:bg-white active:scale-95"
            >
              ›
            </button>
          </div>

          <span className="eyebrow mt-3 text-[9px] text-tinta/45">Arraste para o lado ou use as setas</span>
        </div>
      </div>
    </div>
  );
}

function IconVirar() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 3v5h-5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 21v-5h5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
