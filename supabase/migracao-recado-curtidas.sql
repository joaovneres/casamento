-- =====================================================================
--  Curtidas nos recados (likes):
--   Cada recado tem um contador `curtidas`. O público (anon) NÃO pode
--   dar UPDATE direto na tabela (RLS), então curtir/descurtir passa por
--   RPC security definer — mesmo padrão de convites.sql.
--   Só permite curtir recados aprovados e públicos (os que vão ao mural).
--  Aditivo e idempotente — seguro para rodar em produção.
-- =====================================================================

alter table public.recados
  add column if not exists curtidas int not null default 0;

-- Ordenar o mural por curtidas fica rápido (empate desempatado por data no app).
create index if not exists idx_recados_curtidas on public.recados (curtidas desc);

-- ---------- RPC: curtir (+1) — retorna o novo total ----------
create or replace function public.curtir_recado(p_id uuid)
returns int
language sql
security definer
set search_path = public
as $$
  update public.recados
     set curtidas = curtidas + 1
   where id = p_id and aprovado = true and publico = true
  returning curtidas;
$$;

-- ---------- RPC: descurtir (-1, nunca abaixo de 0) — retorna o novo total ----------
create or replace function public.descurtir_recado(p_id uuid)
returns int
language sql
security definer
set search_path = public
as $$
  update public.recados
     set curtidas = greatest(curtidas - 1, 0)
   where id = p_id and aprovado = true and publico = true
  returning curtidas;
$$;

grant execute on function public.curtir_recado(uuid)   to anon, authenticated;
grant execute on function public.descurtir_recado(uuid) to anon, authenticated;
