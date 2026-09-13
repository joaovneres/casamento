"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { brl, type Convite, type PresenteRecebido, type Recado } from "@/lib/types";
import { AdminPresentes } from "@/components/admin/AdminPresentes";
import { AdminConvites } from "@/components/admin/AdminConvites";
import {
  arquivarRecebido,
  conferirRecebido,
  listarPresentesRecebidos,
  listarRecebidosArquivados,
} from "@/lib/api/presentes";
import {
  aprovarRecado as apiAprovarRecado,
  definirCurtidasRecado,
  listarRecados,
} from "@/lib/api/recados";
import { curtidasVisiveis, definirCurtidasVisiveis } from "@/lib/api/config";
import { listarConvites } from "@/lib/api/convites";
import { IconCoracao } from "@/components/ui/icons";

type Aba = "convites" | "presentes" | "lista" | "recados";

export default function Admin() {
  const [logado, setLogado] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [aba, setAba] = useState<Aba>("convites");

  const [convites, setConvites] = useState<Convite[]>([]);
  const [recebidos, setRecebidos] = useState<PresenteRecebido[]>([]);
  const [recados, setRecados] = useState<Recado[]>([]);
  const [arquivados, setArquivados] = useState<PresenteRecebido[]>([]);
  const [verArquivados, setVerArquivados] = useState(false);
  const [curtidasOn, setCurtidasOn] = useState(true);

  const carregar = useCallback(async () => {
    const [c, p, r, vis] = await Promise.all([
      listarConvites(),
      listarPresentesRecebidos(),
      listarRecados(),
      curtidasVisiveis(),
    ]);
    setConvites(c);
    setRecebidos(p);
    setRecados(r);
    setCurtidasOn(vis);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const on = !!data.session;
      setLogado(on);
      if (on) carregar();
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setLogado(!!session);
      if (session) carregar();
    });
    return () => sub.subscription.unsubscribe();
  }, [carregar]);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    if (error) setErro("E-mail ou senha inválidos.");
  }

  async function toggleConferido(pr: PresenteRecebido) {
    await conferirRecebido(pr, !pr.conferido);
    carregar();
  }

  // "Não recebido": esconde da lista sem apagar da base. Restaurar traz de volta.
  async function arquivar(pr: PresenteRecebido, arquivado: boolean) {
    await arquivarRecebido(pr.id, arquivado);
    await carregar();
    if (verArquivados) setArquivados(await listarRecebidosArquivados());
  }

  async function alternarArquivados() {
    const abrir = !verArquivados;
    setVerArquivados(abrir);
    if (abrir) setArquivados(await listarRecebidosArquivados());
  }

  async function aprovarRecado(r: Recado, aprovado: boolean) {
    await apiAprovarRecado(r.id, aprovado);
    carregar();
  }

  // Liga/desliga a exibição das curtidas no site inteiro (otimista).
  async function alternarCurtidasSite() {
    const novo = !curtidasOn;
    setCurtidasOn(novo);
    const { error } = await definirCurtidasVisiveis(novo);
    if (error) setCurtidasOn(!novo);
  }

  // Aumenta/diminui o total de curtidas de um recado (nunca abaixo de 0).
  async function ajustarCurtidas(r: Recado, delta: number) {
    const novo = Math.max((r.curtidas ?? 0) + delta, 0);
    if (novo === r.curtidas) return;
    await definirCurtidasRecado(r.id, novo);
    carregar();
  }

  if (logado === null) {
    return <div className="grid min-h-screen place-items-center text-tinta/70">Carregando…</div>;
  }

  if (!logado) {
    return (
      <div className="grid min-h-screen place-items-center bg-vinheta px-6">
        <form onSubmit={entrar} className="w-full max-w-sm rounded-3xl border border-lavanda/25 bg-white/80 p-8 shadow-sm">
          <h1 className="font-[family-name:var(--font-titulo)] text-2xl text-tinta">Painel dos Noivos</h1>
          <p className="mt-1 font-[family-name:var(--font-corpo)] text-base text-tinta/60">
            Acesso restrito.
          </p>
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-6 w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 outline-none"
          />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="mt-3 w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 outline-none"
          />
          {erro && <p className="mt-3 text-sm text-red-600">{erro}</p>}
          <button className="eyebrow mt-5 w-full rounded-full bg-ameixa px-6 py-3 text-xs text-offwhite">
            Entrar
          </button>
        </form>
      </div>
    );
  }

  const totalConfirmados = convites.reduce(
    (s, c) => s + c.convidados.filter((g) => g.confirmado === true).length,
    0,
  );
  const totalArrecadado = recebidos.reduce((s, r) => s + Number(r.valor), 0);

  const abas: { id: Aba; label: string; n: number }[] = [
    { id: "convites", label: "Convites", n: convites.length },
    { id: "presentes", label: "Presentes recebidos", n: recebidos.length },
    { id: "lista", label: "Lista de presentes", n: 0 },
    { id: "recados", label: "Recados", n: recados.filter((r) => r.publico && !r.aprovado).length },
  ];

  return (
    <div className="min-h-screen bg-offwhite px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <h1 className="font-[family-name:var(--font-titulo)] text-2xl text-tinta">Painel dos Noivos</h1>
          <button
            onClick={() => supabase.auth.signOut()}
            className="eyebrow text-[11px] text-ameixa hover:underline"
          >
            Sair
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Card titulo="Convidados confirmados" valor={String(totalConfirmados)} />
          <Card titulo="Presentes registrados" valor={String(recebidos.length)} />
          <Card titulo="Total em presentes" valor={brl(totalArrecadado)} />
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-lavanda/25">
          {abas.map((a) => (
            <button
              key={a.id}
              onClick={() => setAba(a.id)}
              className={`eyebrow rounded-t-lg px-4 py-2.5 text-[11px] transition ${
                aba === a.id ? "bg-lavanda-suave text-ameixa" : "text-tinta/70 hover:text-ameixa"
              }`}
            >
              {a.label} {a.n > 0 && `(${a.n})`}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {aba === "convites" && <AdminConvites />}

          {aba === "presentes" && (
            <div className="space-y-4">
              <div className="overflow-x-auto rounded-2xl border border-lavanda/25 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-lavanda-suave text-tinta/80">
                    <tr>
                      {["Convidado", "Presente", "Valor", "Mensagem", "Conferido", "Ações"].map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recebidos.length === 0 && (
                      <tr><td colSpan={6} className="px-4 py-8 text-center text-tinta/60">Nenhum presente registrado.</td></tr>
                    )}
                    {recebidos.map((r) => (
                      <tr key={r.id} className="border-t border-lavanda/15">
                        <td className="max-w-[12rem] px-4 py-3 [overflow-wrap:anywhere]">{r.nome_convidado}</td>
                        <td className="max-w-[12rem] px-4 py-3 [overflow-wrap:anywhere]">{r.presente_titulo}</td>
                        <td className="px-4 py-3 font-medium text-ameixa">{brl(Number(r.valor))}</td>
                        <td className="max-w-sm px-4 py-3 text-tinta/70 [overflow-wrap:anywhere]">{r.mensagem ?? "—"}</td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => toggleConferido(r)}
                            className={`rounded-full px-3 py-1 text-xs ${
                              r.conferido ? "bg-salvia/40 text-salvia-escuro" : "bg-champanhe text-tinta/80"
                            }`}
                          >
                            {r.conferido ? "✓ Conferido" : "Marcar conferido"}
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => arquivar(r, true)}
                            title="Não recebi este PIX — esconder da lista (não apaga da base)"
                            className="eyebrow rounded-full border border-red-300 px-3 py-1 text-[10px] text-red-500 transition hover:bg-red-50"
                          >
                            Não recebido
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Não recebidos (arquivados) */}
              <div>
                <button
                  onClick={alternarArquivados}
                  className="eyebrow text-[11px] text-tinta/70 transition hover:text-ameixa"
                >
                  {verArquivados ? "Ocultar não recebidos" : "Ver não recebidos (arquivados)"}
                </button>

                {verArquivados && (
                  <div className="mt-3 overflow-x-auto rounded-2xl border border-lavanda/25 bg-white/60">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-lavanda-suave/60 text-tinta/60">
                        <tr>
                          {["Convidado", "Presente", "Valor", "Mensagem", "Ações"].map((h) => (
                            <th key={h} className="px-4 py-3 font-medium">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {arquivados.length === 0 && (
                          <tr><td colSpan={5} className="px-4 py-8 text-center text-tinta/60">Nenhum presente marcado como não recebido.</td></tr>
                        )}
                        {arquivados.map((r) => (
                          <tr key={r.id} className="border-t border-lavanda/15 text-tinta/50 line-through">
                            <td className="max-w-[12rem] px-4 py-3 [overflow-wrap:anywhere]">{r.nome_convidado}</td>
                            <td className="max-w-[12rem] px-4 py-3 [overflow-wrap:anywhere]">{r.presente_titulo}</td>
                            <td className="px-4 py-3">{brl(Number(r.valor))}</td>
                            <td className="max-w-sm px-4 py-3 [overflow-wrap:anywhere]">{r.mensagem ?? "—"}</td>
                            <td className="px-4 py-3 no-underline">
                              <button
                                onClick={() => arquivar(r, false)}
                                className="eyebrow rounded-full border border-ameixa/40 px-3 py-1 text-[10px] text-ameixa transition hover:bg-lavanda-suave"
                              >
                                Restaurar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {aba === "lista" && <AdminPresentes />}

          {aba === "recados" && (
            <div className="space-y-3">
              {/* Interruptor global: mostra/esconde as curtidas no mural inteiro */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-lavanda/25 bg-white p-4">
                <div className="min-w-0">
                  <p className="eyebrow text-[11px] text-tinta/70">Exibir curtidas no site</p>
                  <p className="font-[family-name:var(--font-corpo)] text-sm text-tinta/70">
                    Liga/desliga o coração de curtir em todos os recados do mural.
                  </p>
                </div>
                <button
                  onClick={alternarCurtidasSite}
                  aria-pressed={curtidasOn}
                  className={`eyebrow shrink-0 rounded-full px-4 py-2 text-[10px] ${
                    curtidasOn ? "bg-salvia/40 text-salvia-escuro" : "bg-champanhe text-tinta/80"
                  }`}
                >
                  {curtidasOn ? "Ativado" : "Desativado"}
                </button>
              </div>

              {recados.length === 0 && <p className="text-tinta/60">Nenhum recado ainda.</p>}
              {recados.map((r) => (
                <div
                  key={r.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-lavanda/25 bg-white p-4"
                >
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-corpo)] text-lg italic text-tinta/80 [overflow-wrap:anywhere]">
                      “{r.mensagem}”
                    </p>
                    <p className="eyebrow mt-1 text-[10px] text-ameixa/80 [overflow-wrap:anywhere]">
                      — {r.nome}
                      {!r.publico && (
                        <span className="ml-2 rounded-full bg-champanhe px-2 py-0.5 text-[9px] text-tinta/70">
                          Privado
                        </span>
                      )}
                    </p>
                  </div>
                  {r.publico ? (
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <button
                        onClick={() => aprovarRecado(r, !r.aprovado)}
                        className={`eyebrow rounded-full px-4 py-2 text-[10px] ${
                          r.aprovado ? "bg-salvia/40 text-salvia-escuro" : "bg-ameixa text-offwhite"
                        }`}
                      >
                        {r.aprovado ? "Publicado ✓" : "Aprovar"}
                      </button>
                      {/* ajuste de curtidas: − total + */}
                      <div className="flex items-center gap-1.5 rounded-full border border-lavanda/30 bg-lavanda-suave/40 px-2 py-1">
                        <button
                          onClick={() => ajustarCurtidas(r, -1)}
                          disabled={(r.curtidas ?? 0) <= 0}
                          aria-label="Diminuir curtidas"
                          className="grid h-5 w-5 place-items-center rounded-full text-base leading-none text-ameixa transition hover:bg-white disabled:opacity-30"
                        >
                          −
                        </button>
                        <span className="flex items-center gap-1 text-xs tabular-nums text-tinta/70">
                          <IconCoracao className="h-3 w-3 text-ameixa/70" />
                          {r.curtidas ?? 0}
                        </span>
                        <button
                          onClick={() => ajustarCurtidas(r, 1)}
                          aria-label="Aumentar curtidas"
                          className="grid h-5 w-5 place-items-center rounded-full text-base leading-none text-ameixa transition hover:bg-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ) : (
                    <span className="eyebrow shrink-0 rounded-full bg-lavanda-suave px-4 py-2 text-[10px] text-tinta/80">
                      Só p/ noivos
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Card({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="rounded-2xl border border-lavanda/25 bg-white p-5">
      <p className="eyebrow text-[11px] text-tinta/70">{titulo}</p>
      <p className="mt-2 font-[family-name:var(--font-titulo)] text-2xl text-ameixa">{valor}</p>
    </div>
  );
}
