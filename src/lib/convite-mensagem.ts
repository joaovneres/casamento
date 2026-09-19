import type { Convite } from "@/lib/types";

// Link para a seção de confirmação de presença (RSVP por código) na home.
export const LINK_RSVP = "https://casamento-geovana-joao.vercel.app/#rsvp";

// Placeholders disponíveis no template da mensagem de convite (uso no /admin).
// Os marcadores com barra ([singular|plural]) concordam com o número de
// convidados do convite — vale para qualquer par, não só os listados aqui.
export const PLACEHOLDERS: { chave: string; descricao: string }[] = [
  { chave: "[nome_familia]", descricao: "Rótulo/nome da família do convite" },
  { chave: "[codigo]", descricao: "Código de confirmação do convite" },
  { chave: "[convidados]", descricao: "Nomes do convite (nome1, nome2 e nome3)" },
  { chave: "[link]", descricao: "Link para confirmar presença" },
  { chave: "[você|vocês]", descricao: "Um convidado: você | vários: vocês" },
  { chave: "[Confirme|Confirmem]", descricao: "Verbo no singular ou no plural" },
];

// Texto padrão (usado quando os noivos ainda não salvaram um personalizado).
export const MENSAGEM_PADRAO =
  "Olá, [convidados]! Com muita alegria, gostaríamos de convidar [você|vocês] " +
  "para o nosso casamento.\n\n" +
  "[Confirme|Confirmem] sua presença com o código [codigo] em [link]";

// Junta os nomes em linguagem natural: "Ana" | "Ana e Bruno" | "Ana, Bruno e Carla".
export function listarNomes(nomes: string[]): string {
  const limpos = nomes.map((n) => n.trim()).filter(Boolean);
  if (limpos.length <= 1) return limpos[0] ?? "";
  return `${limpos.slice(0, -1).join(", ")} e ${limpos[limpos.length - 1]}`;
}

// Resolve os pares [singular|plural] conforme o número de convidados.
function concordar(texto: string, plural: boolean): string {
  return texto.replace(/\[([^[\]|]*)\|([^[\]|]*)\]/g, (_, sing, plur) => (plural ? plur : sing));
}

// Substitui os placeholders pelos dados reais do convite.
export function montarMensagem(template: string, convite: Convite): string {
  const nomes = convite.convidados.map((g) => g.nome);
  return concordar(template, nomes.length > 1)
    .replaceAll("[nome_familia]", convite.rotulo ?? "sua família")
    .replaceAll("[codigo]", convite.codigo)
    .replaceAll("[convidados]", listarNomes(nomes))
    .replaceAll("[link]", LINK_RSVP);
}
