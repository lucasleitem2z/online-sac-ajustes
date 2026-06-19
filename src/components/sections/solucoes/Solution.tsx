"use client";
import { motion } from "framer-motion";
import { Btn } from "@/components/editor/Btn";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { LpSolutionMedia } from "@/components/editor/LpSolutionMedia";
import { SectionBadge } from "@/components/editor/SectionBadge";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";

const { solution } = SOLUCOES_CONTENT;
const DESCRIPTION_COUNT = solution.description.length;

export const SolucoesSolution = () => {
  return (
    <PageSection sectionId="solution" className="overflow-hidden" contentClassName={LAYOUT.sectionPadding}>
      <div className={cn(LAYOUT.container, "grid lg:grid-cols-2 gap-16 items-center")}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1 space-y-6"
        >
          <SectionBadge path="solution.badge" fallback={solution.badge} icon={ShieldCheck} />
          <Copy
            path="solution.title"
            fallback={solution.title}
            viewClassName="mb-6 block text-3xl font-bold text-secondary md:text-4xl"
          />
          <div className="space-y-4 text-lg leading-relaxed text-gray-600">
            {Array.from({ length: DESCRIPTION_COUNT }, (_, i) => (
              <Copy
                key={i}
                path={`solution.description[${i}]`}
                fallback={solution.description[i] ?? ""}
                viewClassName="block text-lg leading-relaxed text-gray-600"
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
              tracking={{ event: "clique_solucao_solucoes", category: "SOLUCOES_LP", label: "CTA Meio" }}
            >
              <ArrowRight className="ml-2 w-5 h-5" />
            </Btn>
          </div>
        </motion.div>
        <LpSolutionMedia
          imageFallback={solution.image}
          imageAlt="Operação On Line SAC"
          captionTitleFallback={solution.imageCaption.title}
          captionSubtitleFallback={solution.imageCaption.subtitle}
          captionTitleClass="text-2xl"
        />
      </div>
    </PageSection>
  );
};
