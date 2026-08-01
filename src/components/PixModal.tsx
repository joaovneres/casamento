"use client";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { site } from "@/lib/site";
import { gerarPixCopiaECola } from "@/lib/pix";
import { supabase } from "@/lib/supabaseClient";
import { brl, type Presente } from "@/lib/types";
import { Botao } from "./ui";
import { MidiaPresente } from "./presenteCards";

export function PixModal({ presente, onClose }: { presente: Presente; onClose: () => void }) {
  const [valor, setValor] = useState<string>(presente.valor_sugerido.toFixed(2));
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [qr, setQr] = useState<string>("");
  const [copiado, setCopiado] = useState(false);
  const [status, setStatus] = useState<"idle" | "enviando" | "ok" | "erro">("idle");

  // Cota livre (valor_fixo === false): o convidado digita o valor. Demais itens: valor travado.
  const valorLivre = presente.valor_fixo === false;
  const valorNum = valorLivre
    ? Math.max(0, parseFloat(valor.replace(",", ".")) || 0)
    : Number(presente.valor_sugerido);

  const payload = useMemo(
    () =>
      gerarPixCopiaECola({
        chave: site.pix.chave,
        nome: site.pix.nome,
        cidade: site.pix.cidade,
        valor: valorNum,
        txid: presente.id.replace(/-/g, "").slice(0, 25),
      }),
    [valorNum, presente.id],
  );

  useEffect(() => {
    QRCode.toDataURL(payload, { margin: 1, width: 240 }).then(setQr).catch(() => setQr(""));
  }, [payload]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  async function copiar() {
    await navigator.clipboard.writeText(payload);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  async function registrar() {
    setStatus("enviando");
    const { error } = await supabase.from("presentes_recebidos").insert({
      presente_id: presente.id,
      presente_titulo: presente.titulo,
      nome_convidado: nome.trim() || "Anônimo",
      valor: valorNum,
      mensagem: mensagem.trim() || null,
    });
    setStatus(error ? "erro" : "ok");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-offwhite p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <MidiaPresente src={presente.imagem_url} alt={presente.titulo} className="h-11 w-11 shrink-0" />
            <div>
              <p className="eyebrow text-[10px] text-ameixa/80">Presentear com PIX</p>
              <h3 className="mt-1 font-[family-name:var(--font-titulo)] text-xl text-tinta">
                {presente.titulo}
              </h3>
            </div>
          </div>
          <button onClick={onClose} className="text-2xl leading-none text-tinta/50 hover:text-ameixa">
            ×
          </button>
        </div>

        {status === "ok" ? (
          <div className="py-10 text-center">
            <div className="text-5xl">💜</div>
            <p className="mt-4 font-[family-name:var(--font-corpo)] text-xl text-tinta">
              Muito obrigado, {nome.trim() || "de coração"}!
            </p>
            <p className="mt-2 font-[family-name:var(--font-corpo)] text-base text-tinta/70">
              Seu presente de {brl(valorNum)} foi registrado. Assim que conferirmos o PIX, tudo certo!
            </p>
            <Botao className="mt-6" onClick={onClose}>
              Fechar
            </Botao>
          </div>
        ) : (
          <>
            {valorLivre ? (
              <label className="mt-5 block">
                <span className="eyebrow text-[10px] text-tinta/60">Valor do presente</span>
                <div className="mt-1 flex items-center rounded-xl border border-lavanda/40 bg-white px-3">
                  <span className="text-tinta/60">R$</span>
                  <input
                    inputMode="decimal"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    className="w-full bg-transparent px-2 py-2.5 text-lg text-tinta outline-none"
                  />
                </div>
                <span className="mt-1 block font-[family-name:var(--font-corpo)] text-sm text-salvia-escuro">
                  Escolha o valor que quiser presentear 💜
                </span>
              </label>
            ) : (
              <div className="mt-5">
                <span className="eyebrow text-[10px] text-tinta/60">Valor do presente</span>
                <div className="mt-1 flex items-center justify-between rounded-xl border border-lavanda/25 bg-lavanda-suave/60 px-4 py-2.5">
                  <span className="font-[family-name:var(--font-titulo)] text-xl text-ameixa">
                    {brl(valorNum)}
                  </span>
                  <span className="eyebrow text-[9px] text-tinta/45">Valor da cota</span>
                </div>
              </div>
            )}

            {qr && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qr} alt="QR Code PIX" className="mx-auto mt-5 h-44 w-44 rounded-xl bg-white p-2" />
            )}

            <button
              onClick={copiar}
              className="mt-3 w-full truncate rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-center text-xs text-tinta/70 transition hover:bg-lavanda-suave"
              title="Clique para copiar o PIX copia e cola"
            >
              {copiado ? "✓ Código copiado!" : "Toque para copiar o PIX copia e cola"}
            </button>

            <div className="mt-5 space-y-3 border-t border-lavanda/20 pt-5">
              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
                className="w-full rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none placeholder:text-tinta/40"
              />
              <textarea
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                placeholder="Mensagem para os noivos (opcional)"
                rows={2}
                className="w-full resize-none rounded-xl border border-lavanda/40 bg-white px-3 py-2.5 text-tinta outline-none placeholder:text-tinta/40"
              />
              <Botao onClick={registrar} disabled={status === "enviando"} className="w-full">
                {status === "enviando" ? "Registrando..." : "Já fiz o PIX ✓"}
              </Botao>
              {status === "erro" && (
                <p className="text-center text-sm text-red-600">
                  Ops, não deu para registrar. Tente novamente.
                </p>
              )}
              <p className="text-center font-[family-name:var(--font-corpo)] text-sm text-tinta/50">
                O registro ajuda os noivos a agradecerem. A conferência do PIX é feita manualmente.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
