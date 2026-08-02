-- =====================================================================
--  Controle interno dos noivos: convite já enviado para a família?
--  enviado = false (padrão) | true (já enviei o convite)
--  Aditivo e seguro. Só usado no /admin.
-- =====================================================================

alter table public.convites
  add column if not exists enviado boolean not null default false;
