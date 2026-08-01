-- =====================================================================
--  Seed de EXEMPLO da lista de presentes (itens simples + cota livre).
--  Aplicar JUNTO com o deploy (o site em produção usa este mesmo banco).
--  Depois os noivos editam tudo pela aba "Lista de presentes" no /admin.
-- =====================================================================

delete from public.presentes;

-- ativo=true, valor_fixo=true por padrão; presenteado=false.
insert into public.presentes
  (titulo, descricao, emoji, valor_sugerido, categoria, valor_fixo, ordem) values

  -- Lua de mel ---------------------------------------------------------
  ('Cota Lua de Mel',   'Ajude o casal a viver uma lua de mel inesquecível ✈️', '✈️', 300.00, 'Lua de Mel', true, 1),
  ('Jantar Romântico',  'Um jantar especial à luz de velas durante a viagem',   '🍷', 150.00, 'Lua de Mel', true, 2),
  ('Passeio a Dois',    'Um passeio ao pôr do sol para os dois',                 '⛵', 120.00, 'Lua de Mel', true, 3),

  -- Casa nova ----------------------------------------------------------
  ('Jogo de Panelas',   'Para os primeiros jantares em casa',                    '🍳', 300.00, 'Casa Nova', true, 4),
  ('Cafeteira',         'Para os cafés da manhã do casal',                       '☕', 250.00, 'Casa Nova', true, 5),
  ('Aparelho de Jantar','Louças para receber os amigos',                         '🍽️', 350.00, 'Casa Nova', true, 6),
  ('Jogo de Cama Casal','Conforto para o novo lar',                              '🛏️', 180.00, 'Casa Nova', true, 7);

-- Cota livre: único item com valor escolhido pelo convidado.
insert into public.presentes
  (titulo, descricao, emoji, valor_sugerido, categoria, valor_fixo, ordem) values
  ('Cota Livre - Carinho', 'Contribua com o valor que quiser, do fundo do coração 💜', '💜', 100.00, 'Especial', false, 8);
