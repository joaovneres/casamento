-- =====================================================================
--  Telefone de contato do convite (grupo/família) — uso interno dos noivos.
--  Aditivo e idempotente — seguro para rodar em produção.
--  Fica em convites (um contato por grupo). Não é exposto no RPC público.
-- =====================================================================

alter table public.convites
  add column if not exists telefone text;
