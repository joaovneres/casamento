-- =====================================================================
--  Remove colunas não usadas de presentes:
--   - emoji: presente agora usa imagem_url (ou ícone padrão)
--   - grupo: recurso de "partes" foi removido (presente único ou cota livre)
-- =====================================================================

alter table public.presentes
  drop column if exists emoji,
  drop column if exists grupo;
