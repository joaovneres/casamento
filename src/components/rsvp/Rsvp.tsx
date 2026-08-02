"use client";
import { useState } from "react";
import type { Convite } from "@/lib/types";
import { buscarConvite, responderConvite } from "@/lib/api/convites";
import { Secao, TituloSecao, Botao } from "@/components/ui";

type Fase = "codigo" | "lista" | "ok";

export function Rsvp() {
  const [fase, setFase] = useState<Fase>("codigo");
  const [codigo, setCodigo] = useState("");
  const [convite, setConvite] = useState<Convite | null>(null);
  const [escolhas, setEscolhas] = useState<Record<string, boolean>>({});
  const [buscando, setBuscando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    if (!codigo.trim()) return;
    setBuscando(true);
    setErro("");
    try {
      const c = await buscarConvite(codigo);
      if (!c) {
        setErro("Código não encontrado. Confira com os noivos. ");
      } else {
        setConvite(c);
        // inicia cada pessoa com a resposta anterior (ou "vai" como padrão).
        setEscolhas(Object.fromEntries(c.convidados.map((g) => [g.id, g.confirmado ?? true])));
        setFase("lista");
      }
    } catch {
      setErro("Não foi possível buscar agora. Tente novamente.");
    } finally {
      setBuscando(false);
    }
  }

  async function confirmar() {
    if (!convite) return;
    setSalvando(true);
    setErro("");
    try {
      await responderConvite(
        codigo,
        convite.convidados.map((g) => ({ id: g.id, confirmado: escolhas[g.id] ?? false })),
      );
      setFase("ok");
    } catch {
      setErro("Não foi possível confirmar. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  }

  const totalVao = convite ? convite.convidados.filter((g) => escolhas[g.id]).length : 0;

  return (
    <Secao id="rsvp" className="bg-vinheta">
      <TituloSecao eyebrow="Faremos festa!" titulo="Confirmação de Presença" />

      <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-lavanda/25 bg-white/70 p-8 shadow-sm">
        {fase === "codigo" && (
          <form onSubmit={buscar} className="space-y-5">
            <p className="text-center font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
              Digite o código do seu convite para confirmar a presença.
            </p>
            <input
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.toUpperCase())}
              required
              placeholder="Ex.: ABC123"
              className="w-full rounded-xl border border-lavanda/40 bg-white px-4 py-3 text-center font-[family-name:var(--font-titulo)] text-2xl tracking-[0.3em] text-tinta outline-none placeholder:tracking-normal placeholder:text-tinta/30"
            />
            <Botao type="submit" disabled={buscando} className="w-full">
              {buscando ? "Buscando..." : "Buscar convite"}
            </Botao>
            {erro && <p className="text-center text-sm text-red-600">{erro}</p>}
          </form>
        )}

        {fase === "lista" && convite && (
          <div className="space-y-5">
            <div className="text-center">
              {convite.rotulo && (
                <p className="font-[family-name:var(--font-titulo)] text-xl text-ameixa">
                  {convite.rotulo}
                </p>
              )}
              <p className="mt-1 font-[family-name:var(--font-corpo)] text-base text-tinta/70">
                Marque quem vai e quem não vai comparecer.
              </p>
            </div>

            <ul className="space-y-3">
              {convite.convidados.map((g) => (
                <li
                  key={g.id}
                  className="flex flex-col gap-2 rounded-2xl border border-lavanda/25 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="min-w-0 font-[family-name:var(--font-corpo)] text-lg text-tinta [overflow-wrap:anywhere]">
                    {g.nome}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { v: true, l: "Vai" },
                      { v: false, l: "Não vai" },
                    ].map((o) => (
                      <button
                        type="button"
                        key={String(o.v)}
                        onClick={() => setEscolhas((s) => ({ ...s, [g.id]: o.v }))}
                        className={`rounded-xl border px-4 py-2 font-[family-name:var(--font-corpo)] text-base transition ${
                          escolhas[g.id] === o.v
                            ? "border-ameixa bg-lavanda-suave text-ameixa"
                            : "border-lavanda/40 bg-white text-tinta/60 hover:bg-lavanda-suave"
                        }`}
                      >
                        {o.l}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            <p className="text-center font-[family-name:var(--font-corpo)] text-sm text-tinta/60">
              {totalVao} de {convite.convidados.length} confirmado(s).
            </p>

            <Botao onClick={confirmar} disabled={salvando} className="w-full">
              {salvando ? "Enviando..." : "Confirmar respostas"}
            </Botao>
            {erro && <p className="text-center text-sm text-red-600">{erro}</p>}
            <button
              type="button"
              onClick={() => {
                setFase("codigo");
                setConvite(null);
              }}
              className="eyebrow mx-auto block text-[11px] text-tinta/50 hover:text-ameixa"
            >
              Usar outro código
            </button>
          </div>
        )}

        {fase === "ok" && (
          <div className="py-8 text-center">
            <div className="text-5xl">{totalVao > 0 ? "" : ""}</div>
            <p className="mt-4 font-[family-name:var(--font-corpo)] text-2xl text-tinta">
              {totalVao > 0 ? "Que alegria! Confirmado." : "Sentiremos sua falta."}
            </p>
            <p className="mt-2 font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
              Obrigado por avisar. 
            </p>
          </div>
        )}
      </div>
    </Secao>
  );
}
