"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { usePageContextOptional } from "@/context/PageContext";

const INFRA_ITEM_COUNT = 6;
const INFRA_IMAGE_FALLBACKS = [
  "/images/home/img_01.jpg",
  "/images/home/img_02.jpeg",
  "/images/home/img_03.jpeg",
];

const ITEM_FALLBACKS = [
  "Call Center com operação multicanal.",
  "Laboratório de análise de produtos.",
  "Centro de distribuição e armazenamento inteligente.",
  "Frota própria para coletas e entregas.",
  "Sistemas digitais de monitoramento e controle.",
  "Equipe especializada em SAC, logística e pós-venda.",
];

export const InfrastructureSection = () => {
  const ctx = usePageContextOptional();
  const infrastructure = ctx?.state.infrastructure as
    | { items?: unknown[]; images?: unknown[] }
    | undefined;
  const itemCount = infrastructure?.items?.length ?? INFRA_ITEM_COUNT;

  return (
    <PageSection sectionId="infrastructure" id="estrutura" className="overflow-hidden" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Copy
              path="infrastructure.title"
              fallback="NOSSA ESTRUTURA"
              className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight"
            />

            <Copy
              path="infrastructure.subtitle"
              fallback="Uma operação preparada para atender marcas de todo o Brasil"
              className="text-lg text-text-muted mb-8 leading-relaxed"
            />

            <div className="grid gap-4">
              {Array.from({ length: itemCount }).map((_, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-secondary group-hover:text-white transition-colors" />
                  </div>

                  <Copy
                    path={`infrastructure.items[${idx}]`}
                    fallback={ITEM_FALLBACKS[idx] ?? ""}
                    className="font-medium text-gray-700 group-hover:text-gray-900 flex-1"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4 h-[600px] w-full"
          >
            <div className="relative row-span-2 rounded-3xl overflow-hidden shadow-2xl group">
              <Img
                path="infrastructure.images[0]"
                alt="Operação de Call Center On Line SAC"
                fill
                className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-110"
                fallback={INFRA_IMAGE_FALLBACKS[0]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none"></div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-xl group">
              <Img
                path="infrastructure.images[1]"
                alt="Centro de Distribuição"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                fallback={INFRA_IMAGE_FALLBACKS[1]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-xl group">
              <Img
                path="infrastructure.images[2]"
                alt="Frota Própria"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                fallback={INFRA_IMAGE_FALLBACKS[2]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageSection>
  );
};
