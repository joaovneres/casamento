"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { IconeSeta } from "@/components/ui/icons";

// Carrossel horizontal da home. No mobile continua sendo só arrastar.
// No desktop melhora a usabilidade: a roda vertical do mouse rola na horizontal
// (sem precisar segurar Shift) e há setas de navegação nas laterais.
export function Carrossel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const trilho = useRef<HTMLDivElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(true); // começa oculto; medir() revela ao montar

  // Recalcula em que ponta estamos (controla a visibilidade das setas).
  const medir = useCallback(() => {
    const el = trilho.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setInicio(el.scrollLeft <= 1);
    setFim(el.scrollLeft >= max - 1);
  }, []);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    medir();

    // Roda vertical do mouse/trackpad -> rola na horizontal. Precisa de listener
    // nativo NÃO passivo: o onWheel do React é passivo e não deixa preventDefault.
    const aoRolarRoda = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth) return; // nada a rolar
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // gesto já é horizontal
      const max = el.scrollWidth - el.clientWidth;
      const noFim = el.scrollLeft >= max - 1;
      const noInicio = el.scrollLeft <= 1;
      // Nas pontas, deixa a página rolar normalmente (não prende o scroll).
      if ((e.deltaY > 0 && noFim) || (e.deltaY < 0 && noInicio)) return;
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    };
    el.addEventListener("wheel", aoRolarRoda, { passive: false });

    // Reavalia as pontas quando o trilho muda de tamanho (viewport/fontes).
    const ro = new ResizeObserver(medir);
    ro.observe(el);

    return () => {
      el.removeEventListener("wheel", aoRolarRoda);
      ro.disconnect();
    };
  }, [medir]);

  const rolar = (dir: 1 | -1) => {
    const el = trilho.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className={`relative ${className}`}>
      <div
        ref={trilho}
        onScroll={medir}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <SetaNav lado="esquerda" oculto={inicio} onClick={() => rolar(-1)} />
      <SetaNav lado="direita" oculto={fim} onClick={() => rolar(1)} />
    </div>
  );
}

// Seta lateral — só no desktop (md+); no mobile o toque já resolve.
function SetaNav({
  lado,
  oculto,
  onClick,
}: {
  lado: "esquerda" | "direita";
  oculto: boolean;
  onClick: () => void;
}) {
  const esquerda = lado === "esquerda";
  return (
    <button
      type="button"
      aria-label={esquerda ? "Anterior" : "Próximo"}
      onClick={onClick}
      tabIndex={oculto ? -1 : 0}
      // top compensa o pb-4 do trilho, mantendo a seta centrada nos cards.
      className={`absolute top-[calc(50%-0.5rem)] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-lavanda/30 bg-white/90 text-ameixa shadow-md backdrop-blur transition hover:bg-white md:flex ${
        esquerda ? "left-1" : "right-1"
      } ${oculto ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <IconeSeta className={`h-5 w-5 ${esquerda ? "rotate-180" : ""}`} />
    </button>
  );
}
