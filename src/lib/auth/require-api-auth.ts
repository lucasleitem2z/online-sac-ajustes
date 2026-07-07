/** Valida JWT in-process — funciona na Vercel sem loopback para localhost:5000. */
export async function requireApiAuth(request: Request): Promise<boolean> {
  const authorization = request.headers.get("authorization");
  const { verifyBearerToken } = await import("@agencia/m2z-client-api");
  const user = await verifyBearerToken(authorization);
  return Boolean(user);
}
