-- =====================================================================
--  Confirmação por código: convites + convidados + RPC
--  Aditivo e idempotente — seguro para rodar em produção.
--  O público NÃO acessa as tabelas direto; usa as funções RPC abaixo.
-- =====================================================================

-- ---------- Tabelas ----------
create table if not exists public.convites (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  rotulo text,                         -- ex.: "Família Silva"
  enviado boolean not null default false,  -- controle interno: convite já enviado?
  criado_em timestamptz not null default now()
);

create table if not exists public.convidados (
  id uuid primary key default gen_random_uuid(),
  convite_id uuid not null references public.convites(id) on delete cascade,
  nome text not null,
  confirmado boolean,                  -- null = pendente | true = vai | false = não vai
  respondido_em timestamptz,
  ordem int not null default 0,
  criado_em timestamptz not null default now()
);

create index if not exists idx_convidados_convite on public.convidados (convite_id);

-- ---------- RLS ----------
alter table public.convites enable row level security;
alter table public.convidados enable row level security;

-- Só admin (autenticado) acessa as tabelas diretamente. Público usa RPC.
drop policy if exists manage_convites_auth on public.convites;
create policy manage_convites_auth on public.convites
  for all to authenticated using (true) with check (true);

drop policy if exists manage_convidados_auth on public.convidados;
create policy manage_convidados_auth on public.convidados
  for all to authenticated using (true) with check (true);

-- ---------- RPC: buscar convite pelo código ----------
create or replace function public.buscar_convite(p_codigo text)
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'id', c.id,
    'codigo', c.codigo,
    'rotulo', c.rotulo,
    'convidados', coalesce((
      select jsonb_agg(
        jsonb_build_object('id', g.id, 'nome', g.nome, 'confirmado', g.confirmado)
        order by g.ordem, g.nome
      )
      from public.convidados g
      where g.convite_id = c.id
    ), '[]'::jsonb)
  )
  from public.convites c
  where upper(c.codigo) = upper(btrim(p_codigo))
  limit 1;
$$;

-- ---------- RPC: responder (atualiza os convidados do código) ----------
-- p_respostas = jsonb: [{ "id": "<uuid>", "confirmado": true|false }, ...]
create or replace function public.responder_convite(p_codigo text, p_respostas jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_convite_id uuid;
begin
  select id into v_convite_id
  from public.convites
  where upper(codigo) = upper(btrim(p_codigo))
  limit 1;

  if v_convite_id is null then
    raise exception 'Convite não encontrado';
  end if;

  update public.convidados g
     set confirmado = (r->>'confirmado')::boolean,
         respondido_em = now()
  from jsonb_array_elements(p_respostas) as r
  where g.id = (r->>'id')::uuid
    and g.convite_id = v_convite_id;   -- impede alterar convidados de outro código
end;
$$;

-- ---------- Permissões das funções ----------
revoke all on function public.buscar_convite(text) from public;
revoke all on function public.responder_convite(text, jsonb) from public;
grant execute on function public.buscar_convite(text) to anon, authenticated;
grant execute on function public.responder_convite(text, jsonb) to anon, authenticated;
