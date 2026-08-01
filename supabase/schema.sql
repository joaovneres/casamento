-- =====================================================================
--  Schema do site de casamento Geovana & João
--  Tabelas: confirmacoes, recados, presentes, presentes_recebidos
-- =====================================================================

-- ---------- Tabelas ----------
create table if not exists public.confirmacoes (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  vai_comparecer boolean not null default true,
  qtd_acompanhantes int not null default 0,
  mensagem text,
  criado_em timestamptz not null default now()
);

create table if not exists public.recados (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  mensagem text not null,
  aprovado boolean not null default false,
  criado_em timestamptz not null default now()
);

create table if not exists public.presentes (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descricao text,
  emoji text,
  imagem_url text,
  valor_sugerido numeric(10,2) not null default 0,
  categoria text,
  ordem int not null default 0,
  ativo boolean not null default true,
  grupo text,                                    -- agrupa "partes" de um presente caro
  valor_fixo boolean not null default true,      -- false = cota livre (convidado escolhe o valor)
  presenteado boolean not null default false     -- simbólico: item já presenteado
);

create table if not exists public.presentes_recebidos (
  id uuid primary key default gen_random_uuid(),
  presente_id uuid references public.presentes(id) on delete set null,
  presente_titulo text,
  nome_convidado text not null,
  valor numeric(10,2) not null default 0,
  mensagem text,
  conferido boolean not null default false,
  criado_em timestamptz not null default now()
);

-- ---------- RLS ----------
alter table public.confirmacoes enable row level security;
alter table public.recados enable row level security;
alter table public.presentes enable row level security;
alter table public.presentes_recebidos enable row level security;

-- confirmacoes: qualquer um confirma; só admin (autenticado) lê
drop policy if exists insert_conf_public on public.confirmacoes;
create policy insert_conf_public on public.confirmacoes
  for insert to anon, authenticated with check (true);
drop policy if exists select_conf_auth on public.confirmacoes;
create policy select_conf_auth on public.confirmacoes
  for select to authenticated using (true);

-- recados: qualquer um envia; público lê os aprovados; admin lê/edita todos
drop policy if exists insert_recado_public on public.recados;
create policy insert_recado_public on public.recados
  for insert to anon, authenticated with check (true);
drop policy if exists select_recado_aprovado on public.recados;
create policy select_recado_aprovado on public.recados
  for select to anon using (aprovado = true);
drop policy if exists select_recado_auth on public.recados;
create policy select_recado_auth on public.recados
  for select to authenticated using (true);
drop policy if exists update_recado_auth on public.recados;
create policy update_recado_auth on public.recados
  for update to authenticated using (true) with check (true);
drop policy if exists delete_recado_auth on public.recados;
create policy delete_recado_auth on public.recados
  for delete to authenticated using (true);

-- presentes: público lê os ativos; admin gerencia
drop policy if exists select_presentes_public on public.presentes;
create policy select_presentes_public on public.presentes
  for select to anon using (ativo = true);
drop policy if exists select_presentes_auth on public.presentes;
create policy select_presentes_auth on public.presentes
  for select to authenticated using (true);
drop policy if exists manage_presentes_auth on public.presentes;
create policy manage_presentes_auth on public.presentes
  for all to authenticated using (true) with check (true);

-- presentes_recebidos: qualquer um registra; só admin lê/edita
drop policy if exists insert_pr_public on public.presentes_recebidos;
create policy insert_pr_public on public.presentes_recebidos
  for insert to anon, authenticated with check (true);
drop policy if exists select_pr_auth on public.presentes_recebidos;
create policy select_pr_auth on public.presentes_recebidos
  for select to authenticated using (true);
drop policy if exists update_pr_auth on public.presentes_recebidos;
create policy update_pr_auth on public.presentes_recebidos
  for update to authenticated using (true) with check (true);

-- ---------- Seed de presentes (MOCK) ----------
delete from public.presentes;
insert into public.presentes (titulo, descricao, emoji, valor_sugerido, categoria, ordem) values
  ('Cota Lua de Mel', 'Ajude o casal a viver uma lua de mel inesquecível ✈️', '✈️', 200.00, 'Lua de Mel', 1),
  ('Jantar Romântico', 'Um jantar especial à luz de velas durante a viagem', '🍷', 150.00, 'Lua de Mel', 2),
  ('Passeio de Barco', 'Um passeio ao pôr do sol para os dois', '⛵', 120.00, 'Lua de Mel', 3),
  ('Jogo de Panelas', 'Para os primeiros jantares em casa', '🍳', 300.00, 'Casa Nova', 4),
  ('Cafeteira', 'Para os cafés da manhã do casal', '☕', 250.00, 'Casa Nova', 5),
  ('Jogo de Cama Casal', 'Conforto para o novo lar', '🛏️', 180.00, 'Casa Nova', 6),
  ('Aparelho de Jantar', 'Louças para receber os amigos', '🍽️', 350.00, 'Casa Nova', 7),
  ('Cota Livre - Carinho', 'Contribua com o valor que quiser, do fundo do coração 💜', '💜', 100.00, 'Especial', 8);

-- A cota livre é o único item com valor escolhido pelo convidado.
update public.presentes set valor_fixo = false where categoria = 'Especial';
