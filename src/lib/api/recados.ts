import { supabase } from "@/lib/supabaseClient";
import type { Recado } from "@/lib/types";

// ---------- Público ----------
export async function listarRecadosAprovados(): Promise<Recado[]> {
  const { data } = await supabase
    .from("recados")
    .select("*")
    .eq("aprovado", true)
    .eq("publico", true)
    .order("criado_em", { ascending: false });
  return (data as Recado[]) ?? [];
}

export async function enviarRecado(nome: string, mensagem: string, publico: boolean) {
  return supabase
    .from("recados")
    .insert({ nome: nome.trim(), mensagem: mensagem.trim(), publico });
}

// ---------- Admin ----------
export async function listarRecados(): Promise<Recado[]> {
  const { data } = await supabase
    .from("recados")
    .select("*")
    .order("criado_em", { ascending: false });
  return (data as Recado[]) ?? [];
}

export async function aprovarRecado(id: string, aprovado: boolean) {
  return supabase.from("recados").update({ aprovado }).eq("id", id);
}
