"use client";
import { motion } from "framer-motion";
import { Frown } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Btn } from "@/components/editor/Btn";
import { Copy } from "@/components/editor/Copy";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { PageSection } from "@/components/editor/PageSection";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";

const { painPoints } = SOLUCOES_CONTENT;
const ITEM_COUNT = painPoints.items.length;

export const SolucoesPainPoints = () => {
  return (
    <PageSection sectionId="painPoints" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-3xl mx-auto mb-16">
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
              className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-red-400 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <LucideIcon
                  path={`painPoints.items[${idx}].icon`}
                  colorPath={`painPoints.items[${idx}].iconColor`}
                  bgColorPath={`painPoints.items[${idx}].iconBgColor`}
                  fallback="Frown"
                  defaultIcon={Frown}
                  fallbackColor="#ef4444"
                  fallbackBgColor="#fef2f2"
                  wrapperClassName="rounded-full p-2"
                  iconClassName="h-6 w-6"
                />
                <Copy
                  path={`painPoints.items[${idx}].title`}
                  fallback={painPoints.items[idx]?.title ?? ""}
                  viewClassName="block text-lg font-bold text-text-main"
                />
              </div>
              <Copy
                path={`painPoints.items[${idx}].desc`}
                fallback={painPoints.items[idx]?.desc ?? ""}
                viewClassName="block text-sm leading-relaxed text-text-muted"
              />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Btn
            path="painPoints.button"
            legacy={{ labelPath: "painPoints.cta" }}
            fallback={{
              label: painPoints.cta,
              action: "scroll_to_anchor",
              anchor: "contato",
              variant: "outline",
              size: "lg",
            }}
            className="text-lg px-10 py-6"
            tracking={{ event: "clique_painpoints_solucoes", category: "SOLUCOES_LP", label: "CTA PainPoints" }}
          />
        </div>
      </div>
    </PageSection>
  );
};
