-- =====================================================================
--  Migração ADITIVA: índice para paginação da lista de presentes.
--  Com a lista grande (200+ itens), a página /presentes carrega por
--  páginas via range() do Supabase, sempre ordenado por (ativo, ordem).
--  Este índice cobre exatamente esse filtro+ordenação.
-- =====================================================================

create index if not exists idx_presentes_ativo_ordem
  on public.presentes (ativo, ordem);
