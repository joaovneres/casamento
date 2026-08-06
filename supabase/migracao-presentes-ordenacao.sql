-- =====================================================================
--  Migração ADITIVA: índice para ordenar a lista de presentes por valor.
--  A página /presentes permite ordenar por menor/maior preço (server-side,
--  via order()+range()). Este índice cobre esse filtro+ordenação.
-- =====================================================================

create index if not exists idx_presentes_ativo_valor
  on public.presentes (ativo, valor_sugerido);
