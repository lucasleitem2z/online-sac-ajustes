"use client";

import type { SectionBackgroundConfig } from "@agencia/m2z-control";
import { EditableSection, createDefaultSectionBackground } from "@agencia/m2z-control";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { useM2ZControl, useM2ZDashboard } from "@/lib/m2z";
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

function resolveBackground(
  ctx: ReturnType<typeof usePageContextOptional>,
  sectionId: string,
): SectionBackgroundConfig {
  const slugDefaults = ctx ? getSectionBackgroundsForSlug(ctx.slug) : {};
  const backgrounds = (ctx?.state.sectionBackgrounds ?? {}) as Record<
    string,
    SectionBackgroundConfig
  >;
  return (
    backgrounds[sectionId] ??
    slugDefaults[sectionId] ??
    createDefaultSectionBackground({ kind: "solid", color: "#ffffff" })
  );
}

function PageSectionView({
  sectionId,
  children,
  id,
  className,
  contentClassName,
  minHeight,
}: PageSectionProps) {
  const ctx = usePageContextOptional();
  const background = resolveBackground(ctx, sectionId);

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
      mode="view"
      background={background}
      className={className}
      contentClassName={contentClassName}
      minHeight={minHeight}
    >
      {children}
    </EditableSection>
  );
}

function PageSectionEdit(props: PageSectionProps) {
  const { sectionId, children, id, className, contentClassName, minHeight } = props;
  const { EditableSection, createImageUploadHandler } = useM2ZControl();
  const { getStoredToken } = useM2ZDashboard();
  const mode = useEditAwareMode();
  const ctx = usePageContextOptional();
  const background = resolveBackground(ctx, sectionId);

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

/** Section com fundo editável (`EditableSection` + snapshot `sectionBackgrounds`). */
export function PageSection(props: PageSectionProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <PageSectionView {...props} />;
  return <PageSectionEdit {...props} />;
}
