"use client";

import { EditableInternalHero } from "@/components/shared/EditableInternalHero";
import { Copy } from "@/components/editor/Copy";
import { Btn } from "@/components/editor/Btn";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContext } from "@/context/PageContext";
import { LAYOUT } from "@/lib/utils";
import { Check } from "lucide-react";

const LP_HREFS = ["/sac", "/logistica-reversa", "/logistica-promocional"];

export function SolucoesContent() {
  const { state } = usePageContext();
  const items = (state.items as Array<{ items?: unknown[] }>) ?? [];

  return (
    <div className="flex flex-col w-full">
      <EditableInternalHero titlePath="hero.title" subtitlePath="hero.subtitle" />

      <div className="flex flex-col gap-0">
        {items.map((item, idx) => {
          const bulletItems = item.items ?? [];

          return (
            <PageSection
              key={idx}
              sectionId={`items-${idx}`}
              contentClassName="py-20"
            >
              <div className={LAYOUT.container}>
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-10">
                    <Copy
                      path={`items[${idx}].title`}
                      viewClassName="text-3xl font-bold text-text-main mb-4 block"
                    />
                    <Copy
                      path={`items[${idx}].desc`}
                      viewClassName="text-lg text-text-muted block"
                    />
                  </div>

                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="grid md:grid-cols-2 gap-y-4 gap-x-8">
                      {bulletItems.map((_, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <Copy
                            path={`items[${idx}].items[${i}]`}
                            viewClassName="text-text-muted font-medium block"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 text-center pt-8 border-t border-gray-100">
                      <Btn
                        path={`items[${idx}].button`}
                        fallback={{
                          label: "SAIBA MAIS DETALHES",
                          href: LP_HREFS[idx] ?? "/sac",
                          variant: "outline",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </PageSection>
          );
        })}
      </div>
    </div>
  );
}
