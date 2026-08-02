import { supabase } from "@/lib/supabaseClient";
import type { Presente, PresenteRecebido } from "@/lib/types";

// ---------- Público ----------
export async function listarPresentesAtivos(): Promise<Presente[]> {
  const { data } = await supabase
    .from("presentes")
    .select("*")
    .eq("ativo", true)
    .order("ordem", { ascending: true });
  return (data as Presente[]) ?? [];
}

export async function registrarPresente(entrada: {
  presente_id: string;
  presente_titulo: string;
  nome_convidado: string;
  valor: number;
  mensagem: string | null;
}) {
  return supabase.from("presentes_recebidos").insert(entrada);
}

// ---------- Admin ----------
export async function listarPresentes(): Promise<Presente[]> {
  const { data } = await supabase
    .from("presentes")
    .select("*")
    .order("ordem", { ascending: true });
  return (data as Presente[]) ?? [];
}

export async function criarPresente(p: Partial<Presente>) {
  return supabase.from("presentes").insert(p);
}

export async function atualizarPresente(id: string, campos: Partial<Presente>) {
  return supabase.from("presentes").update(campos).eq("id", id);
}

export async function excluirPresente(id: string) {
  return supabase.from("presentes").delete().eq("id", id);
}

export async function listarPresentesRecebidos(): Promise<PresenteRecebido[]> {
  const { data } = await supabase
    .from("presentes_recebidos")
    .select("*")
    .eq("arquivado", false)
    .order("criado_em", { ascending: false });
  return (data as PresenteRecebido[]) ?? [];
}

export async function listarRecebidosArquivados(): Promise<PresenteRecebido[]> {
  const { data } = await supabase
    .from("presentes_recebidos")
    .select("*")
    .eq("arquivado", true)
    .order("criado_em", { ascending: false });
  return (data as PresenteRecebido[]) ?? [];
}

// "Não recebido" (soft delete) / restaurar — não apaga da base.
export async function arquivarRecebido(id: string, arquivado: boolean) {
  return supabase.from("presentes_recebidos").update({ arquivado }).eq("id", id);
}

// Marca o recebimento como conferido e reflete no presente (item de valor fixo).
// TODO: substituir por confirmação automática via integração de pagamento PIX (webhook).
export async function conferirRecebido(pr: PresenteRecebido, conferido: boolean) {
  await supabase.from("presentes_recebidos").update({ conferido }).eq("id", pr.id);
  if (pr.presente_id) {
    await supabase
      .from("presentes")
      .update({ presenteado: conferido })
      .eq("id", pr.presente_id)
      .eq("valor_fixo", true);
  }
}
