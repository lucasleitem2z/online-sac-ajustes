"use client";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { PROMOCIONAL_CONTENT } from "@/data/promocional-content";

const { benefits } = PROMOCIONAL_CONTENT;
const ITEM_COUNT = benefits.items.length;

export const PromoBenefits = () => {
  return (
    <PageSection sectionId="benefits" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="text-center mb-16">
          <Copy
            path="benefits.title"
            fallback={benefits.title}
            viewClassName="mb-4 block text-3xl font-bold text-text-main md:text-4xl"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {Array.from({ length: ITEM_COUNT }, (_, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-blue-700/10 flex items-center justify-center shrink-0 text-blue-700 mt-1">
                <CheckCircle strokeWidth={2.5} size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <Copy
                  path={`benefits.items[${idx}].title`}
                  fallback={benefits.items[idx]?.title ?? ""}
                  viewClassName="mb-2 block text-xl font-bold text-text-main"
                />
                <Copy
                  path={`benefits.items[${idx}].desc`}
                  fallback={benefits.items[idx]?.desc ?? ""}
                  viewClassName="block text-lg leading-relaxed text-gray-700"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageSection>
  );
};
