import { verifyBearerToken } from "@agencia/m2z-client-api";

/** Valida JWT in-process — funciona na Vercel sem loopback para localhost:5000. */
export async function requireApiAuth(request: Request): Promise<boolean> {
  const authorization = request.headers.get("authorization");
  const user = await verifyBearerToken(authorization);
  return Boolean(user);
}
