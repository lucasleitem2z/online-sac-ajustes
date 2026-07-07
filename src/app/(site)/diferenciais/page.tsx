import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { DiferenciaisContent } from "@/components/pages/DiferenciaisContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = { title: "Diferenciais | On Line SAC" };

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("diferenciais");
  return (
    <PageRoot slug="diferenciais" initialPublished={initialPublished}>
      <DiferenciaisContent />
    </PageRoot>
  );
}
