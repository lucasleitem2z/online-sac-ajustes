import { getClientIntegrationsEnv } from "@/lib/env";

function isNextProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

function apiOrigin(): string {
  return (
    process.env.M2Z_API_ORIGIN ??
    process.env.API_ORIGIN ??
    "http://localhost:5000"
  ).replace(/\/$/, "");
}

async function loadMongoClientApi() {
  return import("@agencia/m2z-client-api");
}

export async function publishPageToMongo<T extends object>(
  slug: string,
  snapshot: T,
  _authorization: string,
): Promise<{ publishedAt: string; storage: "mongodb" }> {
  const { connectDb, publishSiteContent } = await loadMongoClientApi();
  await connectDb();
  const { siteId } = getClientIntegrationsEnv();
  const result = await publishSiteContent(
    siteId,
    slug,
    snapshot as Record<string, unknown>,
  );
  return { publishedAt: result.publishedAt, storage: "mongodb" };
}

export async function loadPageFromMongo<T>(slug: string): Promise<T | null> {
  if (isNextProductionBuild()) return null;

  const { siteId } = getClientIntegrationsEnv();

  try {
    const { connectDb, getPublishedSiteContent } = await loadMongoClientApi();
    await connectDb();
    const row = await getPublishedSiteContent(siteId, slug);
    return (row?.snapshot as T | undefined) ?? null;
  } catch {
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
}
