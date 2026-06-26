"use client";

import { useEffect, type ReactNode } from "react";
import { EditModeGuard } from "@agencia/m2z-dashboard";
import { useEditMode, useM2ZDashboard } from "@/lib/m2z";
import { LOGIN_PATH } from "@/lib/auth-routes";

export function PageEditorShell({
  children,
  snapshot,
}: {
  children: ReactNode;
  snapshot?: unknown;
}) {
  const dashboard = useM2ZDashboard();
  const {
    PreviewViewportBar,
    SitePreviewFrame,
    writePreviewSnapshot,
  } = dashboard;
  const { isEditUrlActive, isEditEnabled, isEditorSession } = useEditMode();
  const { widthPx } = dashboard.usePreviewViewport();
  const history = dashboard.useSiteEditHistoryOptional();

  const isPreviewSession = isEditUrlActive && isEditorSession && !isEditEnabled;
  const useIframe = isPreviewSession && widthPx !== null;

  useEffect(() => {
    if (!isPreviewSession) return;
    const data = snapshot ?? history?.getPresentSnapshot();
    if (data) writePreviewSnapshot(data);
  }, [isPreviewSession, snapshot, history, writePreviewSnapshot]);

  return (
    <EditModeGuard loginPath={LOGIN_PATH}>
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
