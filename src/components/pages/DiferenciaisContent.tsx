"use client";

import { EditableInternalHero } from "@/components/shared/EditableInternalHero";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContext } from "@/context/PageContext";
import { LAYOUT } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export function DiferenciaisContent() {
  const { state } = usePageContext();
  const items = (state.items as unknown[]) ?? [];

  return (
    <div className="flex flex-col w-full">
      <EditableInternalHero titlePath="hero.title" subtitlePath="hero.subtitle" />

      <PageSection sectionId="list" contentClassName={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((_, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-secondary">
                  <CheckCircle2 size={24} />
                </div>
                <Copy
                  path={`items[${idx}].title`}
                  viewClassName="text-xl font-bold text-text-main mb-3 block"
                />
                <Copy
                  path={`items[${idx}].desc`}
                  viewClassName="text-text-muted leading-relaxed text-sm block"
                />
              </div>
            ))}
          </div>
        </div>
      </PageSection>
    </div>
  );
}
