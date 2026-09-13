import { supabase } from "@/lib/supabaseClient";
import type { Convite, Convidado, TipoConvidado } from "@/lib/types";

// ---------- Público (via RPC — não expõe as tabelas) ----------
export async function buscarConvite(codigo: string): Promise<Convite | null> {
  const { data, error } = await supabase.rpc("buscar_convite", {
    p_codigo: codigo.trim(),
  });
  if (error) throw error;
  return (data as Convite) ?? null;
}

export async function responderConvite(
  codigo: string,
  respostas: { id: string; confirmado: boolean | null }[],
) {
  const { error } = await supabase.rpc("responder_convite", {
    p_codigo: codigo.trim(),
    p_respostas: respostas,
  });
  if (error) throw error;
}

// ---------- Admin (acesso direto às tabelas) ----------
export async function listarConvites(): Promise<Convite[]> {
  const { data } = await supabase
    .from("convites")
    .select("id, codigo, rotulo, telefone, enviado, criado_em, convidados(id, nome, confirmado, tipo, respondido_em, ordem)")
    .order("criado_em", { ascending: false });
  const convites = (data as Convite[]) ?? [];
  // ordena convidados por ordem/nome
  for (const c of convites) {
    c.convidados?.sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0) || a.nome.localeCompare(b.nome));
  }
  return convites;
}

// Gera um código curto e legível (sem caracteres ambíguos).
export function gerarCodigo(tamanho = 6): string {
  const alfabeto = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let c = "";
  for (let i = 0; i < tamanho; i++) {
    c += alfabeto[Math.floor(Math.random() * alfabeto.length)];
  }
  return c;
}

export async function criarConvite(rotulo: string, codigo: string) {
  return supabase.from("convites").insert({ rotulo: rotulo.trim() || null, codigo });
}

export async function excluirConvite(id: string) {
  return supabase.from("convites").delete().eq("id", id);
}

export async function marcarConviteEnviado(id: string, enviado: boolean) {
  return supabase.from("convites").update({ enviado }).eq("id", id);
}

export async function atualizarConvite(id: string, campos: Partial<Convite>) {
  return supabase.from("convites").update(campos).eq("id", id);
}

export async function adicionarConvidado(
  convite_id: string,
  nome: string,
  ordem: number,
  tipo: TipoConvidado = "adulto",
) {
  return supabase.from("convidados").insert({ convite_id, nome: nome.trim(), ordem, tipo });
}

export async function atualizarConvidado(id: string, campos: Partial<Convidado>) {
  return supabase.from("convidados").update(campos).eq("id", id);
}

export async function excluirConvidado(id: string) {
  return supabase.from("convidados").delete().eq("id", id);
}
