/** Normaliza flags booleanas do snapshot (evita `Boolean("false") === true`). */
export function parseBooleanFlag(value: unknown, fallback = false): boolean {
  if (typeof value === "boolean") return value;
  if (value === 1 || value === "1" || value === "true") return true;
  if (value === 0 || value === "false" || value === "" || value == null) return false;
  if (typeof value === "string") {
    const plain = value.replace(/<[^>]+>/g, "").trim().toLowerCase();
    if (plain === "true" || plain === "1" || plain === "sim") return true;
    if (plain === "false" || plain === "0" || plain === "não" || plain === "nao") return false;
  }
  return fallback;
}
