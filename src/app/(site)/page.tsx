import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { HomeContent } from "@/components/pages/HomeContent";
import type { PageSnapshot } from "@/context/PageContext";

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("home");
  return (
    <PageRoot slug="home" initialPublished={initialPublished}>
      <HomeContent />
    </PageRoot>
  );
}
