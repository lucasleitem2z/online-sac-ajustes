import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { SolucoesContent } from "@/components/pages/SolucoesContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = { title: "Soluções | On Line SAC" };

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("solucoes");
  return (
    <PageRoot slug="solucoes" initialPublished={initialPublished}>
      <SolucoesContent />
    </PageRoot>
  );
}
