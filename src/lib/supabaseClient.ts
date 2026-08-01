"use client";
import { createBrowserClient } from "@supabase/ssr";

// Remove aspas/espaços que alguns ambientes de build injetam ao redor do valor.
const limpar = (v?: string) => (v ?? "").trim().replace(/^["']|["']$/g, "");

// Cliente Supabase para uso no navegador (anon key + RLS).
export const supabase = createBrowserClient(
  limpar(process.env.NEXT_PUBLIC_SUPABASE_URL),
  limpar(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
);
