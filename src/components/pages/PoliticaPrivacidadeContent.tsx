"use client";

import { EditableInternalHero } from "@/components/shared/EditableInternalHero";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContext } from "@/context/PageContext";
import { LAYOUT } from "@/lib/utils";

export function PoliticaPrivacidadeContent() {
  const { state } = usePageContext();
  const sections = (state.sections as unknown[]) ?? [];

  return (
    <div className="flex flex-col w-full">
      <EditableInternalHero titlePath="hero.title" />

      <PageSection sectionId="content" contentClassName={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="max-w-4xl mx-auto space-y-12 text-text-muted text-lg leading-relaxed">
            {sections.map((_, idx) => (
              <div key={idx} className="space-y-4">
                <Copy
                  path={`sections[${idx}].title`}
                  viewClassName="text-2xl font-bold text-text-main block"
                />
                <Copy path={`sections[${idx}].body`} viewClassName="block" />
              </div>
            ))}
          </div>
        </div>
      </PageSection>
    </div>
  );
}
