import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { TrabalheConoscoContent } from "@/components/pages/TrabalheConoscoContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = { title: "Trabalhe Conosco | On Line SAC" };

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("trabalhe-conosco");
  return (
    <PageRoot slug="trabalhe-conosco" initialPublished={initialPublished}>
      <TrabalheConoscoContent />
    </PageRoot>
  );
}
