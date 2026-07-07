import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { PoliticaPrivacidadeContent } from "@/components/pages/PoliticaPrivacidadeContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = {
  title: "Política de Privacidade | On Line SAC",
  description: "Saiba como a On Line SAC protege seus dados pessoais e garante sua privacidade.",
};

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("politica-de-privacidade");
  return (
    <PageRoot slug="politica-de-privacidade" initialPublished={initialPublished}>
      <PoliticaPrivacidadeContent />
    </PageRoot>
  );
}
