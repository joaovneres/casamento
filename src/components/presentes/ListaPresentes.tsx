"use client";
import { useCallback, useEffect, useState } from "react";
import type { Presente } from "@/lib/types";
import {
  listarPresentesAtivosPagina,
  buscarCotaLivre,
  type OrdenacaoPresentes,
} from "@/lib/api/presentes";
import { Botao } from "@/components/ui";
import { PixModal } from "./PixModal";
import { CardPresente } from "./cards";

const OPCOES_ORDEM: { valor: OrdenacaoPresentes; rotulo: string }[] = [
  { valor: "mistura", rotulo: "Sugestão da casa" },
  { valor: "menor", rotulo: "Menor preço" },
  { valor: "maior", rotulo: "Maior preço" },
];

// Lista completa paginada: carrega uma página por vez (range() no Supabase) e
// acumula os itens. Trocar a ordenação recomeça da primeira página.
export function ListaPresentes() {
  const [itens, setItens] = useState<Presente[]>([]);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(0);
  const [ordenacao, setOrdenacao] = useState<OrdenacaoPresentes>("mistura");
  const [carregando, setCarregando] = useState(true);
  const [cotaLivre, setCotaLivre] = useState<Presente | null>(null);
  const [selecionado, setSelecionado] = useState<Presente | null>(null);

  const carregar = useCallback(
    async (p: number, ordem: OrdenacaoPresentes) => {
      setCarregando(true);
      // Reserva 1 vaga na 1ª página para o card fixo de valor livre, para o
      // total exibido fechar em linhas pares (12, 24, 36...) nas grades 2/4 col.
      const { itens: novos, total } = await listarPresentesAtivosPagina(p, undefined, ordem, 1);
      setItens((prev) => (p === 0 ? novos : [...prev, ...novos]));
      setTotal(total);
      setPagina(p);
      setCarregando(false);
    },
    [],
  );

  // Carrega a 1ª página e recarrega do zero sempre que a ordenação muda.
  useEffect(() => {
    carregar(0, ordenacao);
  }, [carregar, ordenacao]);

  // A cota livre é fixada como último card da lista (não entra na paginação).
  useEffect(() => {
    buscarCotaLivre().then(setCotaLivre);
  }, []);

  const temMais = itens.length < total;

  return (
    <>
      {/* Barra de ordenação */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:justify-end">
        <label className="eyebrow text-[11px] text-ameixa/80" htmlFor="ordenar-presentes">
          Ordenar por
        </label>
        <select
          id="ordenar-presentes"
          value={ordenacao}
          onChange={(e) => setOrdenacao(e.target.value as OrdenacaoPresentes)}
          className="rounded-full border border-ameixa/40 bg-white/80 px-4 py-2 text-sm text-ameixa outline-none transition focus:border-ameixa"
        >
          {OPCOES_ORDEM.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.rotulo}
            </option>
          ))}
        </select>
      </div>

      {carregando && itens.length === 0 ? (
        <p className="mt-12 text-center font-[family-name:var(--font-corpo)] text-tinta/50">
          Carregando presentes...
        </p>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {/* Cota livre sempre como primeiro card da lista. */}
            {cotaLivre && (
              <CardPresente key={cotaLivre.id} p={cotaLivre} onPresentear={setSelecionado} />
            )}
            {itens.map((p) => (
              <CardPresente key={p.id} p={p} onPresentear={setSelecionado} />
            ))}
          </div>

          {temMais && (
            <div className="mt-6 text-center">
              <Botao
                variante="contorno"
                disabled={carregando}
                onClick={() => carregar(pagina + 1, ordenacao)}
              >
                {carregando ? "Carregando..." : "Carregar mais"}
              </Botao>
            </div>
          )}
        </>
      )}

      {selecionado && <PixModal presente={selecionado} onClose={() => setSelecionado(null)} />}
    </>
  );
}
