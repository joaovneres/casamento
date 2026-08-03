"use client";
import { useCallback, useEffect, useState } from "react";
import { curtirRecado, descurtirRecado } from "@/lib/api/recados";

// Guardamos no navegador os recados que esta pessoa já curtiu — assim ela pode
// alternar (curtir/descurtir) e não conta duas vezes no mesmo aparelho.
const CHAVE = "recados_curtidos";

function lerCurtidos(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    return new Set(JSON.parse(localStorage.getItem(CHAVE) || "[]") as string[]);
  } catch {
    return new Set();
  }
}

function salvar(set: Set<string>) {
  localStorage.setItem(CHAVE, JSON.stringify([...set]));
}

export function useCurtida(id: string, curtidasIniciais: number) {
  const [curtido, setCurtido] = useState(false); // começa false p/ não quebrar a hidratação
  const [curtidas, setCurtidas] = useState(curtidasIniciais);
  const [ocupado, setOcupado] = useState(false);

  // Só no cliente lemos o localStorage e refletimos o estado real. Começar em
  // `false` e ajustar após montar evita divergência de hidratação (o servidor
  // não conhece o localStorage do navegador).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setCurtido(lerCurtidos().has(id)), [id]);

  const alternar = useCallback(async () => {
    if (ocupado) return;
    setOcupado(true);

    const novo = !curtido;
    // Otimista: atualiza a UI e o localStorage na hora.
    setCurtido(novo);
    setCurtidas((n) => Math.max(n + (novo ? 1 : -1), 0));
    const set = lerCurtidos();
    if (novo) set.add(id);
    else set.delete(id);
    salvar(set);

    const { data, error } = novo ? await curtirRecado(id) : await descurtirRecado(id);

    if (error) {
      // Reverte tudo se o servidor recusou.
      setCurtido(!novo);
      setCurtidas((n) => Math.max(n + (novo ? -1 : 1), 0));
      const s = lerCurtidos();
      if (novo) s.delete(id);
      else s.add(id);
      salvar(s);
    } else if (typeof data === "number") {
      setCurtidas(data); // sincroniza com o total real do servidor
    }

    setOcupado(false);
  }, [curtido, id, ocupado]);

  return { curtido, curtidas, alternar, ocupado };
}
