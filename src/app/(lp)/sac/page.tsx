import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { SacContent } from "@/components/pages/SacContent";
import type { PageSnapshot } from "@/context/PageContext";

export default async function SacPage() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("sac");
  return (
    <PageRoot slug="sac" initialPublished={initialPublished}>
      <SacContent />
    </PageRoot>
  );
}
