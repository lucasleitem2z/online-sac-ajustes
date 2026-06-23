"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Btn } from "@/components/editor/Btn";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { cn, LAYOUT } from "@/lib/utils";
import { SAC_CONTENT } from "@/data/sac-content";

const { whatsapp } = SAC_CONTENT;

export function SacWhatsappSection() {
  return (
    <PageSection sectionId="whatsapp" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Copy
              path="whatsapp.title"
              fallback={whatsapp.title}
              viewClassName="block text-3xl font-bold text-text-main md:text-4xl"
            />
            <Copy
              path="whatsapp.description"
              fallback={whatsapp.description}
              viewClassName="block text-lg leading-relaxed text-text-muted"
            />
            <Copy
              path="whatsapp.description2"
              fallback={whatsapp.description2}
              viewClassName="block text-lg leading-relaxed text-text-muted"
            />
            <Copy
              path="whatsapp.description3"
              fallback={whatsapp.description3}
              viewClassName="block text-lg leading-relaxed text-text-muted"
            />
            <Btn
              path="whatsapp.button"
              legacy={{ labelPath: "whatsapp.cta" }}
              fallback={{
                label: whatsapp.cta,
                action: "scroll_to_anchor",
                anchor: "contato",
                size: "lg",
              }}
              tracking={{ event: "clique_whatsapp_sac", category: "SAC_LP", label: "CTA WhatsApp" }}
            >
              <ArrowRight className="ml-2 h-5 w-5" />
            </Btn>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl"
          >
            <Img
              path="whatsapp.image"
              fallback={whatsapp.image}
              alt="Atendimento WhatsApp On Line SAC"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </PageSection>
  );
}
