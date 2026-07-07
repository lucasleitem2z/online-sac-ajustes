"use client";

import { LAYOUT, ensurePeriod } from "@/lib/utils";
import { SITE_CONTENT } from "@/data/site-content";
import { IconBox } from "@/components/shared/IconBox";
import { PageSection } from "@/components/editor/PageSection";
import { CheckCircle2 } from "lucide-react";

export function DiferenciaisGrid() {
  return (
    <PageSection sectionId="list" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONTENT.differentials.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white p-8 rounded-2xl border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:border-primary/20 hover:-translate-y-1 transition-all duration-300"
            >
              <IconBox icon={CheckCircle2} variant="secondary" size="md" className="mb-6" />
              <h3 className="text-xl font-bold text-text-main mb-3 group-hover:text-secondary transition-colors">
                {ensurePeriod(item.title)}
              </h3>
              <p className="text-text-muted leading-relaxed text-sm">{ensurePeriod(item.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
