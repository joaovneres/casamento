import { supabase } from "@/lib/supabaseClient";

// Configurações do site (chave/valor). Ver supabase/migracao-configuracoes.sql.
const CHAVE_CURTIDAS = "curtidas_visiveis";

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

// ---------- Admin ----------
export async function definirCurtidasVisiveis(visivel: boolean) {
  return supabase
    .from("configuracoes")
    .upsert({ chave: CHAVE_CURTIDAS, valor: visivel, atualizado_em: new Date().toISOString() });
}
