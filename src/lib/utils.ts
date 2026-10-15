/** Join class names, dropping falsy values. Keeps dependencies at zero. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
