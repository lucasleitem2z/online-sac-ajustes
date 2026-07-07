"use client";
import { motion } from "framer-motion";
import { Btn } from "@/components/editor/Btn";
import { ArrowRight, PackageCheck } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { LpSolutionMedia } from "@/components/editor/LpSolutionMedia";
import { SectionBadge } from "@/components/editor/SectionBadge";
import { PROMOCIONAL_CONTENT } from "@/data/promocional-content";

const { solution } = PROMOCIONAL_CONTENT;
const DESCRIPTION_COUNT = solution.description.length;

export const PromoSolution = () => {
  return (
    <PageSection sectionId="solution" className="overflow-hidden" contentClassName={LAYOUT.sectionPadding}>
      <div className={cn(LAYOUT.container, "grid lg:grid-cols-2 gap-16 items-center")}>
        <motion.div
          className="order-2 lg:order-1 space-y-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <SectionBadge
            path="solution.badge"
            fallback={solution.badge}
            icon={PackageCheck}
          />
          <Copy
            path="solution.title"
            fallback={solution.title}
            viewClassName="mb-6 block text-3xl font-bold text-secondary md:text-4xl"
          />

          <div className="space-y-4 text-lg leading-relaxed text-text-muted">
            {Array.from({ length: DESCRIPTION_COUNT }, (_, i) => (
              <Copy
                key={i}
                path={`solution.description[${i}]`}
                fallback={solution.description[i] ?? ""}
                viewClassName="block text-lg leading-relaxed text-text-muted"
              />
            ))}
          </div>

          <div className="pt-6">
            <Btn
              path="solution.button"
              legacy={{ labelPath: "solution.cta" }}
              fallback={{
                label: solution.cta,
                action: "scroll_to_anchor",
                anchor: "contato",
                size: "lg",
              }}
              tracking={{ event: "clique_solucao_promo", category: "Promo_LP", label: "CTA Meio" }}
            >
              <ArrowRight className="ml-2 w-5 h-5" />
            </Btn>
          </div>
        </motion.div>

        <LpSolutionMedia
          imageFallback={solution.image}
          imageAlt="Armazém de Logística Promocional"
          captionTitleFallback={solution.imageCaption.title}
          captionSubtitleFallback={solution.imageCaption.subtitle}
        />
      </div>
    </PageSection>
  );
};
