import { Suspense } from "react";
import { loadPublishedPage } from "@/lib/content/page-store";
import { PageRoot } from "@/components/editor/PageRoot";
import { ObrigadoContent } from "@/components/pages/ObrigadoContent";
import type { PageSnapshot } from "@/context/PageContext";

export const metadata = {
  title: "Obrigado pelo contato | On Line SAC",
  description: "Agradecemos seu contato. Nossa equipe retornará em breve.",
};

export default async function Page() {
  const initialPublished = await loadPublishedPage<PageSnapshot>("obrigado");
  return (
    <PageRoot slug="obrigado" initialPublished={initialPublished}>
      <Suspense>
        <ObrigadoContent />
      </Suspense>
    </PageRoot>
  );
}
