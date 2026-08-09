"use client";
import { useCallback, useEffect, useState } from "react";
import { CATEGORIAS_PRESENTE, type Presente } from "@/lib/types";
import {
  atualizarPresente,
  criarPresente,
  excluirPresente,
  listarPresentes,
} from "@/lib/api/presentes";
import { MidiaPresente } from "@/components/presentes/cards";

// Campos editáveis de um presente (id fica de fora).
type Campo = keyof Omit<Presente, "id">;

export function AdminPresentes() {
  const [lista, setLista] = useState<Presente[]>([]);
  const [salvandoId, setSalvandoId] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setLista(await listarPresentes());
    setCarregando(false);
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  function setCampo<K extends Campo>(id: string, campo: K, valor: Presente[K]) {
    setLista((l) => l.map((p) => (p.id === id ? { ...p, [campo]: valor } : p)));
  }

  async function salvar(p: Presente) {
    setSalvandoId(p.id);
    const { id, ...campos } = p;
    await atualizarPresente(id, { ...campos, valor_sugerido: Number(campos.valor_sugerido) || 0 });
    setSalvandoId(null);
  }

  async function excluir(p: Presente) {
    if (!confirm(`Excluir "${p.titulo}"? Essa ação não pode ser desfeita.`)) return;
    await excluirPresente(p.id);
    carregar();
  }

  async function adicionar() {
    const proximaOrdem = Math.max(0, ...lista.map((p) => p.ordem)) + 1;
    await criarPresente({
      titulo: "Novo presente",
      descricao: null,
      imagem_url: null,
      categoria: null,
      valor_sugerido: 100,
      valor_fixo: true,
      presenteado: false,
      destaque: false,
      ativo: true,
      ordem: proximaOrdem,
    });
    carregar();
  }

  if (carregando) return <p className="text-tinta/40">Carregando presentes…</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-[family-name:var(--font-corpo)] text-sm text-tinta/60">
          Edite cada campo e clique em <b>Salvar</b>. <b>Valor travado</b> desmarcado = presente livre
          (o convidado escolhe o valor que quiser).
        </p>
        <button
          onClick={adicionar}
          className="eyebrow shrink-0 rounded-full bg-ameixa px-5 py-2.5 text-[11px] text-offwhite"
        >
          + Adicionar presente
        </button>
      </div>

      <div className="mt-5 space-y-4">
        {lista.length === 0 && <p className="text-tinta/40">Nenhum presente cadastrado ainda.</p>}
        {lista.map((p) => (
          <div key={p.id} className="rounded-2xl border border-lavanda/25 bg-white p-4">
            <div className="grid gap-3 sm:grid-cols-12">
              <Campo label="Ordem" className="sm:col-span-1">
                <input
                  type="number"
                  value={p.ordem}
                  onChange={(e) => setCampo(p.id, "ordem", Number(e.target.value))}
                  className={inp}
                />
              </Campo>
              <Campo label="Título" className="sm:col-span-5">
                <input
                  value={p.titulo}
                  onChange={(e) => setCampo(p.id, "titulo", e.target.value)}
                  className={inp}
                />
              </Campo>
              <Campo label="Categoria" className="sm:col-span-6">
                <select
                  value={p.categoria ?? ""}
                  onChange={(e) => setCampo(p.id, "categoria", e.target.value || null)}
                  className={inp}
                >
                  <option value="">(sem categoria)</option>
                  {/* Mantém uma categoria antiga fora da lista, se houver, para não trocá-la sem querer. */}
                  {(p.categoria && !CATEGORIAS_PRESENTE.includes(p.categoria)
                    ? [p.categoria, ...CATEGORIAS_PRESENTE]
                    : CATEGORIAS_PRESENTE
                  ).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Campo>

              {/* Descrição só existe no item de valor livre — vira a explicação
                  exibida ao abrir o card de valor livre. Presentes fixos não têm. */}
              {p.valor_fixo === false && (
                <Campo label="Explicação (aparece ao abrir o card de valor livre)" className="sm:col-span-6">
                  <input
                    value={p.descricao ?? ""}
                    onChange={(e) => setCampo(p.id, "descricao", e.target.value || null)}
                    className={inp}
                  />
                </Campo>
              )}
              <Campo label="Imagem (URL) — vazio usa ícone padrão" className="sm:col-span-4">
                <div className="flex items-center gap-2">
                  <MidiaPresente src={p.imagem_url} alt={p.titulo} className="h-9 w-9 shrink-0" />
                  <input
                    value={p.imagem_url ?? ""}
                    placeholder="https://…"
                    onChange={(e) => setCampo(p.id, "imagem_url", e.target.value || null)}
                    className={inp}
                  />
                </div>
              </Campo>
              <Campo label="Valor (R$)" className="sm:col-span-2">
                <input
                  type="number"
                  step="0.01"
                  value={p.valor_sugerido}
                  onChange={(e) => setCampo(p.id, "valor_sugerido", Number(e.target.value))}
                  className={inp}
                />
              </Campo>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-lavanda/15 pt-3">
              <Check
                label="Ativo (aparece no site)"
                checked={p.ativo}
                onChange={(v) => setCampo(p.id, "ativo", v)}
              />
              <Check
                label="Exibir na vitrine da home"
                checked={p.destaque}
                onChange={(v) => setCampo(p.id, "destaque", v)}
              />
              <Check
                label="Valor travado"
                checked={p.valor_fixo}
                onChange={(v) => setCampo(p.id, "valor_fixo", v)}
              />
              <Check
                label="Presenteado "
                checked={p.presenteado}
                onChange={(v) => setCampo(p.id, "presenteado", v)}
              />

              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={() => excluir(p)}
                  className="eyebrow rounded-full border border-red-300 px-4 py-2 text-[10px] text-red-500 transition hover:bg-red-50"
                >
                  Excluir
                </button>
                <button
                  onClick={() => salvar(p)}
                  disabled={salvandoId === p.id}
                  className="eyebrow rounded-full bg-ameixa px-5 py-2 text-[10px] text-offwhite disabled:opacity-50"
                >
                  {salvandoId === p.id ? "Salvando…" : "Salvar"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inp =
  "w-full rounded-lg border border-lavanda/40 bg-white px-2.5 py-2 text-sm text-tinta outline-none focus:border-ameixa/60";

function Campo({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="eyebrow text-[9px] text-tinta/50">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-tinta/70">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-[#6b3f6e]"
      />
      {label}
    </label>
  );
}
