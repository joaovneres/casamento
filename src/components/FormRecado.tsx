"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Botao } from "./ui";

export function FormRecado({ onEnviado }: { onEnviado?: () => void }) {
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState<"idle" | "enviando" | "ok" | "erro">("idle");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim() || !mensagem.trim()) return;
    setStatus("enviando");
    const { error } = await supabase
      .from("recados")
      .insert({ nome: nome.trim(), mensagem: mensagem.trim() });
    if (error) {
      setStatus("erro");
    } else {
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
      <Botao type="submit" disabled={status === "enviando"} className="w-full">
        {status === "enviando" ? "Enviando..." : "Enviar recado"}
      </Botao>
      {status === "ok" && (
        <p className="text-center font-[family-name:var(--font-corpo)] text-base text-salvia-escuro">
          Recado enviado! Ele aparecerá no mural após aprovação dos noivos. 💜
        </p>
      )}
      {status === "erro" && (
        <p className="text-center text-sm text-red-600">Não foi possível enviar. Tente novamente.</p>
      )}
    </form>
  );
}
