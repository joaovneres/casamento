# Casamento Geovana & João — instruções do projeto

Site de casamento: RSVP por código, lista de presentes via PIX direto, mural de
recados e painel `/admin` dos noivos. **Next.js 16 (App Router) + React 19 +
Tailwind v4 + Supabase + Vercel.** Idioma do produto e do código (nomes,
comentários, commits): **português**.

## Regras que NÃO se quebram

1. **`git push` é feito SÓ pelo dono do repositório (o usuário), ou quando ele
   pedir explicitamente.** Pode `git commit` à vontade (quando fizer sentido
   fechar uma unidade de trabalho), mas **nunca dê push por conta própria** —
   nem depois de "está pronto", nem para "validar o deploy". O fluxo é: eu
   commito → o usuário valida local → o usuário pede o push (ou empurra ele
   mesmo). Empurrar dispara deploy em produção; a decisão é dele.
2. **Nunca versionar `secrets/`** nem valores de `.env.local`. Chaves ficam em
   `secrets/tokens.env` (gitignored).
3. **Sem emojis nos arquivos de código/texto do site** — o ambiente os remove e
   quebra edições. Use os ícones SVG de `src/components/ui/icons.tsx`.
4. **Não rodar SQL destrutivo** (DELETE/DROP/TRUNCATE) no banco sem OK explícito.
   O banco Supabase é compartilhado entre dev e produção. `limpar-dados.sql` e
   `seed-exemplos.sql` só rodam no lançamento, com autorização.

## Como trabalhar aqui

- Antes de mexer em front, siga a skill **`casamento-frontend`**.
- Antes de mexer em dados / Supabase / SQL, siga a skill **`casamento-supabase`**.
- Para commit, deploy e git, siga a skill **`casamento-deploy`**.
- Rode `npm run build` antes de considerar uma tarefa de código concluída.
- Ao fechar tarefas do `Todo.md`, marque `[x]`.

## Mapa rápido

```
src/app/            rotas (page.tsx, admin/, presentes/, recados/, globals.css=tema)
src/components/     por escopo: ui, layout, sections, presentes, recados, rsvp, admin
src/lib/            api/ (acesso a dados), site.ts (conteúdo), pix.ts, types.ts, supabaseClient.ts
src/hooks/          useFetch, useCurtida
supabase/           schema.sql + migracao-*.sql + seeds
scripts/            run-sql.mjs, shot.mjs (não vão pro deploy)
```
