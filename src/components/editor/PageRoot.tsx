"use client";

import { useEditSessionActive } from "@/lib/m2z/edit-session";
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
  const editSession = useEditSessionActive();

  return (
    <PageProvider slug={slug} initialPublished={initialPublished}>
      {editSession ? <PageChrome /> : null}
      {editSession ? (
        <PageEditorShell>{children}</PageEditorShell>
      ) : (
        children
      )}
    </PageProvider>
  );
}
