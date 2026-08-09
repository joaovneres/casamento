-- migracao-remove-descricao.sql
-- Remove a descricao dos presentes (a coluna continua existindo).
-- Regra de produto: presentes nao tem mais descricao no site nem no banco.
-- Apenas o item de VALOR LIVRE (valor_fixo=false) mantem um texto, que passa a
-- ser a explicacao exibida ao abrir o card de valor livre (ver PixModal).

update public.presentes
  set descricao = null
  where valor_fixo is true;

update public.presentes
  set descricao = 'Não achou um presente com a sua cara? Contribua com o valor que quiser, do fundo do coração — toda quantia é uma bênção para começarmos a nossa história a dois.'
  where valor_fixo is false;
