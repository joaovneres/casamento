export type Presente = {
  id: string;
  titulo: string;
  descricao: string | null;
  imagem_url: string | null;
  valor_sugerido: number;
  categoria: string | null;
  ordem: number;
  ativo: boolean;
  // false = o convidado escolhe o valor e gera o QR (cota livre). true = valor travado.
  valor_fixo: boolean;
  // Simbólico: item já foi presenteado. Hoje marcado na conferência do PIX no /admin.
  // TODO: substituir por confirmação automática via integração de pagamento PIX (webhook).
  presenteado: boolean;
  // true = aparece na vitrine (carrossel) da home. A lista /presentes mostra todos os ativos.
  destaque: boolean;
};

export type Recado = {
  id: string;
  nome: string;
  mensagem: string;
  aprovado: boolean;
  publico: boolean; // false = só para os noivos (não aparece no mural)
  curtidas: number; // likes do público — ordena o mural (maior primeiro)
  criado_em: string;
};

// Planejamento interno dos noivos (orçamento/buffet). Não é exposto ao público.
// adulto = pagante integral | meia = criança paga meia | gratis = criança não pagante
export type TipoConvidado = "adulto" | "meia" | "gratis";

export const TIPOS_CONVIDADO: { id: TipoConvidado; label: string; curto: string }[] = [
  { id: "adulto", label: "Adulto", curto: "Adulto" },
  { id: "meia", label: "Criança (paga meia)", curto: "Meia" },
  { id: "gratis", label: "Criança (não paga)", curto: "Não paga" },
];

export type Convidado = {
  id: string;
  nome: string;
  confirmado: boolean | null; // null = pendente | true = vai | false = não vai
  tipo?: TipoConvidado; // padrão "adulto" (ver TIPOS_CONVIDADO)
  respondido_em?: string | null;
  ordem?: number;
};

export type Convite = {
  id: string;
  codigo: string;
  rotulo: string | null;
  telefone?: string | null; // contato do grupo/família (só no /admin)
  enviado?: boolean; // controle interno dos noivos (só no /admin)
  criado_em?: string;
  convidados: Convidado[];
};

export type PresenteRecebido = {
  id: string;
  presente_id: string | null;
  presente_titulo: string | null;
  nome_convidado: string;
  valor: number;
  mensagem: string | null;
  conferido: boolean;
  arquivado?: boolean; // "não recebido": escondido da lista, mas mantido na base
  criado_em: string;
};

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Categorias de presente (lista pré-selecionada no /admin). Mantém os valores
// exatamente como estão no banco. Categoria fica só na organização interna —
// não é exibida ao público (ver CardPresente).
export const CATEGORIAS_PRESENTE: string[] = [
  "Modo Zoeira",
  "Romântica",
  "Casa Nova",
  "Cozinha",
  "Tech & Casa",
  "Bem-estar",
  "Fé & Devoção",
  "Lua de Mel",
  "Especial",
];
