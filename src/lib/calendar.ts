// Geração de link "Adicionar à agenda": Google Agenda + arquivo .ics (Apple/Outlook).
import { site } from "./site";

const TITULO = `Casamento de ${site.casal}`;
const DURACAO_H = 6; // cerimônia + recepção (estimativa)

const inicio = new Date(site.dataISO);
const fim = new Date(inicio.getTime() + DURACAO_H * 3600_000);

// Local: usa o endereço escrito da cerimônia se existir; senão, o nome.
const local = site.cerimonia.endereco
  ? `${site.cerimonia.nome} — ${site.cerimonia.endereco}`
  : site.cerimonia.nome;

const descricao =
  `Cerimônia às ${site.hora} — ${site.cerimonia.nome}. ` +
  `Recepção ${site.recepcao.horario} — ${site.recepcao.nome}. ` +
  `Confirme presença e veja todos os detalhes no site.`;

// Formato UTC compacto exigido pelos calendários: YYYYMMDDTHHMMSSZ
function utc(d: Date): string {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function googleAgendaUrl(): string {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: TITULO,
    dates: `${utc(inicio)}/${utc(fim)}`,
    details: descricao,
    location: local,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export function icsConteudo(): string {
  const esc = (s: string) => s.replace(/[\\,;]/g, (m) => "\\" + m).replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//casamento-geovana-joao//PT-BR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:casamento-${utc(inicio)}@geovana-joao`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(inicio)}`,
    `DTEND:${utc(fim)}`,
    `SUMMARY:${esc(TITULO)}`,
    `DESCRIPTION:${esc(descricao)}`,
    `LOCATION:${esc(local)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function baixarIcs(): void {
  const blob = new Blob([icsConteudo()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "casamento-geovana-e-joao.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
