"use client";
import { Btn } from "@/components/editor/Btn";
import { Microscope, ArrowRight } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { LOGISTICA_CONTENT } from "@/data/logistica-content";

const { lab } = LOGISTICA_CONTENT;

export const LogisticaLab = () => {
  return (
    <PageSection sectionId="lab" className="border-t border-gray-100" contentClassName="py-24">
      <div className={LAYOUT.container}>
        <div className="bg-secondary/5 rounded-3xl p-8 md:p-16 border border-secondary/10 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-primary">
            <Microscope size={32} />
          </div>

          <Copy
            path="lab.title"
            fallback={lab.title}
            viewClassName="mx-auto mb-6 block max-w-4xl text-3xl font-bold text-text-main md:text-4xl"
          />

          <Copy
            path="lab.description"
            fallback={lab.description}
            viewClassName="mx-auto mb-10 block max-w-3xl text-xl leading-relaxed text-gray-700"
          />

          <Btn
            path="lab.button"
            legacy={{ labelPath: "lab.cta" }}
            fallback={{
              label: lab.cta,
              action: "scroll_to_anchor",
              anchor: "contato",
              size: "lg",
            }}
            tracking={{ event: "clique_lab_logistica", category: "Logistica_LP", label: "CTA Lab" }}
          >
            <ArrowRight className="ml-2 w-5 h-5" />
          </Btn>
        </div>
      </div>
    </PageSection>
  );
};
