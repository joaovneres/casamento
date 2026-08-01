"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { brl, type Confirmacao, type PresenteRecebido, type Recado } from "@/lib/types";
import { AdminPresentes } from "@/components/AdminPresentes";

type Aba = "confirmacoes" | "presentes" | "lista" | "recados";

export default function Admin() {
  const [logado, setLogado] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [aba, setAba] = useState<Aba>("confirmacoes");

  const [confs, setConfs] = useState<Confirmacao[]>([]);
  const [recebidos, setRecebidos] = useState<PresenteRecebido[]>([]);
  const [recados, setRecados] = useState<Recado[]>([]);

  const carregar = useCallback(async () => {
    const [c, p, r] = await Promise.all([
      supabase.from("confirmacoes").select("*").order("criado_em", { ascending: false }),
      supabase.from("presentes_recebidos").select("*").order("criado_em", { ascending: false }),
      supabase.from("recados").select("*").order("criado_em", { ascending: false }),
    ]);
    setConfs((c.data as Confirmacao[]) ?? []);
    setRecebidos((p.data as PresenteRecebido[]) ?? []);
    setRecados((r.data as Recado[]) ?? []);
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
    const conferido = !pr.conferido;
    await supabase.from("presentes_recebidos").update({ conferido }).eq("id", pr.id);

    // Ao confirmar o PIX, marca o presente (de valor fixo) como "presenteado" no site.
    // TODO: substituir esta confirmação manual por uma integração de pagamento PIX
    //       (webhook do PSP) que aguarda o pagamento e marca presenteado automaticamente.
    if (pr.presente_id) {
      await supabase
        .from("presentes")
        .update({ presenteado: conferido })
        .eq("id", pr.presente_id)
        .eq("valor_fixo", true);
    }
    carregar();
  }

  async function aprovarRecado(r: Recado, aprovado: boolean) {
    await supabase.from("recados").update({ aprovado }).eq("id", r.id);
    carregar();
  }

  if (logado === null) {
    return <div className="grid min-h-screen place-items-center text-tinta/50">Carregando…</div>;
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

  const totalConvidados = confs
    .filter((c) => c.vai_comparecer)
    .reduce((s, c) => s + 1 + c.qtd_acompanhantes, 0);
  const totalArrecadado = recebidos.reduce((s, r) => s + Number(r.valor), 0);

  const abas: { id: Aba; label: string; n: number }[] = [
    { id: "confirmacoes", label: "Confirmações", n: confs.length },
    { id: "presentes", label: "Presentes recebidos", n: recebidos.length },
    { id: "lista", label: "Lista de presentes", n: 0 },
    { id: "recados", label: "Recados", n: recados.filter((r) => !r.aprovado).length },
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
          <Card titulo="Confirmados (c/ acompanhantes)" valor={String(totalConvidados)} />
          <Card titulo="Presentes registrados" valor={String(recebidos.length)} />
          <Card titulo="Total em presentes" valor={brl(totalArrecadado)} />
        </div>

        <div className="mt-8 flex gap-2 border-b border-lavanda/25">
          {abas.map((a) => (
            <button
              key={a.id}
              onClick={() => setAba(a.id)}
              className={`eyebrow rounded-t-lg px-4 py-2.5 text-[11px] transition ${
                aba === a.id ? "bg-lavanda-suave text-ameixa" : "text-tinta/50 hover:text-ameixa"
              }`}
            >
              {a.label} {a.n > 0 && `(${a.n})`}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {aba === "confirmacoes" && (
            <Tabela
              vazio="Nenhuma confirmação ainda."
              linhas={confs.map((c) => [
                c.nome,
                c.vai_comparecer ? `Sim (+${c.qtd_acompanhantes})` : "Não",
                c.mensagem ?? "—",
                new Date(c.criado_em).toLocaleDateString("pt-BR"),
              ])}
              cabecalho={["Nome", "Comparece", "Recado", "Data"]}
            />
          )}

          {aba === "presentes" && (
            <div className="overflow-x-auto rounded-2xl border border-lavanda/25 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-lavanda-suave text-tinta/70">
                  <tr>
                    {["Convidado", "Presente", "Valor", "Mensagem", "Conferido"].map((h) => (
                      <th key={h} className="px-4 py-3 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recebidos.length === 0 && (
                    <tr><td colSpan={5} className="px-4 py-8 text-center text-tinta/40">Nenhum presente registrado.</td></tr>
                  )}
                  {recebidos.map((r) => (
                    <tr key={r.id} className="border-t border-lavanda/15">
                      <td className="px-4 py-3">{r.nome_convidado}</td>
                      <td className="px-4 py-3">{r.presente_titulo}</td>
                      <td className="px-4 py-3 font-medium text-ameixa">{brl(Number(r.valor))}</td>
                      <td className="px-4 py-3 text-tinta/70">{r.mensagem ?? "—"}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleConferido(r)}
                          className={`rounded-full px-3 py-1 text-xs ${
                            r.conferido ? "bg-salvia/40 text-salvia-escuro" : "bg-champanhe text-tinta/70"
                          }`}
                        >
                          {r.conferido ? "✓ Conferido" : "Marcar conferido"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {aba === "lista" && <AdminPresentes />}

          {aba === "recados" && (
            <div className="space-y-3">
              {recados.length === 0 && <p className="text-tinta/40">Nenhum recado ainda.</p>}
              {recados.map((r) => (
                <div
                  key={r.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-lavanda/25 bg-white p-4"
                >
                  <div>
                    <p className="font-[family-name:var(--font-corpo)] text-lg italic text-tinta/80">
                      “{r.mensagem}”
                    </p>
                    <p className="eyebrow mt-1 text-[10px] text-ameixa/80">— {r.nome}</p>
                  </div>
                  <button
                    onClick={() => aprovarRecado(r, !r.aprovado)}
                    className={`eyebrow shrink-0 rounded-full px-4 py-2 text-[10px] ${
                      r.aprovado ? "bg-salvia/40 text-salvia-escuro" : "bg-ameixa text-offwhite"
                    }`}
                  >
                    {r.aprovado ? "Publicado ✓" : "Aprovar"}
                  </button>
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
      <p className="eyebrow text-[10px] text-tinta/50">{titulo}</p>
      <p className="mt-2 font-[family-name:var(--font-titulo)] text-2xl text-ameixa">{valor}</p>
    </div>
  );
}

function Tabela({
  cabecalho,
  linhas,
  vazio,
}: {
  cabecalho: string[];
  linhas: string[][];
  vazio: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-lavanda/25 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-lavanda-suave text-tinta/70">
          <tr>
            {cabecalho.map((h) => (
              <th key={h} className="px-4 py-3 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.length === 0 && (
            <tr><td colSpan={cabecalho.length} className="px-4 py-8 text-center text-tinta/40">{vazio}</td></tr>
          )}
          {linhas.map((l, i) => (
            <tr key={i} className="border-t border-lavanda/15">
              {l.map((cel, j) => (
                <td key={j} className="px-4 py-3 text-tinta/80">{cel}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
