"use client";
import { useCallback, useEffect, useState } from "react";

// Hook genérico de busca de dados: encapsula loading/erro/recarregar.
// Passe uma função estável (importada de lib/api), não uma arrow inline.
export function useFetch<T>(fn: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<unknown>(null);

  const executar = useCallback(() => {
    let vivo = true;
    setCarregando(true);
    fn()
      .then((d) => vivo && (setData(d), setErro(null)))
      .catch((e) => vivo && setErro(e))
      .finally(() => vivo && setCarregando(false));
    return () => {
      vivo = false;
    };
  }, [fn]);

  useEffect(() => executar(), [executar]);

  return { data, carregando, erro, recarregar: executar };
}
