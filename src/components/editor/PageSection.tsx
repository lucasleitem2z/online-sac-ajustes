"use client";

import type { SectionBackgroundConfig } from "@agencia/m2z-control";
import { useM2ZControl, useM2ZDashboard, useM2ZEditMode } from "@/lib/m2z";
import { usePageContextOptional } from "@/context/PageContext";
import { getSectionBackgroundsForSlug } from "@/lib/section-backgrounds";
import { m2zConfig } from "@/lib/m2z-config";

interface PageSectionProps {
  sectionId: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
  contentClassName?: string;
  minHeight?: string | number;
}

/** Section com fundo editável (`EditableSection` + snapshot `sectionBackgrounds`). */
export function PageSection({
  sectionId,
  children,
  id,
  className,
  contentClassName,
  minHeight,
}: PageSectionProps) {
  const {
    EditableSection,
    createDefaultSectionBackground,
    createImageUploadHandler,
  } = useM2ZControl();
  const { getStoredToken } = useM2ZDashboard();
  const mode = useM2ZEditMode();
  const ctx = usePageContextOptional();

  const slugDefaults = ctx ? getSectionBackgroundsForSlug(ctx.slug) : {};
  const backgrounds = (ctx?.state.sectionBackgrounds ?? {}) as Record<
    string,
    SectionBackgroundConfig
  >;
  const background =
    backgrounds[sectionId] ??
    slugDefaults[sectionId] ??
    createDefaultSectionBackground({ kind: "solid", color: "#ffffff" });

  const uploadHandler = createImageUploadHandler({
    apiBaseUrl: m2zConfig.baseUrl,
    siteId: m2zConfig.siteId,
    getToken: getStoredToken,
  });

  if (!ctx) {
    return (
      <section id={id} className={className}>
        <div className={contentClassName}>{children}</div>
      </section>
    );
  }

  return (
    <EditableSection
      id={id}
      mode={mode}
      background={background}
      onBackgroundChange={(patch) => ctx.patchSectionBackground(sectionId, patch)}
      onImageUpload={uploadHandler}
      className={className}
      contentClassName={contentClassName}
      minHeight={minHeight}
    >
      {children}
    </EditableSection>
  );
}
