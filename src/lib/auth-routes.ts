/** Rota pública de login do cliente (dashboard / modo edição). */
export const LOGIN_PATH = "/login";

export function buildLoginUrl(returnTo?: string): string {
  if (!returnTo?.trim()) return LOGIN_PATH;
  return `${LOGIN_PATH}?returnTo=${encodeURIComponent(returnTo)}`;
}
