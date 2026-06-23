import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { SolucoesGeraisContent } from "@/components/pages/SolucoesGeraisContent";
import type { PageSnapshot } from "@/context/PageContext";

export default async function SolucoesPage() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("solucoes-gerais");
  return (
    <PageRoot slug="solucoes-gerais" initialPublished={initialPublished}>
      <SolucoesGeraisContent />
    </PageRoot>
  );
}
