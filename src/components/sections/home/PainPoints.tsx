"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContextOptional } from "@/context/PageContext";
const PAIN_ITEM_COUNT = 6;

export const PainPointsSection = () => {
  const ctx = usePageContextOptional();
  const items = (ctx?.state.painPoints as { items?: unknown[] } | undefined)?.items;
  const itemCount = items?.length ?? PAIN_ITEM_COUNT;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const fallbacks = [
    "Processos manuais que consomem horas da equipe",
    "Falta de visibilidade dos dados em tempo real",
    "Sistemas antigos que não conversam entre si",
    "Dependência excessiva de planilhas complexas",
    "Dificuldade em treinar novos colaboradores",
    "Perda de vendas por falta de agilidade no atendimento",
  ];

  return (
    <PageSection sectionId="painPoints" className="relative overflow-hidden" contentClassName={LAYOUT.sectionPadding}>
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-60 pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>

      <div className={LAYOUT.container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Copy
            path="painPoints.topTitle"
            fallback="Sinais de Alerta"
            className="text-red-500 font-bold tracking-widest text-sm uppercase mb-3 block"
          />

          <Copy
            path="painPoints.title"
            fallback="Sinais que sua operação está travada"
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight"
          />

          <Copy
            path="painPoints.subtitle"
            fallback="Identifique os gargalos que estão impedindo seu crescimento escalável hoje."
            className="text-lg text-gray-800"
          />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {Array.from({ length: itemCount }).map((_, idx) => {
            return (
              <motion.div
                key={idx}
                variants={itemAnim}
                whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 group transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <LucideIcon
                    path={`painPoints.items[${idx}].icon`}
                    colorPath={`painPoints.items[${idx}].iconColor`}
                    bgColorPath={`painPoints.items[${idx}].iconBgColor`}
                    fallback={
                      ["Clock", "EyeOff", "Unplug", "FileSpreadsheet", "Users", "TrendingDown"][idx] ??
                      "Clock"
                    }
                    defaultIcon={Clock}
                  />

                  <Copy
                    path={`painPoints.items[${idx}].text`}
                    fallback={fallbacks[idx] ?? ""}
                    className="text-gray-900 font-lg leading-relaxed transition-colors flex-1"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </PageSection>
  );
};
