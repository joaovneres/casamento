"use client";
import { useEffect, useState } from "react";
import type { Convite, TipoConvidado } from "@/lib/types";
import { TIPOS_CONVIDADO } from "@/lib/types";
import {
  adicionarConvidado,
  atualizarConvidado,
  atualizarConvite,
  excluirConvidado,
} from "@/lib/api/convites";

type Linha = {
  id?: string; // presente = convidado já existe no banco
  nome: string;
  tipo: TipoConvidado;
  nomeOriginal: string;
  tipoOriginal: TipoConvidado;
  remover: boolean;
};

// Modal completo de edição de uma família/convite: rótulo, telefone e a lista
// de convidados (renomear, trocar tipo, remover e adicionar).
export function ModalEditarConvite({
  convite,
  onClose,
  onSalvo,
}: {
  convite: Convite;
  onClose: () => void;
  onSalvo: () => void;
}) {
  const [rotulo, setRotulo] = useState(convite.rotulo ?? "");
  const [telefone, setTelefone] = useState(convite.telefone ?? "");
  const [linhas, setLinhas] = useState<Linha[]>(
    convite.convidados.map((g) => ({
      id: g.id,
      nome: g.nome,
      tipo: g.tipo ?? "adulto",
      nomeOriginal: g.nome,
      tipoOriginal: g.tipo ?? "adulto",
      remover: false,
    })),
  );
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function alterar(i: number, campos: Partial<Linha>) {
    setLinhas((l) => l.map((x, idx) => (idx === i ? { ...x, ...campos } : x)));
  }

  function adicionarLinha() {
    setLinhas((l) => [
      ...l,
      { nome: "", tipo: "adulto", nomeOriginal: "", tipoOriginal: "adulto", remover: false },
    ]);
  }

  async function salvar() {
    setErro("");
    setSalvando(true);
    try {
      // 1) cabeçalho do convite
      const r = rotulo.trim() || null;
      const t = telefone.trim() || null;
      if (r !== (convite.rotulo ?? null) || t !== (convite.telefone ?? null)) {
        await atualizarConvite(convite.id, { rotulo: r, telefone: t });
      }

      // 2) convidados: remover, atualizar, adicionar
      let ordem = convite.convidados.length;
      for (const ln of linhas) {
        if (ln.id && ln.remover) {
          await excluirConvidado(ln.id);
          continue;
        }
        const nome = ln.nome.trim();
        if (ln.id) {
          if (!nome) continue; // não deixa apagar nome (use remover)
          if (nome !== ln.nomeOriginal || ln.tipo !== ln.tipoOriginal) {
            await atualizarConvidado(ln.id, { nome, tipo: ln.tipo });
          }
        } else if (nome) {
          ordem += 1;
          await adicionarConvidado(convite.id, nome, ordem, ln.tipo);
        }
      }
      onSalvo();
    } catch {
      setErro("Não deu para salvar. Tente novamente.");
      setSalvando(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Editar família"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-offwhite p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow text-[10px] text-ameixa/80">Editar família</p>
            <h3 className="mt-1 font-[family-name:var(--font-titulo)] text-xl text-tinta">
              Código {convite.codigo}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="grid h-9 w-9 place-items-center rounded-full text-2xl leading-none text-tinta/60 transition hover:bg-lavanda-suave hover:text-ameixa"
          >
            ×
          </button>
        </div>

        {/* Rótulo + telefone */}
        <div className="mt-5 space-y-3">
          <label className="block">
            <span className="eyebrow text-[10px] text-tinta/70">Nome da família (rótulo)</span>
            <input
              value={rotulo}
              onChange={(e) => setRotulo(e.target.value)}
              placeholder="Ex.: Família Silva"
              className="mt-1 w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none focus:border-ameixa/60"
            />
          </label>
          <label className="block">
            <span className="eyebrow text-[10px] text-tinta/70">Telefone</span>
            <input
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              inputMode="tel"
              placeholder="Ex.: 17 99999-9999"
              className="mt-1 w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none focus:border-ameixa/60 [font-variant-numeric:tabular-nums]"
            />
          </label>
        </div>

        {/* Convidados */}
        <div className="mt-6">
          <p className="eyebrow text-[10px] text-tinta/70">Convidados</p>
          <ul className="mt-2 space-y-2">
            {linhas.map((ln, i) => (
              <li key={ln.id ?? `novo-${i}`} className="flex flex-wrap items-center gap-2">
                <input
                  value={ln.nome}
                  onChange={(e) => alterar(i, { nome: e.target.value })}
                  placeholder="Nome da pessoa"
                  disabled={ln.remover}
                  aria-label="Nome do convidado"
                  className={`min-w-[9rem] grow rounded-lg border border-lavanda/40 bg-white px-3 py-2 text-sm text-tinta outline-none focus:border-ameixa/60 ${
                    ln.remover ? "text-tinta/40 line-through" : ""
                  }`}
                />
                <select
                  value={ln.tipo}
                  onChange={(e) => alterar(i, { tipo: e.target.value as TipoConvidado })}
                  disabled={ln.remover}
                  aria-label="Tipo do convidado"
                  className="rounded-lg border border-lavanda/40 bg-white px-2 py-2 text-xs text-tinta outline-none focus:border-ameixa/60 disabled:opacity-50"
                >
                  {TIPOS_CONVIDADO.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                {ln.remover ? (
                  <button
                    onClick={() => alterar(i, { remover: false })}
                    className="eyebrow rounded-full border border-lavanda/40 px-3 py-2 text-[10px] text-ameixa transition hover:bg-lavanda-suave"
                  >
                    Desfazer
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      ln.id
                        ? alterar(i, { remover: true })
                        : setLinhas((l) => l.filter((_, idx) => idx !== i))
                    }
                    aria-label={`Remover ${ln.nome || "convidado"}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm text-tinta/60 transition hover:bg-red-50 hover:text-red-600"
                  >
                    ✕
                  </button>
                )}
              </li>
            ))}
          </ul>
          <button
            onClick={adicionarLinha}
            className="eyebrow mt-3 rounded-full border border-ameixa/40 px-4 py-2 text-[10px] text-ameixa transition hover:bg-lavanda-suave"
          >
            + Adicionar pessoa
          </button>
        </div>

        {erro && <p className="mt-4 text-sm text-red-600">{erro}</p>}

        <div className="mt-6 flex justify-end gap-3 border-t border-lavanda/20 pt-5">
          <button
            onClick={onClose}
            className="eyebrow rounded-full border border-lavanda/40 px-5 py-2.5 text-[11px] text-tinta/70 transition hover:bg-lavanda-suave"
          >
            Cancelar
          </button>
          <button
            onClick={salvar}
            disabled={salvando}
            className="eyebrow rounded-full bg-ameixa px-6 py-2.5 text-[11px] text-offwhite transition hover:bg-[#5a3560] disabled:opacity-50"
          >
            {salvando ? "Salvando…" : "Salvar alterações"}
          </button>
        </div>
      </div>
    </div>
  );
}
