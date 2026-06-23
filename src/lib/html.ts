import { normalizeMediaUrl } from "@agencia/m2z-control";

/** Converte texto plano em HTML para EditableText. */
export function toHtml(text: string): string {
  if (!text) return "<p></p>";
  if (text.trim().startsWith("<")) return text;
  return `<p>${text}</p>`;
}

/** Extrai texto plano de HTML simples. */
export function fromHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").trim();
}

/** Normaliza valor de URL que pode ter vindo do snapshot como HTML. */
export function unwrapUrl(value: string): string {
  const plain = fromHtml(value).trim();
  if (!plain) return "";
  const candidate = plain.startsWith("http") || plain.startsWith("/") ? plain : value.trim();
  return normalizeMediaUrl(candidate);
}
