import {
  isSanityPermissionError,
  loadPublishedPageSnapshot,
  publishPageSnapshot,
} from "@/lib/sanity/site-page";
import { loadPageFromMongo, publishPageToMongo } from "./mongo-fallback";

export type PublishResult = {
  publishedAt: string;
  storage: "sanity" | "mongodb";
  documentId?: string;
  warning?: string;
};

export async function loadPublishedPage<T>(slug: string): Promise<T | null> {
  const fromSanity = await loadPublishedPageSnapshot<T>(slug);
  if (fromSanity) return fromSanity;
  return loadPageFromMongo<T>(slug);
}

export async function publishPage<T extends object>(
  slug: string,
  snapshot: T,
  authorization: string,
): Promise<PublishResult> {
  try {
    const sanity = await publishPageSnapshot(slug, snapshot);
    return {
      publishedAt: sanity.publishedAt,
      storage: "sanity",
      documentId: sanity.documentId,
    };
  } catch (error) {
    if (!isSanityPermissionError(error)) {
      throw error instanceof Error ? error : new Error(String(error));
    }

    const mongo = await publishPageToMongo(slug, snapshot, authorization);
    return {
      publishedAt: mongo.publishedAt,
      storage: "mongodb",
      warning:
        "Sanity sem permissão de escrita — conteúdo salvo no MongoDB.",
    };
  }
}
