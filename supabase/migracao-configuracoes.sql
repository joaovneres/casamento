-- =====================================================================
--  Configurações do site (chave/valor). Um lugar simples para flags que
--  os noivos ligam/desligam no /admin e o público apenas lê.
--   Ex.: 'curtidas_visiveis' = liga/desliga o coração de curtir no mural.
--  Público (anon) só LÊ; escrita é só do admin (authenticated).
--  Aditiva e idempotente — segura para rodar em produção.
-- =====================================================================

create table if not exists public.configuracoes (
  chave text primary key,
  valor jsonb not null,
  atualizado_em timestamptz not null default now()
);

alter table public.configuracoes enable row level security;

-- Todos leem as configurações (o site precisa saber, ex.: se mostra curtidas).
drop policy if exists select_config_todos on public.configuracoes;
create policy select_config_todos on public.configuracoes
  for select to anon, authenticated using (true);

-- Só o admin escreve.
drop policy if exists manage_config_auth on public.configuracoes;
create policy manage_config_auth on public.configuracoes
  for all to authenticated using (true) with check (true);

-- Curtidas visíveis no site (default: ligado). Não sobrescreve se já existir.
insert into public.configuracoes (chave, valor)
values ('curtidas_visiveis', 'true'::jsonb)
on conflict (chave) do nothing;
