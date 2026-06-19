"use client";
import { motion } from "framer-motion";
import { XOctagon } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { PageSection } from "@/components/editor/PageSection";
import { PROMOCIONAL_CONTENT } from "@/data/promocional-content";

const { painPoints } = PROMOCIONAL_CONTENT;
const ICON_FALLBACKS = ["XOctagon", "SearchX", "Layers", "DollarSign", "TrendingDown", "Frown"];
const ITEM_COUNT = painPoints.items.length;

export const PromoPainPoints = () => {
  return (
    <PageSection sectionId="painPoints" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Copy
            path="painPoints.badge"
            fallback={painPoints.badge}
            viewClassName="mb-3 block text-sm font-bold uppercase tracking-widest text-red-500"
          />
          <Copy
            path="painPoints.title"
            fallback={painPoints.title}
            viewClassName="mb-4 block text-3xl font-bold text-text-main md:text-4xl"
          />
          <Copy
            path="painPoints.subtitle"
            fallback={painPoints.subtitle}
            viewClassName="block text-xl text-text-muted"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: ITEM_COUNT }, (_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-red-200 hover:shadow-lg transition-all group"
              >
                <div className="flex items-start gap-4">
                  <LucideIcon
                    path={`painPoints.items[${idx}].icon`}
                    colorPath={`painPoints.items[${idx}].iconColor`}
                    bgColorPath={`painPoints.items[${idx}].iconBgColor`}
                    fallback={ICON_FALLBACKS[idx] ?? "XOctagon"}
                    defaultIcon={XOctagon}
                    fallbackColor="#ef4444"
                    fallbackBgColor="#fef2f2"
                    wrapperClassName="rounded-lg p-2 group-hover:bg-red-100"
                    iconClassName="h-6 w-6"
                  />
                  <div className="min-w-0 flex-1">
                    <Copy
                      path={`painPoints.items[${idx}].title`}
                      fallback={painPoints.items[idx]?.title ?? ""}
                      viewClassName="mb-2 block text-lg font-bold text-text-main transition-colors group-hover:text-red-600"
                    />
                    <Copy
                      path={`painPoints.items[${idx}].desc`}
                      fallback={painPoints.items[idx]?.desc ?? ""}
                      viewClassName="block text-sm leading-relaxed text-text-muted"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </PageSection>
  );
};
