import { getClientIntegrationsEnv } from "@/lib/env";

function apiOrigin(): string {
  return (
    process.env.M2Z_API_ORIGIN ??
    process.env.API_ORIGIN ??
    "http://localhost:5000"
  ).replace(/\/$/, "");
}

export async function publishPageToMongo<T extends object>(
  slug: string,
  snapshot: T,
  authorization: string,
): Promise<{ publishedAt: string; storage: "mongodb" }> {
  const { siteId } = getClientIntegrationsEnv();
  const response = await fetch(
    `${apiOrigin()}/api/content/${encodeURIComponent(siteId)}/pages/${encodeURIComponent(slug)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: authorization,
      },
      body: JSON.stringify({ snapshot }),
    },
  );

  if (!response.ok) {
    let message = `Falha ao salvar no MongoDB (${response.status})`;
    try {
      const body = (await response.json()) as { message?: string };
      if (body.message) message = body.message;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  const data = (await response.json()) as { publishedAt: string };
  return { publishedAt: data.publishedAt, storage: "mongodb" };
}

export async function loadPageFromMongo<T>(slug: string): Promise<T | null> {
  const { siteId } = getClientIntegrationsEnv();
  try {
    const response = await fetch(
      `${apiOrigin()}/api/content/${encodeURIComponent(siteId)}/pages/${encodeURIComponent(slug)}`,
      { cache: "no-store" },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as { snapshot?: T | null };
    return data.snapshot ?? null;
  } catch {
    return null;
  }
}
