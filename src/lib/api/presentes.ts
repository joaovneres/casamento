import { supabase } from "@/lib/supabaseClient";
import type { Presente, PresenteRecebido } from "@/lib/types";

// Tamanho padrão de página da lista pública de presentes.
export const PRESENTES_POR_PAGINA = 12;

// Ordenações disponíveis na lista pública.
export type OrdenacaoPresentes = "mistura" | "menor" | "maior";

// ---------- Público ----------
export async function listarPresentesAtivos(): Promise<Presente[]> {
  const { data } = await supabase
    .from("presentes")
    .select("*")
    .eq("ativo", true)
    .order("ordem", { ascending: true });
  return (data as Presente[]) ?? [];
}

// Leitura paginada (página 0-based) via range() do Supabase — a lista tem
// centenas de itens, então a página /presentes carrega aos poucos.
// `ordenacao`: "mistura" (ordem embaralhada do seed), "menor"/"maior" preço.
// `reservadosPrimeiraPagina`: vagas ocupadas por cards fixos (ex.: a cota livre
//   fixada no início da grade) — a 1ª página busca esse tanto a menos para que
//   o total exibido feche em linhas pares (múltiplos de `porPagina`), sem
//   sobrar um card solto na grade de 2/4 colunas.
// Retorna o total (count exato) para o front saber quando parar.
export async function listarPresentesAtivosPagina(
  pagina: number,
  porPagina: number = PRESENTES_POR_PAGINA,
  ordenacao: OrdenacaoPresentes = "mistura",
  reservadosPrimeiraPagina = 0,
): Promise<{ itens: Presente[]; total: number }> {
  // A 1ª página cede `reservados` vagas aos cards fixos; as seguintes voltam ao
  // tamanho cheio, mantendo os offsets contínuos (sem pular nem repetir itens).
  const primeira = Math.max(1, porPagina - reservadosPrimeiraPagina);
  const de = pagina === 0 ? 0 : primeira + (pagina - 1) * porPagina;
  const qtd = pagina === 0 ? primeira : porPagina;
  const ate = de + qtd - 1;
  // valor_fixo=true: a cota livre (valor_fixo=false) não entra na grade paginada
  // porque é sempre fixada como card ao final da lista (ver ListaPresentes).
  let consulta = supabase
    .from("presentes")
    .select("*", { count: "exact" })
    .eq("ativo", true)
    .eq("valor_fixo", true);

  if (ordenacao === "menor") {
    consulta = consulta.order("valor_sugerido", { ascending: true });
  } else if (ordenacao === "maior") {
    consulta = consulta.order("valor_sugerido", { ascending: false });
  }
  // "ordem" sempre entra como critério final (desempate estável).
  consulta = consulta.order("ordem", { ascending: true }).range(de, ate);

  const { data, count } = await consulta;
  return { itens: (data as Presente[]) ?? [], total: count ?? 0 };
}

// Vitrine da home: os presentes marcados como "destaque" no /admin + a cota livre.
// Se nenhum estiver em destaque, cai nos primeiros por ordem (nunca fica vazia).
// Evita puxar a lista inteira (centenas de itens) só para o carrossel.
export async function listarPresentesPreview(
  limiteFallback = 3,
): Promise<{ preview: Presente[]; cotaLivre: Presente | null }> {
  const [{ data: destaques }, { data: livres }] = await Promise.all([
    supabase
      .from("presentes")
      .select("*")
      .eq("ativo", true)
      .eq("valor_fixo", true)
      .eq("destaque", true)
      .order("ordem", { ascending: true }),
    supabase
      .from("presentes")
      .select("*")
      .eq("ativo", true)
      .eq("valor_fixo", false)
      .order("ordem", { ascending: true })
      .limit(1),
  ]);

  let preview = (destaques as Presente[]) ?? [];
  if (preview.length === 0) {
    const { data } = await supabase
      .from("presentes")
      .select("*")
      .eq("ativo", true)
      .eq("valor_fixo", true)
      .order("ordem", { ascending: true })
      .limit(limiteFallback);
    preview = (data as Presente[]) ?? [];
  }

  return {
    preview,
    cotaLivre: ((livres as Presente[]) ?? [])[0] ?? null,
  };
}

// Busca a cota livre (valor_fixo=false) para fixar o card de "valor livre" ao
// final da lista completa. Retorna null se não houver item de valor livre.
export async function buscarCotaLivre(): Promise<Presente | null> {
  const { data } = await supabase
    .from("presentes")
    .select("*")
    .eq("ativo", true)
    .eq("valor_fixo", false)
    .order("ordem", { ascending: true })
    .limit(1);
  return ((data as Presente[]) ?? [])[0] ?? null;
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
