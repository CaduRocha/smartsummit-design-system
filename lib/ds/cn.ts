/** Junta classes condicionalmente (sem dependência extra). */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
