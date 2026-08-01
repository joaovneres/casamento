"use client";
import { brl, type Presente } from "@/lib/types";
import { Botao } from "./ui";

// Ícone padrão de presente (caixinha com laço), no estilo do convite.
export function IconePresenteDefault({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="9" width="16" height="11" rx="1" />
      <path d="M3 9h18M12 9v11" />
      <path d="M12 9S9.8 3.6 7.4 4.7C5.6 5.5 7 9 12 9zm0 0s2.2-5.4 4.6-4.3C18.4 5.5 17 9 12 9z" />
    </svg>
  );
}

// Seta para o card "ver lista completa" dos carrosséis.
export function IconeSeta({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

// Mostra a imagem do presente quando houver; senão, o ícone padrão no círculo lavanda.
export function MidiaPresente({
  src,
  alt,
  className = "h-16 w-16",
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`${className} rounded-full object-cover`} />;
  }
  return (
    <div className={`${className} flex items-center justify-center rounded-full bg-lavanda-suave text-ameixa`}>
      <IconePresenteDefault />
    </div>
  );
}

export function SeloPresenteado({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-salvia/30 px-4 py-2 text-[10px] font-medium uppercase tracking-wider text-salvia-escuro ${className}`}
    >
      ✓ Presenteado 💜
    </span>
  );
}

// ---------- Card de presente ----------
export function CardPresente({
  p,
  onPresentear,
}: {
  p: Presente;
  onPresentear: (p: Presente) => void;
}) {
  const presenteado = p.presenteado && p.valor_fixo !== false;
  return (
    <div
      className={`flex h-full flex-col items-center rounded-3xl border border-lavanda/25 bg-white/80 p-6 text-center shadow-sm transition ${
        presenteado ? "opacity-70" : "hover:-translate-y-1 hover:shadow-md"
      }`}
    >
      <MidiaPresente src={p.imagem_url} alt={p.titulo} />
      {p.categoria && (
        <span className="eyebrow mt-4 text-[9px] text-salvia-escuro">{p.categoria}</span>
      )}
      <h3 className="mt-2 font-[family-name:var(--font-titulo)] text-lg text-tinta">{p.titulo}</h3>
      <p className="mt-2 grow font-[family-name:var(--font-corpo)] text-base text-tinta/70">
        {p.descricao}
      </p>
      <p className="mt-4 font-[family-name:var(--font-titulo)] text-xl text-ameixa">
        {p.valor_fixo === false ? "Valor livre" : brl(p.valor_sugerido)}
      </p>
      {presenteado ? (
        <SeloPresenteado className="mt-4 w-full" />
      ) : (
        <Botao className="mt-4 w-full" onClick={() => onPresentear(p)}>
          Presentear
        </Botao>
      )}
    </div>
  );
}
