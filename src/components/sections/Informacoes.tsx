import { site } from "@/lib/site";
import { Secao, TituloSecao } from "@/components/ui";
import { IconIgreja, IconTacas } from "@/components/ui/icons";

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

export function Informacoes() {
  return (
    <Secao id="informacoes" className="bg-vinheta">
      <TituloSecao eyebrow="Onde e quando" titulo="Informações" eyebrowClassName="text-[15px]" />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Local tipo="Cerimônia" icone={<IconIgreja />} local={site.cerimonia} />
        <Local tipo="Recepção" icone={<IconTacas />} local={site.recepcao} />
      </div>
    </Secao>
  );
}
