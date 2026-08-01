import { site } from "@/lib/site";
import { Secao, TituloSecao } from "./ui";
import { ManualCard, type ItemManual } from "./ManualCard";

const IconTraje = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M12 5.5a2 2 0 1 1 2 2c-1.1 0-2 .7-2 1.9v.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 10 3.7 16.3c-.9.7-.4 2 .7 2h15.2c1.1 0 1.6-1.3.7-2L12 10z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconRelogio = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconCelular = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" strokeLinecap="round" />
    <path d="M4 4l16 16" strokeLinecap="round" />
  </svg>
);
const IconCamera = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 8h3l1.7-2h6.6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" strokeLinejoin="round" />
    <circle cx="12" cy="13" r="3.2" />
  </svg>
);
const IconCoracao = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M12 20s-7-4.35-9.4-8.5C1.2 8.4 3 5 6.4 5c2 0 3.3 1.2 5.6 3.5C14.3 6.2 15.6 5 17.6 5 21 5 22.8 8.4 21.4 11.5 19 15.65 12 20 12 20z" strokeLinejoin="round" />
  </svg>
);
const IconPresente = (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="4" y="9" width="16" height="11" rx="1" />
    <path d="M3 9h18M12 9v11M12 9S9.8 3.6 7.4 4.7C5.6 5.5 7 9 12 9zm0 0s2.2-5.4 4.6-4.3C18.4 5.5 17 9 12 9z" strokeLinejoin="round" />
  </svg>
);

const itens: ItemManual[] = [
  {
    icone: IconTraje,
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
    icone: IconRelogio,
    titulo: "Pontualidade",
    texto: `A cerimônia começa pontualmente às ${site.hora}. Chegue uns 30 minutos antes para se acomodar e não perder a entrada dos noivos.`,
    dicas: [
      `Portões abrem cerca de 30 min antes; a entrada da noiva é às ${site.hora} em ponto.`,
      "Considere o trânsito e o tempo para estacionar na hora de sair de casa.",
      "Chegando cedo você garante um bom lugar e recebe os noivos com calma. 😉",
    ],
  },
  {
    icone: IconCelular,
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
    icone: IconCamera,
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
    icone: IconCoracao,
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
    icone: IconPresente,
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
