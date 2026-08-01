import { site } from "@/lib/site";
import { Secao, TituloSecao } from "./ui";

function Local({
  tipo,
  icone,
  local,
}: {
  tipo: string;
  icone: React.ReactNode;
  local: {
    nome: string;
    endereco: string;
    horario: string;
    maps: string;
    embed: string;
  };
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-lavanda/25 bg-white/70 shadow-sm">
      <div className="aspect-[16/10] w-full bg-perola">
        <iframe
          src={local.embed}
          title={`Mapa — ${local.nome}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
      <div className="flex flex-col items-center px-6 py-7 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lavanda-suave text-ameixa">
          {icone}
        </div>
        <p className="eyebrow mt-1 text-[10px] text-ameixa/80">{tipo}</p>
        <h3 className="mt-2 font-[family-name:var(--font-corpo)] text-lg text-tinta">
          Local: {local.nome}</h3>
        <p className="mt-2 font-[family-name:var(--font-corpo)] text-lg text-tinta">Horário: {local.horario}</p>
        {local.endereco && (
          <p className="mt-3 max-w-xs font-[family-name:var(--font-corpo)] text-lg leading-relaxed text-tinta/60">
            Endereço: {local.endereco}
          </p>
        )}
        <a
          href={local.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow mt-5 inline-flex rounded-full border border-ameixa/40 px-6 py-2.5 text-[11px] text-ameixa transition hover:bg-lavanda-suave"
        >
          Ver no mapa
        </a>
      </div>
    </div>
  );
}

const IconIgreja = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M12 2v6M9 5h6M4 22V11l8-4 8 4v11M4 22h16M10 22v-4a2 2 0 1 1 4 0v4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconTacas = (
  <svg viewBox="0 0 640 512" className="h-7 w-7" fill="currentColor" aria-hidden="true">
    <path d="M639.4 433.6c-8.4-20.4-31.8-30.1-52.2-21.6l-22.1 9.2-38.7-101.9c47.9-35 64.8-100.3 34.5-152.8L474.3 16c-8-13.9-25.1-19.7-40-13.6L320 49.8 205.7 2.4c-14.9-6.2-32-.3-40 13.6L79.1 166.5C48.9 219 65.7 284.3 113.6 319.2L74.9 421.1l-22.1-9.2c-20.4-8.5-43.7 1.2-52.2 21.6-1.7 4.1.2 8.8 4.3 10.5l162.3 67.4c4.1 1.7 8.7-.2 10.4-4.3 8.4-20.4-1.2-43.8-21.6-52.3l-22.1-9.2L173.3 342c4.4.5 8.8 1.3 13.1 1.3 51.7 0 99.4-33.1 113.4-85.3l20.2-75.4 20.2 75.4c14 52.2 61.7 85.3 113.4 85.3 4.3 0 8.7-.8 13.1-1.3L506 445.6l-22.1 9.2c-20.4 8.5-30.1 31.9-21.6 52.3 1.7 4.1 6.4 6 10.4 4.3L635.1 444c4-1.7 6-6.3 4.3-10.4zM275.9 162.1l-112.1-46.5 36.5-63.4 94.5 39.2-18.9 70.7zm88.2 0l-18.9-70.7 94.5-39.2 36.5 63.4-112.1 46.5z" />
  </svg>
);

export function Informacoes() {
  return (
    <Secao id="informacoes" className="bg-vinheta">
      <TituloSecao eyebrow="Onde e quando" titulo="Informações" eyebrowClassName="text-[15px]" />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Local tipo="Cerimônia" icone={IconIgreja} local={site.cerimonia} />
        <Local tipo="Recepção" icone={IconTacas} local={site.recepcao} />
      </div>
    </Secao>
  );
}
