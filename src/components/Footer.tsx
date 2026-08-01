import Image from "next/image";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ameixa px-6 py-14 text-center text-offwhite">
      <Image
        src="/logo-branco.png"
        alt={`Monograma ${site.casal}`}
        width={440}
        height={457}
        className="mx-auto h-auto w-28 opacity-95"
      />
      <p className="mt-4 font-[family-name:var(--font-script)] text-4xl">{site.casal}</p>
      <p className="eyebrow mt-3 text-[11px] text-offwhite/70">
        {site.dataExtenso} · {site.hora}
      </p>
      <p className="mt-6 font-[family-name:var(--font-corpo)] text-base text-offwhite/60">
        Feito com amor para celebrar o nosso grande dia.
      </p>
    </footer>
  );
}
