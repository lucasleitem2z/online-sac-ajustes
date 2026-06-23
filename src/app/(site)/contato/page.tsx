import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { ContatoContent } from "@/components/pages/ContatoContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = { title: "Contato | On Line SAC" };

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("contato");
  return (
    <PageRoot slug="contato" initialPublished={initialPublished}>
      <ContatoContent />
    </PageRoot>
  );
}
