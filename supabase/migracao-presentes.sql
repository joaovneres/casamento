-- =====================================================================
--  Migração: partes de presente, valor fixo e "presenteado"
--  Aditiva e idempotente — segura para rodar em produção.
-- =====================================================================

alter table public.presentes
  add column if not exists grupo text,
  add column if not exists valor_fixo boolean not null default true,
  add column if not exists presenteado boolean not null default false;

-- A "Cota Livre" é o único item com valor escolhido pelo convidado.
update public.presentes
  set valor_fixo = false
  where categoria = 'Especial' or titulo ilike '%cota livre%';

-- Índice para ordenar/agrupar partes de um mesmo presente.
create index if not exists idx_presentes_grupo on public.presentes (grupo, ordem);
