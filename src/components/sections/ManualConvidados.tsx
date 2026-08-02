import { site } from "@/lib/site";
import { Secao, TituloSecao } from "@/components/ui";
import {
  IconCamera,
  IconCelular,
  IconCoracao,
  IconPresente,
  IconRelogio,
  IconTraje,
} from "@/components/ui/icons";
import { ManualCard, type ItemManual } from "./ManualCard";

const coresEvitar = [
  { nome: "Branco", cor: "#ffffff" },
  { nome: "Off-white", cor: "#faf6f0" },
  { nome: "Nude claro", cor: "#e8cebf" },
  { nome: "Lavanda", cor: "#c8a2c8" },
  { nome: "Verde Tiffany", cor: "#81d8d0" },
];

function BlocoCores({
  cores,
  rodape,
}: {
  cores: { nome: string; cor: string }[];
  rodape?: string;
}) {
  return (
    <div>
      <p className="font-[family-name:var(--font-corpo)] text-base text-tinta">
        Evite estas cores:
      </p>
      <div className="mx-auto mt-4 flex w-fit flex-col items-start gap-4">
        {cores.map((c) => (
          <div key={c.nome} className="flex items-center gap-3">
            <span
              className="h-14 w-14 shrink-0 rounded-lg border border-tinta/20"
              style={{ backgroundColor: c.cor }}
            />
            <span className="font-[family-name:var(--font-corpo)] text-lg text-tinta">{c.nome}</span>
          </div>
        ))}
      </div>
      {rodape && (
        <p className="mt-4 font-[family-name:var(--font-corpo)] text-base text-tinta">{rodape}</p>
      )}
    </div>
  );
}

const itens: ItemManual[] = [
  {
    icone: <IconCoracao />,
    titulo: "Confirme sua presença",
    texto:
      "Confirme sua presença aqui pelo site, com o código do seu convite. Isso nos ajuda muito na organização do grande dia.",
    dicas: [
      "Use o código do convite que você recebeu, na seção “Confirmar”.",
      "Marque quem vai e quem não vai da sua família.",
      "Não vai poder vir? Avise também — ajuda demais na organização.",
    ],
  },
  {
    icone: <IconTraje />,
    titulo: "O que vestir",
    texto: "O traje é esporte fino — capriche no look! Toque para ver as cores a evitar.",
    dicas: [
      <BlocoCores key="c1" cores={coresEvitar.slice(0, 2)} />,
      <BlocoCores key="c2" cores={coresEvitar.slice(2, 4)} />,
      <BlocoCores
        key="c3"
        cores={coresEvitar.slice(4)}
      />,
    ],
  },
  {
    icone: <IconRelogio />,
    titulo: "Pontualidade",
    texto: `A cerimônia começa pontualmente às ${site.hora}. Chegue uns 30 minutos antes para se acomodar e não perder a entrada dos noivos.`,
    dicas: [
      `Portões abrem cerca de 30 min antes; a entrada da noiva é às ${site.hora} em ponto.`,
      "Considere o trânsito e o tempo para estacionar na hora de sair de casa.",
    ],
  },
  {
    icone: <IconCelular />,
    titulo: "Cerimônia sem celular",
    texto:
      "Durante a cerimônia, deixe o celular no silencioso e guardado. Queremos que você aproveite cada instante com a gente, sem a preocupação de registrar — isso a gente deixa com os nossos fotógrafos.",
    dicas: [
      "Deixe o aparelho no silencioso — de preferência sem nem vibrar.",
      "Nada de fotos com flash: pode atrapalhar os registros oficiais.",
      "Não entre no corredor nem estenda o braço para filmar a entrada.",
    ],
  },
  {
    icone: <IconCamera />,
    titulo: "Na festa, fotografe!",
    texto:
      "Na recepção é só alegria: dance, fotografe à vontade e marque os noivos. Vamos amar rever cada momento com vocês.",
    dicas: [
      "Na recepção o celular está liberado: fotografe e grave à vontade.",
      "Marque os noivos nos stories para a gente repostar e guardar.",
    ],
  },
  {
    icone: <IconPresente />,
    titulo: "Sua presença é tudo",
    texto:
      "O seu carinho já é o nosso maior presente. Se quiser nos abençoar além disso, temos a lista de presentes com contribuição via PIX.",
    dicas: [
      "A lista de presentes é apenas uma opção carinhosa, sem obrigação.",
      "Os presentes têm valor sugerido, mas você escolhe quanto contribuir.",
      "O pagamento é via PIX, direto e simples, na seção “Presentes”.",
    ],
  },
];

export function ManualConvidados() {
  return (
    <Secao id="manual" className="bg-perola">
      <TituloSecao eyebrow="Combinados para o grande dia" titulo="Manual dos Convidados" />
      <p className="mx-auto mt-4 max-w-xl text-center font-[family-name:var(--font-corpo)] text-base text-tinta/60">
        Arraste para o lado e toque em cada card para ver as dicas e exemplos.
      </p>
      <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {itens.map((it) => (
          <div key={it.titulo} className="w-[20rem] shrink-0 snap-start">
            <ManualCard item={it} />
          </div>
        ))}
      </div>
    </Secao>
  );
}
