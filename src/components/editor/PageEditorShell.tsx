"use client";

import { useEffect, type ReactNode } from "react";
import {
  PreviewViewportBar,
  SitePreviewFrame,
  useEditMode,
  usePreviewViewport,
  useSiteEditHistoryOptional,
  writePreviewSnapshot,
} from "@agencia/m2z-dashboard";
import { EditModeGuard } from "@/components/editor/EditModeGuard";

export function PageEditorShell({
  children,
  snapshot,
}: {
  children: ReactNode;
  snapshot?: unknown;
}) {
  const { isEditUrlActive, isEditEnabled, isEditorSession } = useEditMode();
  const { widthPx } = usePreviewViewport();
  const history = useSiteEditHistoryOptional();

  const isPreviewSession = isEditUrlActive && isEditorSession && !isEditEnabled;
  const useIframe = isPreviewSession && widthPx !== null;

  useEffect(() => {
    if (!isPreviewSession) return;
    const data = snapshot ?? history?.getPresentSnapshot();
    if (data) writePreviewSnapshot(data);
  }, [isPreviewSession, snapshot, history]);

  return (
    <EditModeGuard>
      {useIframe && widthPx ? (
        <>
          <PreviewViewportBar />
          <SitePreviewFrame
            widthPx={widthPx}
            snapshot={snapshot ?? history?.getPresentSnapshot()}
          />
        </>
      ) : (
        <>
          {isPreviewSession ? <PreviewViewportBar /> : null}
          {children}
        </>
      )}
    </EditModeGuard>
  );
}
