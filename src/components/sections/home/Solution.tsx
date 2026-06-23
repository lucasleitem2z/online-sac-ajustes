"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { HOME_CONTENT } from "@/data/home-content";

const { solution } = HOME_CONTENT;

export const SolutionSection = () => {
  return (
    <PageSection sectionId="solution" className="overflow-hidden" contentClassName={LAYOUT.sectionPadding}>
      <div className={cn(LAYOUT.container, "grid lg:grid-cols-2 gap-16 items-center")}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
            <Img
              path="solution.image"
              fallback={solution.image}
              alt="Operação On Line SAC"
              fill
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
              <Copy
                path="solution.mediaTitle"
                fallback={solution.mediaTitle}
                viewClassName="mb-2 block text-3xl font-bold text-white"
              />
              <Copy
                path="solution.mediaSubtitle"
                fallback={solution.mediaSubtitle}
                viewClassName="block text-blue-100"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2 space-y-8"
        >
          <Copy
            path="solution.title"
            fallback={solution.title}
            viewClassName="mb-4 block text-3xl font-bold text-text-main md:text-4xl"
          />

          <div className="space-y-6 text-lg leading-relaxed text-text-muted">
            <Copy
              path="solution.description"
              fallback={solution.description}
              viewClassName="block text-gray-800"
            />
            <div className="rounded-r-lg border-l-4 border-primary bg-gray-50 py-4 pl-6 italic text-gray-900">
              <Copy path="solution.details" fallback={solution.details} viewClassName="block" />
            </div>
          </div>
        </motion.div>
      </div>
    </PageSection>
  );
};
