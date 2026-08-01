export type Presente = {
  id: string;
  titulo: string;
  descricao: string | null;
  emoji: string | null;
  imagem_url: string | null;
  valor_sugerido: number;
  categoria: string | null;
  ordem: number;
  ativo: boolean;
  // Agrupa "partes" de um mesmo presente caro (ex.: cafeteira → válvula, jato de ar…). Null = item avulso.
  grupo: string | null;
  // false = o convidado escolhe o valor e gera o QR (cota livre). true = valor travado.
  valor_fixo: boolean;
  // Simbólico: item já foi presenteado. Hoje marcado na conferência do PIX no /admin.
  // TODO: substituir por confirmação automática via integração de pagamento PIX (webhook).
  presenteado: boolean;
};

export type Recado = {
  id: string;
  nome: string;
  mensagem: string;
  aprovado: boolean;
  criado_em: string;
};

export type Confirmacao = {
  id: string;
  nome: string;
  vai_comparecer: boolean;
  qtd_acompanhantes: number;
  mensagem: string | null;
  criado_em: string;
};

export type PresenteRecebido = {
  id: string;
  presente_id: string | null;
  presente_titulo: string | null;
  nome_convidado: string;
  valor: number;
  mensagem: string | null;
  conferido: boolean;
  criado_em: string;
};

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
