-- =====================================================================
--  Tipo do convidado (planejamento interno dos noivos)
--  Aditivo e idempotente — seguro para rodar em produção.
--  adulto  = pagante integral (padrão)
--  meia    = criança que paga meia
--  gratis  = criança não pagante
--  Só o /admin usa este campo; o RPC público (buscar_convite) não o expõe.
-- =====================================================================

alter table public.convidados
  add column if not exists tipo text not null default 'adulto';

-- Garante que só valores válidos entrem (recria a constraint de forma idempotente).
alter table public.convidados
  drop constraint if exists convidados_tipo_check;
alter table public.convidados
  add constraint convidados_tipo_check
  check (tipo in ('adulto', 'meia', 'gratis'));
