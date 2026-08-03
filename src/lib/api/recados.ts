import { supabase } from "@/lib/supabaseClient";
import type { Recado } from "@/lib/types";

// ---------- Público ----------
export async function listarRecadosAprovados(): Promise<Recado[]> {
  const { data } = await supabase
    .from("recados")
    .select("*")
    .eq("aprovado", true)
    .eq("publico", true)
    // Mais curtidos primeiro; empate desempata pelo mais recente.
    .order("curtidas", { ascending: false })
    .order("criado_em", { ascending: false });
  return (data as Recado[]) ?? [];
}

export async function enviarRecado(nome: string, mensagem: string, publico: boolean) {
  return supabase
    .from("recados")
    .insert({ nome: nome.trim(), mensagem: mensagem.trim(), publico });
}

// Curtir / descurtir via RPC (o público não pode dar UPDATE direto — ver migracao-recado-curtidas.sql).
// Retorna { data: novoTotal, error }.
export async function curtirRecado(id: string) {
  return supabase.rpc("curtir_recado", { p_id: id });
}

export async function descurtirRecado(id: string) {
  return supabase.rpc("descurtir_recado", { p_id: id });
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

// Admin ajusta o total de curtidas de um recado (nunca abaixo de 0).
export async function definirCurtidasRecado(id: string, curtidas: number) {
  return supabase.from("recados").update({ curtidas: Math.max(curtidas, 0) }).eq("id", id);
}
