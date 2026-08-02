-- =====================================================================
--  Recado público x privado:
--   publico = true  → aparece no mural (após aprovação dos noivos)
--   publico = false → só os noivos veem (no /admin), nunca no mural
--  Aditivo e seguro (recados atuais viram publico=true).
-- =====================================================================

alter table public.recados
  add column if not exists publico boolean not null default true;

-- Público só lê recados aprovados E públicos (privados nunca vazam para o mural).
drop policy if exists select_recado_aprovado on public.recados;
create policy select_recado_aprovado on public.recados
  for select to anon using (aprovado = true and publico = true);
