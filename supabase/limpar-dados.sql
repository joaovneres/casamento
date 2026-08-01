-- =====================================================================
--  RESET de dados para produção (mantém a estrutura).
--  RODAR NO LANÇAMENTO — apaga TODOS os dados de teste/mock.
--  Ordem respeita as FKs.
-- =====================================================================

delete from public.presentes_recebidos;
delete from public.recados;
delete from public.convidados;
delete from public.convites;
delete from public.presentes;

-- confirmacoes foi substituída pela confirmação por código (convites/convidados).
drop table if exists public.confirmacoes cascade;
