-- =====================================================================
--  Migração ADITIVA: coluna "destaque" — controla quais presentes
--  aparecem na VITRINE da home (carrossel). A lista completa em
--  /presentes continua mostrando todos os presentes ativos.
--  Marcado no /admin. Default false (não destacado).
-- =====================================================================

alter table public.presentes
  add column if not exists destaque boolean not null default false;

-- Índice para a consulta da vitrine (ativos em destaque, por ordem).
create index if not exists idx_presentes_destaque
  on public.presentes (ativo, destaque, ordem);
