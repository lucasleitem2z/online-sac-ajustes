"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  DEFAULT_PROJECT_COLOR_PALETTE,
  useEditMode,
  useM2ZDashboard,
} from "@/lib/m2z";
import { usePageContext } from "@/context/PageContext";
import { PAGE_TITLES } from "@/lib/snapshots/defaults";
import { EDITOR_PAGES } from "@/lib/site-pages";

export function PageChrome() {
  const dash = useM2ZDashboard();
  const { SiteEditorToolbar, SiteSettingsPanel } = dash;
  const { isEditUrlActive, isEditorSession, isEditEnabled } = useEditMode();
  const pathname = usePathname();
  const {
    slug,
    state,
    updatePalette,
    settingsOpen,
    setSettingsOpen,
    isDirty,
    isPublishing,
    publish,
  } = usePageContext();

  const publishLabel = isPublishing ? "Publicando…" : isDirty ? "Publicar" : "Publicado";

  useEffect(() => {
    if (isEditEnabled) {
      document.documentElement.dataset.m2zEdit = "true";
      return () => {
        delete document.documentElement.dataset.m2zEdit;
      };
    }
    delete document.documentElement.dataset.m2zEdit;
  }, [isEditEnabled]);

  if (isEditUrlActive && isEditorSession) {
    return (
      <>
        <SiteEditorToolbar
          pageTitle={PAGE_TITLES[slug]}
          pages={EDITOR_PAGES}
          currentPagePath={pathname ?? "/"}
          onSettingsClick={() => setSettingsOpen(true)}
          publishLabel={publishLabel}
          publishDisabled={!isDirty || isPublishing}
          onPublish={() => {
            void publish();
          }}
        />
        <SiteSettingsPanel
          open={settingsOpen}
          palette={state.theme ?? DEFAULT_PROJECT_COLOR_PALETTE}
          onPaletteChange={updatePalette}
          onClose={() => setSettingsOpen(false)}
        />
      </>
    );
  }

  return null;
}
