-- =====================================================================
--  Schema do site de casamento Geovana & João
--  Tabelas: recados, presentes, presentes_recebidos
--  A confirmação de presença (convites/convidados + RPC) está em convites.sql.
-- =====================================================================

-- ---------- Tabelas ----------
create table if not exists public.recados (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  mensagem text not null,
  aprovado boolean not null default false,
  publico boolean not null default true,   -- false = só para os noivos (não vai ao mural)
  curtidas int not null default 0,         -- likes do público (via RPC; ordena o mural)
  criado_em timestamptz not null default now()
);

create table if not exists public.configuracoes (
  chave text primary key,          -- ex.: 'curtidas_visiveis'
  valor jsonb not null,            -- ex.: true / false
  atualizado_em timestamptz not null default now()
);

create table if not exists public.presentes (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descricao text,
  imagem_url text,
  valor_sugerido numeric(10,2) not null default 0,
  categoria text,
  ordem int not null default 0,
  ativo boolean not null default true,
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
  arquivado boolean not null default false,   -- "não recebido": some da lista, mas fica na base
  criado_em timestamptz not null default now()
);

-- ---------- RLS ----------
alter table public.recados enable row level security;
alter table public.configuracoes enable row level security;
alter table public.presentes enable row level security;
alter table public.presentes_recebidos enable row level security;

-- configuracoes: todos leem; só admin escreve
drop policy if exists select_config_todos on public.configuracoes;
create policy select_config_todos on public.configuracoes
  for select to anon, authenticated using (true);
drop policy if exists manage_config_auth on public.configuracoes;
create policy manage_config_auth on public.configuracoes
  for all to authenticated using (true) with check (true);

-- recados: qualquer um envia; público lê os aprovados; admin lê/edita todos
drop policy if exists insert_recado_public on public.recados;
create policy insert_recado_public on public.recados
  for insert to anon, authenticated with check (true);
drop policy if exists select_recado_aprovado on public.recados;
create policy select_recado_aprovado on public.recados
  for select to anon using (aprovado = true and publico = true);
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

-- Sem seed de dados aqui — a estrutura fica separada dos dados.
-- Confirmação por código: ver convites.sql. Reset de dados: ver limpar-dados.sql.
-- Presentes de exemplo (opcional): ver seed-exemplos.sql.
