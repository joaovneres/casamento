import type { Convite } from "@/lib/types";

// Link para a seção de confirmação de presença (RSVP por código) na home.
export const LINK_RSVP = "https://casamento-geovana-joao.vercel.app/#rsvp";

// Placeholders disponíveis no template da mensagem de convite (uso no /admin).
export const PLACEHOLDERS: { chave: string; descricao: string }[] = [
  { chave: "[nome_familia]", descricao: "Rótulo/nome da família do convite" },
  { chave: "[codigo]", descricao: "Código de confirmação do convite" },
  { chave: "[convidados]", descricao: "Lista de nomes do convite" },
  { chave: "[link]", descricao: "Link para confirmar presença" },
];

// Texto padrão (usado quando os noivos ainda não salvaram um personalizado).
export const MENSAGEM_PADRAO =
  "Olá! Com muita alegria, gostaríamos de convidar [nome_familia] para o nosso casamento.\n\n" +
  "Confirme sua presença pelo código [codigo] em [link]";

// Substitui os placeholders pelos dados reais do convite.
export function montarMensagem(template: string, convite: Convite): string {
  const nomes = convite.convidados.map((g) => g.nome).join(", ");
  return template
    .replaceAll("[nome_familia]", convite.rotulo ?? "sua família")
    .replaceAll("[codigo]", convite.codigo)
    .replaceAll("[convidados]", nomes)
    .replaceAll("[link]", LINK_RSVP);
}
