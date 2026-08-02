import { site } from "@/lib/site";
import { Ramo } from "@/components/ui/Ramo";
import { Countdown } from "./Countdown";
import { BotaoAgenda } from "./BotaoAgenda";

export function Hero() {
  const dia = "18";
  const mes = "Dezembro";
  const ano = "2026";
  return (
    <section id="topo" className="bg-vinheta relative flex min-h-screen items-center overflow-hidden px-6 pt-20">
      {/* glicínias em aquarela pendendo dos cantos (no mobile começam abaixo da nav) */}
      <Ramo n={3} className="-left-10 top-20 w-32 opacity-95 sm:-top-6 sm:w-80" />
      <Ramo n={2} flip className="-right-10 top-20 w-28 opacity-95 sm:-top-8 sm:w-72" />
      <Ramo n={4} className="-bottom-4 left-2 w-20 opacity-70 sm:w-28" />
      <Ramo n={4} flip className="-bottom-6 right-3 w-16 opacity-60 sm:w-24" />

      <div className="animate-surge relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <h1 className="font-[family-name:var(--font-script)] text-[2.8rem] leading-none text-tinta sm:text-7xl">
          {site.noiva} <span className="text-ameixa">&amp;</span> {site.noivo}
        </h1>

        <p className="eyebrow mt-12 text-sm text-tinta/70">Convidam para o seu casamento</p>

        {/* faixa de data no estilo do convite */}
        <div className="mt-5 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-ameixa/30" />
          <span className="eyebrow text-lg text-tinta">{mes}</span>
          <span className="font-[family-name:var(--font-titulo)] text-6xl text-ameixa">{dia}</span>
          <span className="eyebrow text-lg text-tinta">{ano}</span>
          <span className="h-px w-12 bg-ameixa/30" />
        </div>
        <p className="eyebrow mt-3 text-sm text-tinta/60">
          {site.diaSemana}, às {site.hora}
        </p>

        <div className="mt-10">
          <Countdown />
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#rsvp"
            className="eyebrow inline-flex rounded-full bg-ameixa px-8 py-3 text-xs text-offwhite shadow-sm transition hover:bg-[#5a3560]"
          >
            Confirmar presença
          </a>
          <BotaoAgenda />
        </div>
      </div>
    </section>
  );
}
