import { revalidatePath, revalidateTag } from "next/cache";
import { getClientIntegrationsEnv } from "@/lib/env";

/** Slugs que afetam o layout global (header/footer). */
const LAYOUT_SLUGS = new Set(["site-layout"]);

function pathForSlug(slug: string): string {
  if (slug === "home") return "/";
  return `/${slug}`;
}

/** Invalida cache Next.js após publicar no Sanity (tags + rotas). */
export function revalidateSanityContent(slug: string): void {
  const { siteId } = getClientIntegrationsEnv();
  revalidateTag(`sanity:${siteId}`, "max");
  revalidateTag(`sanity:${siteId}:${slug}`, "max");

  revalidatePath(pathForSlug(slug), "page");

  if (LAYOUT_SLUGS.has(slug)) {
    revalidatePath("/", "layout");
  }
}

export function sanityFetchTags(slug: string): string[] {
  const { siteId } = getClientIntegrationsEnv();
  return [`sanity:${siteId}`, `sanity:${siteId}:${slug}`];
}
