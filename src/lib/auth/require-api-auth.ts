export async function requireApiAuth(request: Request): Promise<boolean> {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return false;

  const apiOrigin =
    process.env.M2Z_API_ORIGIN ??
    process.env.API_ORIGIN ??
    "http://localhost:5000";

  try {
    const res = await fetch(`${apiOrigin.replace(/\/$/, "")}/api/auth/me`, {
      headers: { Authorization: authorization },
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}
