"use client";
import { useState } from "react";
import { enviarRecado } from "@/lib/api/recados";
import { Botao } from "@/components/ui";

export function FormRecado({ onEnviado }: { onEnviado?: () => void }) {
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [publico, setPublico] = useState(true);
  const [status, setStatus] = useState<"idle" | "enviando" | "ok" | "erro">("idle");
  const [enviadoPublico, setEnviadoPublico] = useState(true);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim() || !mensagem.trim()) return;
    setStatus("enviando");
    const { error } = await enviarRecado(nome, mensagem, publico);
    if (error) {
      setStatus("erro");
    } else {
      setEnviadoPublico(publico);
      setStatus("ok");
      setNome("");
      setMensagem("");
      onEnviado?.();
    }
  }

  return (
    <form
      onSubmit={enviar}
      className="mx-auto mt-10 max-w-lg space-y-3 rounded-3xl border border-lavanda/25 bg-white/70 p-6 shadow-sm"
    >
      <input
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Seu nome"
        className="w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none placeholder:text-tinta/40"
      />
      <textarea
        value={mensagem}
        onChange={(e) => setMensagem(e.target.value)}
        rows={3}
        placeholder="Escreva uma mensagem para Geovana & João..."
        className="w-full resize-none rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none placeholder:text-tinta/40"
      />

      {/* escolha: público (mural) ou privado (só para os noivos) */}
      <div>
        <span className="eyebrow text-[10px] text-tinta/60">Quem pode ver seu recado?</span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[
            { v: true, l: "No mural (público)" },
            { v: false, l: "Só para os noivos" },
          ].map((o) => (
            <button
              type="button"
              key={String(o.v)}
              onClick={() => setPublico(o.v)}
              className={`rounded-xl border px-3 py-2.5 font-[family-name:var(--font-corpo)] text-sm transition ${
                publico === o.v
                  ? "border-ameixa bg-lavanda-suave text-ameixa"
                  : "border-lavanda/40 bg-white text-tinta/60 hover:bg-lavanda-suave"
              }`}
            >
              {o.l}
            </button>
          ))}
        </div>
        <p className="mt-1.5 font-[family-name:var(--font-corpo)] text-sm text-tinta/50">
          {publico
            ? "Aparece no mural para todos, após aprovação dos noivos."
            : "Só os noivos vão ver — não aparece no mural."}
        </p>
      </div>

      <Botao type="submit" disabled={status === "enviando"} className="w-full">
        {status === "enviando" ? "Enviando..." : "Enviar recado"}
      </Botao>
      {status === "ok" && (
        <p className="text-center font-[family-name:var(--font-corpo)] text-base text-salvia-escuro">
          {enviadoPublico
            ? "Recado enviado! Ele aparecerá no mural após aprovação dos noivos."
            : "Recado enviado com carinho, direto para os noivos."}
        </p>
      )}
      {status === "erro" && (
        <p className="text-center text-sm text-red-600">Não foi possível enviar. Tente novamente.</p>
      )}
    </form>
  );
}
