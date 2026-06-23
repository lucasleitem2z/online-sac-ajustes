"use client";
import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { PageSection } from "@/components/editor/PageSection";
import { SAC_CONTENT } from "@/data/sac-content";

const { features } = SAC_CONTENT;
const ICON_FALLBACKS = ["MessageSquare", "Eye", "Users", "Cpu", "BarChart3", "Globe"];
const ITEM_COUNT = features.items.length;

export const SacFeatures = () => {
  return (
    <PageSection sectionId="features" contentClassName="text-white py-24">
      <div className={LAYOUT.container}>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Copy
            path="features.title"
            fallback={features.title}
            viewClassName="mb-4 block text-3xl font-bold md:text-4xl"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: ITEM_COUNT }, (_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors"
              >
                <LucideIcon
                  path={`features.items[${idx}].icon`}
                  colorPath={`features.items[${idx}].iconColor`}
                  bgColorPath={`features.items[${idx}].iconBgColor`}
                  fallback={ICON_FALLBACKS[idx] ?? "MessageSquare"}
                  defaultIcon={MessageSquare}
                  fallbackColor="#ffffff"
                  fallbackBgColor="#ea1232"
                  wrapperClassName="mb-4 flex h-12 w-12 items-center justify-center rounded-lg p-0 shadow-lg shadow-primary/30"
                  iconClassName="h-6 w-6"
                />
                <Copy
                  path={`features.items[${idx}].title`}
                  fallback={features.items[idx]?.title ?? ""}
                  viewClassName="mb-3 block text-xl font-bold"
                />
                <Copy
                  path={`features.items[${idx}].desc`}
                  fallback={features.items[idx]?.desc ?? ""}
                  viewClassName="block text-md leading-relaxed text-blue-100/90"
                />
              </motion.div>
            ))}
        </div>
      </div>
    </PageSection>
  );
};
