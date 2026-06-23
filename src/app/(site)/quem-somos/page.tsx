import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { QuemSomosContent } from "@/components/pages/QuemSomosContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = { title: "Quem Somos | On Line SAC" };

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("quem-somos");
  return (
    <PageRoot slug="quem-somos" initialPublished={initialPublished}>
      <QuemSomosContent />
    </PageRoot>
  );
}
