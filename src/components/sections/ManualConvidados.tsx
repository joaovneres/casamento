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

const itens: ItemManual[] = [
  {
    icone: <IconTraje />,
    titulo: "O que vestir",
    texto:
      "O traje é esporte fino — capriche no look! Com carinho, pedimos que evitem branco e off-white, reservados à noiva.",
    dicas: [
      "Eles: terno ou blazer com calça social. Gravata fica a seu critério.",
      "Elas: vestido midi ou longo, ou um bom conjunto social elegante.",
      "Evite branco, off-white e nude muito claro — são tons da noiva.",
      "Aposte nos tons de lavanda, verde-sálvia e champanhe da nossa paleta. 💜",
    ],
  },
  {
    icone: <IconRelogio />,
    titulo: "Pontualidade",
    texto: `A cerimônia começa pontualmente às ${site.hora}. Chegue uns 30 minutos antes para se acomodar e não perder a entrada dos noivos.`,
    dicas: [
      `Portões abrem cerca de 30 min antes; a entrada da noiva é às ${site.hora} em ponto.`,
      "Considere o trânsito e o tempo para estacionar na hora de sair de casa.",
      "Chegando cedo você garante um bom lugar e recebe os noivos com calma. 😉",
    ],
  },
  {
    icone: <IconCelular />,
    titulo: "Cerimônia sem celular",
    texto:
      "Durante a cerimônia, deixe o celular no silencioso e guardado. Queremos ver o seu rosto, não a tela — os cliques ficam com os nossos fotógrafos.",
    dicas: [
      "Deixe o aparelho no silencioso — de preferência sem nem vibrar.",
      "Nada de fotos com flash: pode atrapalhar os registros oficiais.",
      "Não entre no corredor nem estenda o braço para filmar a entrada.",
      "As melhores fotos a gente compartilha com todos depois! 📸",
    ],
  },
  {
    icone: <IconCamera />,
    titulo: "Na festa, fotografe!",
    texto:
      "Na recepção é só alegria: dance, fotografe à vontade e marque os noivos. Vamos amar rever cada momento com vocês. 📸",
    dicas: [
      "Na recepção o celular está liberado: fotografe e grave à vontade.",
      "Marque os noivos nos stories para a gente repostar e guardar.",
      "Topou dançar? A pista é sua a noite inteira. 🕺💃",
    ],
  },
  {
    icone: <IconCoracao />,
    titulo: "Confirme sua presença",
    texto:
      "Confirme (e informe acompanhantes) na seção de confirmação aqui do site. Isso nos ajuda muito na organização do grande dia.",
    dicas: [
      "Confirme pelo menu “Confirmar” aqui mesmo no site.",
      "Informe quantos acompanhantes virão com você.",
      "Não vai poder vir? Avise também — ajuda demais na organização.",
      "Quanto antes confirmar, melhor conseguimos planejar tudo. 💜",
    ],
  },
  {
    icone: <IconPresente />,
    titulo: "Sua presença é tudo",
    texto:
      "O seu carinho já é o nosso maior presente. Se quiser nos abençoar além disso, temos a lista de presentes com contribuição via PIX.",
    dicas: [
      "A lista de presentes é apenas uma opção carinhosa, sem obrigação.",
      "As cotas têm valor sugerido, mas você escolhe quanto contribuir.",
      "O pagamento é via PIX, direto e simples, ali na seção “Presentes”.",
      "Cada contribuição vira memória da nossa lua de mel. 🌙💜",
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
