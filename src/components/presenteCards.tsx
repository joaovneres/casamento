"use client";
import { brl, type Presente } from "@/lib/types";
import { Botao } from "./ui";

export type Bloco = { ordem: number; grupo?: string; partes: Presente[] };

// Monta a ordem de exibição: partes de um mesmo "grupo" viram um bloco só;
// itens sem grupo continuam avulsos. Preserva a ordem geral (menor "ordem").
export function montarBlocos(presentes: Presente[]): Bloco[] {
  const gruposMap = new Map<string, Presente[]>();
  const lista: Bloco[] = [];
  for (const p of presentes) {
    if (p.grupo) {
      if (!gruposMap.has(p.grupo)) {
        const partes: Presente[] = [];
        gruposMap.set(p.grupo, partes);
        lista.push({ ordem: p.ordem, grupo: p.grupo, partes });
      }
      gruposMap.get(p.grupo)!.push(p);
    } else {
      lista.push({ ordem: p.ordem, partes: [p] });
    }
  }
  return lista.sort((a, b) => a.ordem - b.ordem);
}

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

// ---------- Card de item avulso ----------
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

// ---------- Card de grupo (presente dividido em partes) ----------
export function CardGrupo({
  grupo,
  partes,
  onPresentear,
}: {
  grupo: string;
  partes: Presente[];
  onPresentear: (p: Presente) => void;
}) {
  const total = partes.length;
  const dados = partes.filter((p) => p.presenteado).length;
  const imagem = partes.find((p) => p.imagem_url)?.imagem_url ?? null;
  const categoria = partes.find((p) => p.categoria)?.categoria;

  return (
    <div className="flex h-full flex-col rounded-3xl border border-lavanda/25 bg-white/80 p-6 shadow-sm sm:col-span-2">
      <div className="flex items-center gap-4">
        <MidiaPresente src={imagem} alt={grupo} className="h-16 w-16 shrink-0" />
        <div className="text-left">
          {categoria && <span className="eyebrow text-[9px] text-salvia-escuro">{categoria}</span>}
          <h3 className="font-[family-name:var(--font-titulo)] text-lg text-tinta">{grupo}</h3>
          <p className="font-[family-name:var(--font-corpo)] text-sm text-tinta/60">
            Um presente em partes — escolha uma cota. {dados} de {total} já presenteadas 💜
          </p>
        </div>
      </div>

      {/* barra de progresso */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-lavanda/20">
        <div
          className="h-full rounded-full bg-ameixa transition-all"
          style={{ width: `${total ? (dados / total) * 100 : 0}%` }}
        />
      </div>

      <ul className="mt-4 divide-y divide-lavanda/15">
        {partes.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0 text-left">
              <p className="truncate font-[family-name:var(--font-corpo)] text-base text-tinta">
                {p.titulo}
              </p>
              {p.descricao && (
                <p className="truncate font-[family-name:var(--font-corpo)] text-sm text-tinta/55">
                  {p.descricao}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="font-[family-name:var(--font-titulo)] text-base text-ameixa">
                {brl(p.valor_sugerido)}
              </span>
              {p.presenteado ? (
                <SeloPresenteado />
              ) : (
                <button
                  onClick={() => onPresentear(p)}
                  className="eyebrow shrink-0 rounded-full bg-ameixa px-4 py-2 text-[10px] text-offwhite transition hover:bg-[#5a3560]"
                >
                  Presentear
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
