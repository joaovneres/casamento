"use client";
import { useCallback, useEffect, useState } from "react";
import type { Convite } from "@/lib/types";
import {
  adicionarConvidado,
  criarConvite,
  excluirConvidado,
  excluirConvite,
  gerarCodigo,
  listarConvites,
  marcarConviteEnviado,
} from "@/lib/api/convites";

export function AdminConvites() {
  const [convites, setConvites] = useState<Convite[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [novoRotulo, setNovoRotulo] = useState("");
  const [novoNome, setNovoNome] = useState<Record<string, string>>({});
  const [copiado, setCopiado] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setConvites(await listarConvites());
    setCarregando(false);
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function criar() {
    if (!novoRotulo.trim()) return;
    await criarConvite(novoRotulo, gerarCodigo());
    setNovoRotulo("");
    carregar();
  }

  async function adicionar(conviteId: string, qtd: number) {
    const nome = (novoNome[conviteId] || "").trim();
    if (!nome) return;
    await adicionarConvidado(conviteId, nome, qtd + 1);
    setNovoNome((s) => ({ ...s, [conviteId]: "" }));
    carregar();
  }

  async function toggleEnviado(c: Convite) {
    const enviado = !c.enviado;
    // atualização otimista para resposta imediata
    setConvites((lista) => lista.map((x) => (x.id === c.id ? { ...x, enviado } : x)));
    await marcarConviteEnviado(c.id, enviado);
  }

  async function removerConvidado(id: string) {
    await excluirConvidado(id);
    carregar();
  }

  async function removerConvite(c: Convite) {
    if (!confirm(`Excluir o convite "${c.rotulo ?? c.codigo}" e todas as pessoas dele?`)) return;
    await excluirConvite(c.id);
    carregar();
  }

  function copiar(codigo: string) {
    navigator.clipboard.writeText(codigo);
    setCopiado(codigo);
    setTimeout(() => setCopiado((v) => (v === codigo ? null : v)), 2000);
  }

  if (carregando) return <p className="text-tinta/40">Carregando convites…</p>;

  return (
    <div>
      {/* criar convite */}
      <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-lavanda/25 bg-white p-4">
        <label className="grow">
          <span className="eyebrow text-[10px] text-tinta/50">Novo convite (rótulo)</span>
          <input
            value={novoRotulo}
            onChange={(e) => setNovoRotulo(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && criar()}
            placeholder="Ex.: Família Silva"
            className="mt-1 w-full rounded-lg border border-lavanda/40 bg-white px-3 py-2 text-sm text-tinta outline-none focus:border-ameixa/60"
          />
        </label>
        <button
          onClick={criar}
          className="eyebrow rounded-full bg-ameixa px-5 py-2.5 text-[11px] text-offwhite"
        >
          + Criar convite (gera código)
        </button>
      </div>

      {convites.length > 0 && (
        <p className="mt-4 font-[family-name:var(--font-corpo)] text-sm text-tinta/60">
          {convites.filter((c) => c.enviado).length} de {convites.length} convites enviados.
        </p>
      )}

      <div className="mt-5 space-y-4">
        {convites.length === 0 && <p className="text-tinta/40">Nenhum convite criado ainda.</p>}
        {convites.map((c) => {
          const vao = c.convidados.filter((g) => g.confirmado === true).length;
          const nao = c.convidados.filter((g) => g.confirmado === false).length;
          const pend = c.convidados.filter((g) => g.confirmado == null).length;
          return (
            <div key={c.id} className="rounded-2xl border border-lavanda/25 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h3 className="font-[family-name:var(--font-titulo)] text-lg text-tinta">
                    {c.rotulo ?? "Convite"}
                  </h3>
                  <button
                    onClick={() => copiar(c.codigo)}
                    title="Copiar código"
                    className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-lavanda-suave px-3 py-1 text-[12px] tracking-[0.2em] text-ameixa transition hover:bg-lavanda/30"
                  >
                    {c.codigo} {copiado === c.codigo ? "✓" : "⧉"}
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-tinta/50">
                    {vao} vão · {nao} não · {pend} pendente(s)
                  </span>
                  <button
                    onClick={() => toggleEnviado(c)}
                    title="Marcar se o convite já foi enviado para a família"
                    className={`eyebrow rounded-full px-3 py-1 text-[10px] transition ${
                      c.enviado
                        ? "bg-salvia/40 text-salvia-escuro"
                        : "bg-champanhe text-tinta/70 hover:bg-champanhe/70"
                    }`}
                  >
                    {c.enviado ? "✓ Convite enviado" : "Marcar enviado"}
                  </button>
                  <button
                    onClick={() => removerConvite(c)}
                    className="eyebrow rounded-full border border-red-300 px-3 py-1 text-[10px] text-red-500 transition hover:bg-red-50"
                  >
                    Excluir
                  </button>
                </div>
              </div>

              <ul className="mt-3 divide-y divide-lavanda/15">
                {c.convidados.map((g) => (
                  <li key={g.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0 text-sm text-tinta [overflow-wrap:anywhere]">{g.nome}</span>
                    <div className="flex items-center gap-3">
                      <StatusChip confirmado={g.confirmado} />
                      <button
                        onClick={() => removerConvidado(g.id)}
                        className="text-xs text-tinta/40 transition hover:text-red-500"
                        title="Remover pessoa"
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex gap-2">
                <input
                  value={novoNome[c.id] ?? ""}
                  onChange={(e) => setNovoNome((s) => ({ ...s, [c.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === "Enter" && adicionar(c.id, c.convidados.length)}
                  placeholder="Adicionar pessoa…"
                  className="grow rounded-lg border border-lavanda/40 bg-white px-3 py-2 text-sm text-tinta outline-none focus:border-ameixa/60"
                />
                <button
                  onClick={() => adicionar(c.id, c.convidados.length)}
                  className="eyebrow shrink-0 rounded-full border border-ameixa/40 px-4 py-2 text-[10px] text-ameixa transition hover:bg-lavanda-suave"
                >
                  Adicionar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusChip({ confirmado }: { confirmado: boolean | null }) {
  if (confirmado === true) {
    return (
      <span className="rounded-full bg-salvia/40 px-3 py-1 text-xs text-salvia-escuro">Vai ✓</span>
    );
  }
  if (confirmado === false) {
    return <span className="rounded-full bg-champanhe px-3 py-1 text-xs text-tinta/70">Não vai</span>;
  }
  return <span className="rounded-full bg-lavanda-suave px-3 py-1 text-xs text-tinta/50">Pendente</span>;
}
