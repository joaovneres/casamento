-- =====================================================================
--  Seed de EXEMPLO da lista de presentes (com item dividido em partes).
--  Aplicar JUNTO com o deploy do código novo (o site em produção usa
--  este mesmo banco). Depois os noivos editam tudo pela aba
--  "Lista de presentes" no /admin.
-- =====================================================================

delete from public.presentes;

-- ativo=true, valor_fixo=true por padrão; presenteado=false.
insert into public.presentes
  (titulo, descricao, emoji, valor_sugerido, categoria, grupo, valor_fixo, ordem) values

  -- Lua de mel ---------------------------------------------------------
  ('Cota Lua de Mel',   'Ajude o casal a viver uma lua de mel inesquecível ✈️', '✈️', 300.00, 'Lua de Mel', null, true, 1),
  ('Jantar Romântico',  'Um jantar especial à luz de velas durante a viagem',   '🍷', 150.00, 'Lua de Mel', null, true, 2),
  ('Passeio a Dois',    'Um passeio ao pôr do sol para os dois',                 '⛵', 120.00, 'Lua de Mel', null, true, 3),

  -- Casa nova ----------------------------------------------------------
  ('Jogo de Panelas',   'Para os primeiros jantares em casa',                    '🍳', 300.00, 'Casa Nova', null, true, 4),
  ('Aparelho de Jantar','Louças para receber os amigos',                         '🍽️', 350.00, 'Casa Nova', null, true, 5),
  ('Jogo de Cama Casal','Conforto para o novo lar',                              '🛏️', 180.00, 'Casa Nova', null, true, 6),

  -- Presente CARO dividido em PARTES (mesmo "grupo") -------------------
  ('Corpo da Cafeteira',     'A estrutura principal da máquina',        '☕', 150.00, 'Casa Nova', 'Cafeteira Expresso', true, 7),
  ('Moedor de Grãos',        'Para um café sempre fresquinho',          '☕', 120.00, 'Casa Nova', 'Cafeteira Expresso', true, 8),
  ('Vaporizador de Leite',   'Para cappuccinos cremosos',               '☕', 100.00, 'Casa Nova', 'Cafeteira Expresso', true, 9),
  ('Kit de Cápsulas',        'O estoque inicial de café do casal',      '☕',  80.00, 'Casa Nova', 'Cafeteira Expresso', true, 10);

-- Cota livre: único item com valor escolhido pelo convidado.
insert into public.presentes
  (titulo, descricao, emoji, valor_sugerido, categoria, grupo, valor_fixo, ordem) values
  ('Cota Livre - Carinho', 'Contribua com o valor que quiser, do fundo do coração 💜', '💜', 100.00, 'Especial', null, false, 11);
