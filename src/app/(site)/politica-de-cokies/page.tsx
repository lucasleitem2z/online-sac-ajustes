import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { PoliticaCookiesContent } from "@/components/pages/PoliticaCookiesContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = {
  title: "Política de Cookies | On Line SAC",
  description: "Entenda como a On Line SAC utiliza cookies e protege seus dados.",
};

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("politica-de-cokies");
  return (
    <PageRoot slug="politica-de-cokies" initialPublished={initialPublished}>
      <PoliticaCookiesContent />
    </PageRoot>
  );
}
