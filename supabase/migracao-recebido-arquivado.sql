-- =====================================================================
--  "Não recebido": esconde um presente registrado da visualização do admin
--  SEM apagar da base (soft delete).
--  arquivado = false (padrão, aparece) | true (some da lista, mas continua no banco)
--  Aditivo e seguro.
-- =====================================================================

alter table public.presentes_recebidos
  add column if not exists arquivado boolean not null default false;
