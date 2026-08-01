"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Secao, TituloSecao, Botao } from "./ui";

export function Rsvp() {
  const [nome, setNome] = useState("");
  const [vai, setVai] = useState(true);
  const [acomp, setAcomp] = useState(0);
  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState<"idle" | "enviando" | "ok" | "erro">("idle");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim()) return;
    setStatus("enviando");
    const { error } = await supabase.from("confirmacoes").insert({
      nome: nome.trim(),
      vai_comparecer: vai,
      qtd_acompanhantes: vai ? acomp : 0,
      mensagem: mensagem.trim() || null,
    });
    setStatus(error ? "erro" : "ok");
  }

  return (
    <Secao id="rsvp" className="bg-vinheta">
      <TituloSecao eyebrow="Faremos festa!" titulo="Confirmação de Presença" />

      <div className="mx-auto mt-10 max-w-lg rounded-3xl border border-lavanda/25 bg-white/70 p-8 shadow-sm">
        {status === "ok" ? (
          <div className="py-8 text-center">
            <div className="text-5xl">{vai ? "🥂" : "💜"}</div>
            <p className="mt-4 font-[family-name:var(--font-corpo)] text-2xl text-tinta">
              {vai ? "Que alegria! Confirmado." : "Sentiremos sua falta."}
            </p>
            <p className="mt-2 font-[family-name:var(--font-corpo)] text-lg text-tinta/70">
              Obrigado por avisar, {nome.trim()}. 💜
            </p>
          </div>
        ) : (
          <form onSubmit={enviar} className="space-y-5">
            <label className="block">
              <span className="eyebrow text-[10px] text-tinta/60">Seu nome completo</span>
              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none placeholder:text-tinta/40"
                placeholder="Nome e sobrenome"
              />
            </label>

            <div>
              <span className="eyebrow text-[10px] text-tinta/60">Você vai comparecer?</span>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {[
                  { v: true, l: "Sim, estarei lá! 🥂" },
                  { v: false, l: "Não poderei ir" },
                ].map((o) => (
                  <button
                    type="button"
                    key={String(o.v)}
                    onClick={() => setVai(o.v)}
                    className={`rounded-xl border px-4 py-3 font-[family-name:var(--font-corpo)] text-base transition ${
                      vai === o.v
                        ? "border-ameixa bg-lavanda-suave text-ameixa"
                        : "border-lavanda/40 bg-white text-tinta/70 hover:bg-lavanda-suave"
                    }`}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            {vai && (
              <label className="block">
                <span className="eyebrow text-[10px] text-tinta/60">Acompanhantes (além de você)</span>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={acomp}
                  onChange={(e) => setAcomp(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none"
                />
              </label>
            )}

            <label className="block">
              <span className="eyebrow text-[10px] text-tinta/60">Recado para os noivos (opcional)</span>
              <textarea
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                rows={3}
                className="mt-1 w-full resize-none rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none placeholder:text-tinta/40"
                placeholder="Deixe uma mensagem carinhosa..."
              />
            </label>

            <Botao type="submit" disabled={status === "enviando"} className="w-full">
              {status === "enviando" ? "Enviando..." : "Confirmar"}
            </Botao>
            {status === "erro" && (
              <p className="text-center text-sm text-red-600">
                Não foi possível enviar. Tente novamente.
              </p>
            )}
          </form>
        )}
      </div>
    </Secao>
  );
}
