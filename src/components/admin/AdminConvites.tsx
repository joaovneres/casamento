"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Convite, TipoConvidado } from "@/lib/types";
import { TIPOS_CONVIDADO } from "@/lib/types";
import {
  adicionarConvidado,
  atualizarConvidado,
  criarConvite,
  excluirConvidado,
  excluirConvite,
  gerarCodigo,
  listarConvites,
  marcarConviteEnviado,
} from "@/lib/api/convites";
import { mensagemConvite, definirMensagemConvite } from "@/lib/api/config";
import { MENSAGEM_PADRAO, PLACEHOLDERS, montarMensagem } from "@/lib/convite-mensagem";
import { IconTelefone, IconCopiar } from "@/components/ui/icons";
import { ModalEditarConvite } from "./ModalEditarConvite";
import { ModalConfirmar } from "./ModalConfirmar";

type Filtro = "todos" | "nao_enviados" | "enviados" | "pendentes" | "confirmados" | "recusados";

// Base considerada no painel "Por tipo de convidado" (quantos adultos, meias e
// não pagantes). Confirmados é o padrão: é o número que vai para o buffet.
type BaseTipos = "confirmados" | "todos" | "pendentes" | "recusados";

const BASES_TIPOS: { id: BaseTipos; label: string }[] = [
  { id: "confirmados", label: "Confirmados" },
  { id: "todos", label: "Todos os convidados" },
  { id: "pendentes", label: "Pendentes" },
  { id: "recusados", label: "Não vão" },
];

// Rótulo no plural para os cards de contagem (TIPOS_CONVIDADO usa singular).
const PLURAL_TIPO: Record<TipoConvidado, string> = {
  adulto: "Adultos",
  meia: "Crianças (meia)",
  gratis: "Crianças (não pagam)",
};

export function AdminConvites() {
  const [convites, setConvites] = useState<Convite[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [novoRotulo, setNovoRotulo] = useState("");
  const [novoNome, setNovoNome] = useState<Record<string, string>>({});
  const [novoTipo, setNovoTipo] = useState<Record<string, TipoConvidado>>({});
  const [copiado, setCopiado] = useState<string | null>(null);
  const [copiadoTexto, setCopiadoTexto] = useState<string | null>(null);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [baseTipos, setBaseTipos] = useState<BaseTipos>("confirmados");
  const [busca, setBusca] = useState("");
  // modais de editar família e confirmar exclusão
  const [conviteEdit, setConviteEdit] = useState<Convite | null>(null);
  const [conviteExcluir, setConviteExcluir] = useState<Convite | null>(null);
  // template da mensagem de convite (com placeholders)
  const [mensagem, setMensagem] = useState(MENSAGEM_PADRAO);
  const [mensagemSalva, setMensagemSalva] = useState(MENSAGEM_PADRAO);
  const [mostrarMsg, setMostrarMsg] = useState(false);
  const [salvandoMsg, setSalvandoMsg] = useState(false);
  const textareaMsg = useRef<HTMLTextAreaElement>(null);

  const carregar = useCallback(async () => {
    const [lista, tpl] = await Promise.all([listarConvites(), mensagemConvite()]);
    setConvites(lista);
    if (tpl != null) {
      setMensagem(tpl);
      setMensagemSalva(tpl);
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function salvarMensagem() {
    setSalvandoMsg(true);
    await definirMensagemConvite(mensagem);
    setMensagemSalva(mensagem);
    setSalvandoMsg(false);
  }

  function inserirPlaceholder(chave: string) {
    const el = textareaMsg.current;
    if (!el) {
      setMensagem((m) => m + chave);
      return;
    }
    const ini = el.selectionStart ?? mensagem.length;
    const fim = el.selectionEnd ?? mensagem.length;
    const novo = mensagem.slice(0, ini) + chave + mensagem.slice(fim);
    setMensagem(novo);
    // reposiciona o cursor após o placeholder inserido
    requestAnimationFrame(() => {
      el.focus();
      const pos = ini + chave.length;
      el.setSelectionRange(pos, pos);
    });
  }

  async function copiarTexto(c: Convite) {
    await navigator.clipboard.writeText(montarMensagem(mensagem, c));
    setCopiadoTexto(c.id);
    setTimeout(() => setCopiadoTexto((v) => (v === c.id ? null : v)), 2000);
  }

  async function criar() {
    if (!novoRotulo.trim()) return;
    await criarConvite(novoRotulo, gerarCodigo());
    setNovoRotulo("");
    carregar();
  }

  async function adicionar(conviteId: string, qtd: number) {
    const nome = (novoNome[conviteId] || "").trim();
    if (!nome) return;
    await adicionarConvidado(conviteId, nome, qtd + 1, novoTipo[conviteId] ?? "adulto");
    setNovoNome((s) => ({ ...s, [conviteId]: "" }));
    carregar();
  }

  async function mudarTipo(id: string, tipo: TipoConvidado) {
    // atualização otimista para resposta imediata
    setConvites((lista) =>
      lista.map((c) => ({
        ...c,
        convidados: c.convidados.map((g) => (g.id === id ? { ...g, tipo } : g)),
      })),
    );
    await atualizarConvidado(id, { tipo });
  }

  async function toggleEnviado(c: Convite) {
    const enviado = !c.enviado;
    // atualização otimista para resposta imediata
    setConvites((lista) => lista.map((x) => (x.id === c.id ? { ...x, enviado } : x)));
    await marcarConviteEnviado(c.id, enviado);
  }

  async function removerConvidado(id: string) {
    await excluirConvidado(id);
    carregar();
  }

  async function executarExclusao(id: string) {
    await excluirConvite(id);
    setConviteExcluir(null);
    carregar();
  }

  function copiar(codigo: string) {
    navigator.clipboard.writeText(codigo);
    setCopiado(codigo);
    setTimeout(() => setCopiado((v) => (v === codigo ? null : v)), 2000);
  }

  if (carregando) return <p className="text-tinta/60">Carregando convites…</p>;

  // ----- Métricas -----
  const totalConvites = convites.length;
  const enviados = convites.filter((c) => c.enviado).length;
  const pessoas = convites.flatMap((c) => c.convidados);
  const totalConvidados = pessoas.length;
  const confirmadosLista = pessoas.filter((g) => g.confirmado === true);
  const confirmados = confirmadosLista.length;
  const recusaram = pessoas.filter((g) => g.confirmado === false).length;
  const pendentes = pessoas.filter((g) => g.confirmado == null).length;

  // Quebra por tipo (planejamento de buffet) na base escolhida em BASES_TIPOS
  const pessoasBase =
    baseTipos === "todos"
      ? pessoas
      : baseTipos === "confirmados"
        ? confirmadosLista
        : baseTipos === "pendentes"
          ? pessoas.filter((g) => g.confirmado == null)
          : pessoas.filter((g) => g.confirmado === false);
  const contarTipo = (t: TipoConvidado) =>
    pessoasBase.filter((g) => (g.tipo ?? "adulto") === t).length;

  // ----- Filtro/busca da listagem -----
  const q = busca.trim().toLowerCase();
  const filtrados = convites.filter((c) => {
    if (filtro === "enviados" && !c.enviado) return false;
    if (filtro === "nao_enviados" && c.enviado) return false;
    if (filtro === "pendentes" && !c.convidados.some((g) => g.confirmado == null)) return false;
    if (filtro === "confirmados" && !c.convidados.some((g) => g.confirmado === true)) return false;
    if (filtro === "recusados" && !c.convidados.some((g) => g.confirmado === false)) return false;
    if (
      q &&
      !(
        (c.rotulo ?? "").toLowerCase().includes(q) ||
        c.codigo.toLowerCase().includes(q) ||
        c.convidados.some((g) => g.nome.toLowerCase().includes(q))
      )
    )
      return false;
    return true;
  });

  const filtros: { id: Filtro; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "nao_enviados", label: "Não enviados" },
    { id: "enviados", label: "Enviados" },
    { id: "pendentes", label: "Com pendências" },
    { id: "confirmados", label: "Com confirmados" },
    { id: "recusados", label: "Com recusas" },
  ];

  return (
    <div>
      {/* criar convite */}
      <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-lavanda/25 bg-white p-4">
        <label className="grow">
          <span className="eyebrow text-[10px] text-tinta/70">Novo convite (rótulo)</span>
          <input
            value={novoRotulo}
            onChange={(e) => setNovoRotulo(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && criar()}
            placeholder="Ex.: Família Silva"
            className="mt-1 w-full rounded-lg border border-lavanda/40 bg-white px-3 py-2 text-sm text-tinta outline-none focus:border-ameixa/60"
          />
        </label>
        <button
          onClick={criar}
          className="eyebrow rounded-full bg-ameixa px-5 py-2.5 text-[11px] text-offwhite"
        >
          + Criar convite (gera código)
        </button>
      </div>

      {/* Mensagem de convite (template com placeholders) */}
      <div className="mt-4 rounded-2xl border border-lavanda/25 bg-white p-4">
        <button
          onClick={() => setMostrarMsg((v) => !v)}
          className="flex w-full items-center justify-between gap-3 text-left"
          aria-expanded={mostrarMsg}
        >
          <span className="eyebrow text-[11px] text-ameixa">Mensagem de convite</span>
          <span className="text-xs text-tinta/70">{mostrarMsg ? "Ocultar ▲" : "Editar ▼"}</span>
        </button>

        {mostrarMsg && (
          <div className="mt-4">
            <p className="font-[family-name:var(--font-corpo)] text-sm text-tinta/70">
              Este é o texto copiado no botão <strong className="text-tinta">Copiar texto</strong> de
              cada convite. Use os marcadores abaixo — eles são trocados pelos dados de cada família.
              Marcadores com barra, como <strong className="text-tinta">[você|vocês]</strong>, usam a
              primeira opção em convites de uma pessoa e a segunda quando há mais de um convidado.
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {PLACEHOLDERS.map((p) => (
                <button
                  key={p.chave}
                  onClick={() => inserirPlaceholder(p.chave)}
                  title={p.descricao}
                  className="eyebrow rounded-full bg-lavanda-suave px-3 py-1 text-[10px] text-ameixa transition hover:bg-lavanda/30"
                >
                  {p.chave}
                </button>
              ))}
            </div>

            <textarea
              ref={textareaMsg}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              rows={5}
              aria-label="Texto da mensagem de convite"
              className="mt-3 w-full resize-y rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-sm leading-relaxed text-tinta outline-none focus:border-ameixa/60"
            />

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={salvarMensagem}
                disabled={salvandoMsg || mensagem === mensagemSalva}
                className="eyebrow rounded-full bg-ameixa px-5 py-2.5 text-[11px] text-offwhite transition hover:bg-[#5a3560] disabled:opacity-40"
              >
                {salvandoMsg ? "Salvando…" : mensagem === mensagemSalva ? "Salvo" : "Salvar mensagem"}
              </button>
              <button
                onClick={() => setMensagem(MENSAGEM_PADRAO)}
                className="eyebrow rounded-full border border-lavanda/40 px-4 py-2.5 text-[11px] text-tinta/70 transition hover:bg-lavanda-suave"
              >
                Restaurar padrão
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Métricas */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Metric titulo="Convites" valor={`${totalConvites}`} />
        <Metric titulo="Enviados" valor={`${enviados}/${totalConvites}`} />
        <Metric titulo="Convidados" valor={`${totalConvidados}`} />
        <Metric titulo="Confirmados" valor={`${confirmados}`} destaque />
        <Metric titulo="Não vão" valor={`${recusaram}`} />
        <Metric titulo="Pendentes" valor={`${pendentes}`} />
      </div>

      {/* Quebra por tipo de convidado (buffet), na base escolhida */}
      <div className="mt-3 rounded-2xl border border-lavanda/25 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow text-[11px] text-ameixa">Por tipo de convidado</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Quem contar na quebra por tipo">
            {BASES_TIPOS.map((b) => (
              <button
                key={b.id}
                onClick={() => setBaseTipos(b.id)}
                aria-pressed={baseTipos === b.id}
                className={`eyebrow rounded-full px-3 py-1 text-[10px] transition ${
                  baseTipos === b.id
                    ? "bg-ameixa text-offwhite"
                    : "bg-lavanda-suave text-tinta/80 hover:text-ameixa"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Metric titulo="Total" valor={`${pessoasBase.length}`} destaque />
          {TIPOS_CONVIDADO.map((t) => (
            <Metric key={t.id} titulo={PLURAL_TIPO[t.id]} valor={`${contarTipo(t.id)}`} />
          ))}
        </div>
      </div>

      {/* Filtros + busca */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {filtros.map((f) => (
          <button
            key={f.id}
            onClick={() => setFiltro(f.id)}
            className={`eyebrow rounded-full px-3 py-1.5 text-[11px] transition ${
              filtro === f.id ? "bg-ameixa text-offwhite" : "bg-lavanda-suave text-tinta/80 hover:text-ameixa"
            }`}
          >
            {f.label}
          </button>
        ))}
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por família, código ou pessoa…"
          className="ml-auto grow rounded-full border border-lavanda/40 bg-white px-4 py-1.5 text-sm text-tinta outline-none focus:border-ameixa/60 sm:grow-0 sm:min-w-[16rem]"
        />
      </div>

      <div className="mt-5 space-y-4">
        {convites.length === 0 && <p className="text-tinta/60">Nenhum convite criado ainda.</p>}
        {convites.length > 0 && filtrados.length === 0 && (
          <p className="text-tinta/60">Nenhum convite para este filtro/busca.</p>
        )}
        {filtrados.map((c) => {
          const vao = c.convidados.filter((g) => g.confirmado === true).length;
          const nao = c.convidados.filter((g) => g.confirmado === false).length;
          const pend = c.convidados.filter((g) => g.confirmado == null).length;
          return (
            <div key={c.id} className="rounded-2xl border border-lavanda/25 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 grow flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="font-[family-name:var(--font-titulo)] text-lg text-tinta [overflow-wrap:anywhere]">
                    {c.rotulo ?? "Convite"}
                  </h3>
                  <button
                    onClick={() => copiar(c.codigo)}
                    title="Copiar só o código"
                    className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-lavanda-suave px-3 py-1 text-[12px] tracking-[0.2em] text-ameixa transition hover:bg-lavanda/30"
                  >
                    {c.codigo} {copiado === c.codigo ? "✓" : "⧉"}
                  </button>
                  <button
                    onClick={() => copiarTexto(c)}
                    title="Copiar a mensagem de convite preenchida"
                    className="eyebrow inline-flex items-center gap-1.5 rounded-full border border-ameixa/40 px-3 py-1 text-[10px] text-ameixa transition hover:bg-lavanda-suave"
                  >
                    <IconCopiar className="h-3.5 w-3.5" />
                    {copiadoTexto === c.id ? "Texto copiado ✓" : "Copiar texto"}
                  </button>
                  {c.telefone && (
                    <a
                      href={`tel:${c.telefone.replace(/[^0-9+]/g, "")}`}
                      title="Ligar / WhatsApp"
                      className="inline-flex items-center gap-1.5 text-sm tracking-wide text-tinta/80 transition [font-variant-numeric:tabular-nums] hover:text-ameixa"
                    >
                      <IconTelefone className="h-4 w-4 shrink-0 text-ameixa/70" />
                      {c.telefone}
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-tinta/70">
                    {vao} vão · {nao} não · {pend} pendente(s)
                  </span>
                  <button
                    onClick={() => toggleEnviado(c)}
                    title="Marcar se o convite já foi enviado para a família"
                    className={`eyebrow rounded-full px-3 py-1 text-[10px] transition ${
                      c.enviado
                        ? "bg-salvia/40 text-salvia-escuro"
                        : "bg-champanhe text-tinta/80 hover:bg-champanhe/70"
                    }`}
                  >
                    {c.enviado ? "✓ Convite enviado" : "Marcar enviado"}
                  </button>
                  <button
                    onClick={() => setConviteEdit(c)}
                    title="Editar família, telefone e convidados"
                    className="eyebrow rounded-full border border-ameixa/40 px-3 py-1 text-[10px] text-ameixa transition hover:bg-lavanda-suave"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => setConviteExcluir(c)}
                    className="eyebrow rounded-full border border-red-300 px-3 py-1 text-[10px] text-red-600 transition hover:bg-red-50"
                  >
                    Excluir
                  </button>
                </div>
              </div>

              <ul className="mt-3 divide-y divide-lavanda/15">
                {c.convidados.map((g) => (
                  <li key={g.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0 text-sm text-tinta [overflow-wrap:anywhere]">{g.nome}</span>
                    <div className="flex items-center gap-3">
                      <SeletorTipo
                        valor={g.tipo ?? "adulto"}
                        onChange={(t) => mudarTipo(g.id, t)}
                      />
                      <StatusChip confirmado={g.confirmado} />
                      <button
                        onClick={() => removerConvidado(g.id)}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm text-tinta/60 transition hover:bg-red-50 hover:text-red-600"
                        title="Remover pessoa"
                        aria-label={`Remover ${g.nome}`}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-2">
                <input
                  value={novoNome[c.id] ?? ""}
                  onChange={(e) => setNovoNome((s) => ({ ...s, [c.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === "Enter" && adicionar(c.id, c.convidados.length)}
                  placeholder="Adicionar pessoa…"
                  className="min-w-[10rem] grow rounded-lg border border-lavanda/40 bg-white px-3 py-2 text-sm text-tinta outline-none focus:border-ameixa/60"
                />
                <SeletorTipo
                  valor={novoTipo[c.id] ?? "adulto"}
                  onChange={(t) => setNovoTipo((s) => ({ ...s, [c.id]: t }))}
                />
                <button
                  onClick={() => adicionar(c.id, c.convidados.length)}
                  className="eyebrow shrink-0 rounded-full border border-ameixa/40 px-4 py-2 text-[10px] text-ameixa transition hover:bg-lavanda-suave"
                >
                  Adicionar
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {conviteEdit && (
        <ModalEditarConvite
          convite={conviteEdit}
          onClose={() => setConviteEdit(null)}
          onSalvo={() => {
            setConviteEdit(null);
            carregar();
          }}
        />
      )}

      {conviteExcluir && (
        <ModalConfirmar
          titulo="Excluir convite"
          mensagem={
            <>
              Tem certeza que quer excluir{" "}
              <strong className="text-tinta">{conviteExcluir.rotulo ?? conviteExcluir.codigo}</strong>{" "}
              e todas as {conviteExcluir.convidados.length} pessoa(s) dele? Esta ação não pode ser
              desfeita.
            </>
          }
          confirmarLabel="Excluir convite"
          onConfirmar={() => executarExclusao(conviteExcluir.id)}
          onCancelar={() => setConviteExcluir(null)}
        />
      )}
    </div>
  );
}

function Metric({ titulo, valor, destaque }: { titulo: string; valor: string; destaque?: boolean }) {
  return (
    <div className="rounded-2xl border border-lavanda/25 bg-white p-4 text-center">
      <p className="eyebrow text-[10px] text-tinta/70">{titulo}</p>
      <p
        className={`mt-1 font-[family-name:var(--font-titulo)] text-2xl ${
          destaque ? "text-salvia-escuro" : "text-ameixa"
        }`}
      >
        {valor}
      </p>
    </div>
  );
}

function SeletorTipo({
  valor,
  onChange,
}: {
  valor: TipoConvidado;
  onChange: (t: TipoConvidado) => void;
}) {
  return (
    <select
      value={valor}
      onChange={(e) => onChange(e.target.value as TipoConvidado)}
      title="Adulto (paga integral), criança que paga meia ou criança que não paga"
      className={`rounded-full border px-3 py-1 text-xs outline-none transition focus:border-ameixa/60 ${
        valor === "adulto"
          ? "border-lavanda/40 bg-white text-tinta/70"
          : "border-lavanda/40 bg-lavanda-suave text-ameixa"
      }`}
    >
      {TIPOS_CONVIDADO.map((t) => (
        <option key={t.id} value={t.id}>
          {t.label}
        </option>
      ))}
    </select>
  );
}

function StatusChip({ confirmado }: { confirmado: boolean | null }) {
  if (confirmado === true) {
    return (
      <span className="rounded-full bg-salvia/40 px-3 py-1 text-xs text-salvia-escuro">Vai ✓</span>
    );
  }
  if (confirmado === false) {
    return <span className="rounded-full bg-champanhe px-3 py-1 text-xs text-tinta/80">Não vai</span>;
  }
  return <span className="rounded-full bg-lavanda-suave px-3 py-1 text-xs text-tinta/80">Pendente</span>;
}
