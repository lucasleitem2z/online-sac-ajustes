import { loadPublishedPage } from "@/lib/content/page-store";
import type { PageSnapshot } from "@/context/PageContext";
import { SiteLayoutClient } from "./SiteLayoutClient";

export async function SiteLayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialPublished = (await loadPublishedPage("site-layout")) as PageSnapshot | null;
  return (
    <SiteLayoutClient initialPublished={initialPublished}>
      {children}
    </SiteLayoutClient>
  );
}
