import { site } from "@/lib/site";
import { Ornamento } from "@/components/ui/Florais";

export function Historia() {
  return (
    <section id="historia" className="scroll-mt-20 bg-lavanda-suave px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Ornamento className="h-5 w-40 text-salvia" />
        <blockquote className="mt-8 font-[family-name:var(--font-corpo)] text-2xl italic leading-relaxed text-tinta sm:text-3xl lg:text-4xl">
          “{site.versiculo}”
        </blockquote>
        <cite className="eyebrow mt-6 text-[13.2px] not-italic text-ameixa/80">{site.versiculoRef}</cite>

        <p className="eyebrow mt-14 text-[15px] text-ameixa/80">Com a benção de seus pais</p>
        <div className="mt-6 grid w-full gap-8 sm:grid-cols-2">
          {site.pais.map((p) => (
            <div key={p.lado}>
              <p className="eyebrow text-[12.5px] text-salvia-escuro">{p.lado}</p>
              {p.nomes.map((n) => (
                <p key={n} className="font-[family-name:var(--font-corpo)] text-[22.5px] text-tinta">
                  {n}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
