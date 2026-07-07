import { getClientIntegrationsEnv } from "@/lib/env";
import { getSanityClient, getSanityWriteClient } from "./client";
import { revalidateSanityContent, sanityFetchTags } from "./revalidate";

const SITE_PAGE_QUERY = `*[_type == "sitePage" && siteId == $siteId && slug == $slug][0]{
  snapshot,
  publishedAt
}`;

export function isSanityPermissionError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const statusCode = (error as { statusCode?: number }).statusCode;
  if (statusCode === 403) return true;
  const message = error instanceof Error ? error.message : String(error);
  return (
    message.includes("Insufficient permissions") ||
    message.includes("permission \"create\"")
  );
}

export function formatSanityError(error: unknown): string {
  if (!error || typeof error !== "object") {
    return error instanceof Error ? error.message : "Erro desconhecido no Sanity";
  }

  const statusCode = (error as { statusCode?: number }).statusCode;
  const message = error instanceof Error ? error.message : String(error);

  if (
    statusCode === 403 ||
    message.includes("Insufficient permissions") ||
    message.includes("permission \"create\"")
  ) {
    return (
      "Token Sanity sem permissão de escrita. Crie um token Editor em sanity.io/manage."
    );
  }

  if (message.includes("Unknown document type") || message.includes("sitePage")) {
    return "Tipo sitePage ausente no Sanity. Rode: pnpm sanity:deploy-schema.";
  }

  return message;
}

function documentId(siteId: string, slug: string): string {
  return `sitePage-${siteId}-${slug}`;
}

export async function loadPublishedPageSnapshot<T>(
  slug: string,
): Promise<T | null> {
  const client = getSanityClient();
  if (!client) return null;

  const { siteId } = getClientIntegrationsEnv();
  const row = await client.fetch<{ snapshot?: T } | null>(
    SITE_PAGE_QUERY,
    { siteId, slug },
    { next: { tags: sanityFetchTags(slug) } },
  );

  return row?.snapshot ?? null;
}

export async function publishPageSnapshot<T extends object>(
  slug: string,
  snapshot: T,
): Promise<{ publishedAt: string; documentId: string }> {
  const client = getSanityWriteClient();
  if (!client) {
    throw new Error(
      "Sanity não configurado. Defina SANITY_PROJECT_ID e SANITY_WRITE_TOKEN.",
    );
  }

  const { siteId } = getClientIntegrationsEnv();
  const publishedAt = new Date().toISOString();
  const id = documentId(siteId, slug);

  const doc = {
    _id: id,
    _type: "sitePage",
    siteId,
    slug,
    snapshot,
    publishedAt,
  };

  try {
    await client.createOrReplace(doc);
  } catch (error) {
    if (isSanityPermissionError(error)) throw error;
    throw new Error(formatSanityError(error));
  }

  revalidateSanityContent(slug);

  return { publishedAt, documentId: id };
}
