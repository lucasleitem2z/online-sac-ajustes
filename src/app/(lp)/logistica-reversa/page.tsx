import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { LogisticaReversaContent } from "@/components/pages/LogisticaReversaContent";
import type { PageSnapshot } from "@/context/PageContext";

export default async function LogisticaPage() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("logistica-reversa");
  return (
    <PageRoot slug="logistica-reversa" initialPublished={initialPublished}>
      <LogisticaReversaContent />
    </PageRoot>
  );
}
