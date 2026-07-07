import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { LogisticaPromocionalContent } from "@/components/pages/LogisticaPromocionalContent";
import type { PageSnapshot } from "@/context/PageContext";

export default async function PromocionalPage() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("logistica-promocional");
  return (
    <PageRoot slug="logistica-promocional" initialPublished={initialPublished}>
      <LogisticaPromocionalContent />
    </PageRoot>
  );
}
