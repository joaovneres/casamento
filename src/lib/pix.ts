// Gerador de "PIX Copia e Cola" (BR Code / padrão EMV do Banco Central).
// Gera um payload estático com a chave do casal e o valor definido pelo convidado.

function tlv(id: string, value: string): string {
  const len = value.length.toString().padStart(2, "0");
  return `${id}${len}${value}`;
}

// Remove acentos e caracteres não-ASCII (exigência do BR Code) e limita o tamanho.
function sanitize(text: string, max: number): string {
  return text
    .normalize("NFD")
    .replace(/[^A-Za-z0-9 ]/g, "")
    .toUpperCase()
    .trim()
    .slice(0, max);
}

function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function gerarPixCopiaECola(params: {
  chave: string;
  nome: string;
  cidade: string;
  valor?: number;
  txid?: string;
}): string {
  const { chave, nome, cidade, valor, txid } = params;

  const merchantAccount = tlv("26", tlv("00", "br.gov.bcb.pix") + tlv("01", chave));
  const additionalData = tlv("62", tlv("05", txid && txid.length ? sanitize(txid, 25) : "***"));

  const payload =
    tlv("00", "01") +
    merchantAccount +
    tlv("52", "0000") +
    tlv("53", "986") +
    (valor && valor > 0 ? tlv("54", valor.toFixed(2)) : "") +
    tlv("58", "BR") +
    tlv("59", sanitize(nome, 25) || "RECEBEDOR") +
    tlv("60", sanitize(cidade, 15) || "BRASIL") +
    additionalData +
    "6304";

  return payload + crc16(payload);
}
