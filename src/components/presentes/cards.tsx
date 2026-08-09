"use client";
import { useEffect, useState } from "react";
import { brl, type Presente } from "@/lib/types";
import { Botao } from "@/components/ui";
import { IconePresenteDefault } from "@/components/ui/icons";

// Mostra a imagem do presente quando houver; senão (ou se a imagem falhar ao
// carregar), o ícone padrão no círculo lavanda.
export function MidiaPresente({
  src,
  alt,
  className = "h-16 w-16",
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const [erro, setErro] = useState(false);
  // Reseta o fallback quando a imagem muda (o componente é reaproveitado entre cards).
  useEffect(() => setErro(false), [src]);

  if (src && !erro) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setErro(true)}
        className={`${className} rounded-full object-cover`}
      />
    );
  }
  return (
    <div className={`${className} flex items-center justify-center rounded-full bg-lavanda-suave text-ameixa`}>
      <IconePresenteDefault />
    </div>
  );
}

// ---------- Card de presente ----------
// Obs.: "presenteado" é um controle interno dos noivos (no /admin) e NÃO afeta
// a exibição pública — o site sempre mostra o item disponível para presentear.
export function CardPresente({
  p,
  onPresentear,
}: {
  p: Presente;
  onPresentear: (p: Presente) => void;
}) {
  return (
    <div className="flex h-full flex-col items-center rounded-3xl border border-lavanda/25 bg-white/80 p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <MidiaPresente
        src={p.imagem_url}
        alt={p.titulo}
        className="h-28 w-28 sm:h-32 sm:w-32"
      />
      {/* Categoria fica só no /admin (organização interna) — não é exibida ao público. */}
      {/* Alturas reservadas: título (2 linhas) e descrição (2 linhas) ficam com o
          mesmo tamanho em todos os cards, então imagem, título, subtítulo e valor
          alinham entre os cards da mesma linha, mesmo com quebra de texto. */}
      <div className="mt-4 flex min-h-[3rem] w-full items-center justify-center">
        <h3 className="line-clamp-2 font-[family-name:var(--font-titulo)] text-base text-tinta [overflow-wrap:anywhere]">
          {p.titulo}
        </h3>
      </div>
      <div className="mt-2 flex min-h-[2.5rem] w-full items-start justify-center">
        <p className="line-clamp-2 font-[family-name:var(--font-corpo)] text-sm text-tinta/70 [overflow-wrap:anywhere]">
          {p.descricao}
        </p>
      </div>
      <p className="mt-auto pt-4 font-[family-name:var(--font-titulo)] text-lg text-ameixa">
        {p.valor_fixo === false ? "Valor livre" : brl(p.valor_sugerido)}
      </p>
      <Botao className="mt-4 w-full" onClick={() => onPresentear(p)}>
        Presentear
      </Botao>
    </div>
  );
}
