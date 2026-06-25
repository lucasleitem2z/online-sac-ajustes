import {
  connectDb,
  getPublishedSiteContent,
  publishSiteContent,
} from "@agencia/m2z-client-api";
import { getClientIntegrationsEnv } from "@/lib/env";

export async function publishPageToMongo<T extends object>(
  slug: string,
  snapshot: T,
  _authorization: string,
): Promise<{ publishedAt: string; storage: "mongodb" }> {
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
  await connectDb();
  const { siteId } = getClientIntegrationsEnv();
  const row = await getPublishedSiteContent(siteId, slug);
  return (row?.snapshot as T | undefined) ?? null;
}
