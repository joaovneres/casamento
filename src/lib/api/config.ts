import { supabase } from "@/lib/supabaseClient";

// Configurações do site (chave/valor). Ver supabase/migracao-configuracoes.sql.
const CHAVE_CURTIDAS = "curtidas_visiveis";
const CHAVE_MSG_CONVITE = "mensagem_convite";

// ---------- Público ----------
// Se as curtidas devem aparecer no mural. Ausência/erro = visível (default).
export async function curtidasVisiveis(): Promise<boolean> {
  const { data } = await supabase
    .from("configuracoes")
    .select("valor")
    .eq("chave", CHAVE_CURTIDAS)
    .maybeSingle();
  return data?.valor !== false;
}

// Template da mensagem de convite (com placeholders). null = usar o padrão.
export async function mensagemConvite(): Promise<string | null> {
  const { data } = await supabase
    .from("configuracoes")
    .select("valor")
    .eq("chave", CHAVE_MSG_CONVITE)
    .maybeSingle();
  return typeof data?.valor === "string" ? data.valor : null;
}

// ---------- Admin ----------
export async function definirCurtidasVisiveis(visivel: boolean) {
  return supabase
    .from("configuracoes")
    .upsert({ chave: CHAVE_CURTIDAS, valor: visivel, atualizado_em: new Date().toISOString() });
}

export async function definirMensagemConvite(texto: string) {
  return supabase
    .from("configuracoes")
    .upsert({ chave: CHAVE_MSG_CONVITE, valor: texto, atualizado_em: new Date().toISOString() });
}
