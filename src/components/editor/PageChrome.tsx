"use client";

import { useEffect } from "react";
import {
  DEFAULT_PROJECT_COLOR_PALETTE,
  useEditMode,
  useM2ZDashboard,
} from "@/lib/m2z";
import { usePageContext } from "@/context/PageContext";
import { PAGE_TITLES } from "@/lib/snapshots/defaults";

export function PageChrome() {
  const dash = useM2ZDashboard();
  const { SiteEditorToolbar, SiteSettingsPanel } = dash;
  const { isEditUrlActive, isEditorSession, isEditEnabled } = useEditMode();
  const {
    slug,
    state,
    updatePalette,
    settingsOpen,
    setSettingsOpen,
    isDirty,
    isPublishing,
    publishError,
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
          onSettingsClick={() => setSettingsOpen(true)}
          publishLabel={publishLabel}
          publishDisabled={!isDirty || isPublishing}
          onPublish={() => {
            void publish();
          }}
        />
        {publishError ? (
          <p
            role="alert"
            className="fixed bottom-4 left-1/2 z-[9999] max-w-md -translate-x-1/2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800 shadow-lg"
          >
            {publishError}
          </p>
        ) : null}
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
