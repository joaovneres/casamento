# Casamento Geovana & João 

Site de casamento com confirmação de presença (RSVP), lista de presentes via PIX
direto, mural de recados e painel de administração para os noivos.

🔗 **Produção:** https://casamento-geovana-joao.vercel.app
🔐 **Admin:** `/admin`

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack) + **React 19**
- **Tailwind CSS v4** (tema via `@theme` em `src/app/globals.css`)
- **Supabase** — Postgres + Auth (login do admin) + RLS
- **Vercel** — hospedagem
- **PIX direto** — sem taxa; conferência manual no painel

## Estrutura

```
src/
  app/            # Rotas (App Router)
    page.tsx      # Home (site público)
    admin/        # Painel dos noivos (protegido)
    layout.tsx    # Fontes + metadata
    globals.css   # Tema de cores (Paleta 1) e estilos base
  components/      # Componentes de UI (Hero, Rsvp, Presentes, PixModal, ...)
  lib/            # site.ts (dados), pix.ts (BR Code), supabaseClient, types
  assets/
    identidade/   # Material de design do Canva (não usado em runtime)
supabase/
  schema.sql      # Tabelas + RLS + seed de presentes
scripts/          # Utilitários (rodar SQL, screenshots) — não vão pro deploy
secrets/          # Tokens e chaves (gitignored — NUNCA versionar)
```

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:3000
```

Requer um arquivo `.env.local` com as variáveis `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_PIX_KEY`, `NEXT_PUBLIC_PIX_NOME` e
`NEXT_PUBLIC_PIX_CIDADE`. Os valores estão em `secrets/tokens.env`.

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build de produção |
| `npm run lint` | ESLint |
| `node scripts/run-sql.mjs <arquivo.sql>` | Roda SQL no Supabase (Management API) |

## Deploy

```bash
vercel deploy --prod --yes --token <VERCEL_TOKEN de secrets/tokens.env>
```

Ver `PLANEJAMENTO.md` para o planejamento completo e o roadmap futuro.