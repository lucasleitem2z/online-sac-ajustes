"use client";

import { PageProvider } from "@/context/PageContext";
import { PageChrome } from "@/components/editor/PageChrome";
import { PageEditorShell } from "@/components/editor/PageEditorShell";
import type { PageSlug } from "@/lib/snapshots/defaults";
import type { PageSnapshot } from "@/context/PageContext";
import type { ReactNode } from "react";

export function PageRoot({
  slug,
  initialPublished,
  children,
}: {
  slug: PageSlug;
  initialPublished?: PageSnapshot | null;
  children: ReactNode;
}) {
  return (
    <PageProvider slug={slug} initialPublished={initialPublished}>
      <PageChrome />
      <PageEditorShell>{children}</PageEditorShell>
    </PageProvider>
  );
}
