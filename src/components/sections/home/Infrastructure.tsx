"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { ItemList } from "@/components/editor/ItemList";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { unwrapUrl } from "@/lib/html";

const INFRA_IMAGE_FALLBACKS = [
  "/images/home/img_01.jpg",
  "/images/home/img_02.jpeg",
  "/images/home/img_03.jpeg",
] as const;

const ITEM_FALLBACKS = [
  "Call center com operação multicanal integrada pelo app FALE",
  "Laboratório de análise de produtos",
  "Centro de distribuição e armazenamento inteligente",
  "Frota própria para coletas e entregas",
  "Sistemas digitais de monitoramento e controle",
  "Equipe especializada em SAC, logística e pós-venda",
];

function InfraImage({
  index,
  alt,
  priority = false,
}: {
  index: number;
  alt: string;
  priority?: boolean;
}) {
  const ctx = usePageContextOptional();
  const path = `infrastructure.images[${index}]`;
  const fallback = INFRA_IMAGE_FALLBACKS[index];
  const raw = ctx ? getAtPathSimple(ctx.state, path) || fallback : fallback;
  const src = unwrapUrl(raw) || fallback;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 300px, 50vw"
      className="object-cover"
      unoptimized={index === 0}
    />
  );
}

export const InfrastructureSection = () => {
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

            <ItemList
              path="infrastructure.items"
              listClassName="grid gap-4"
              itemClassName="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
              itemViewClassName="font-medium text-gray-700 group-hover:text-gray-900"
              fallbackItems={ITEM_FALLBACKS}
              renderMarker={() => (
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-secondary group-hover:text-white transition-colors" />
                </div>
              )}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid h-[600px] w-full grid-cols-2 grid-rows-2 gap-4"
          >
            <div className="relative row-span-2 min-h-0 overflow-hidden rounded-2xl">
              <InfraImage
                index={0}
                alt="Operação de Call Center On Line SAC"
                priority
              />
            </div>

            <div className="relative min-h-0 overflow-hidden rounded-2xl">
              <InfraImage index={1} alt="Centro de Distribuição" />
            </div>

            <div className="relative min-h-0 overflow-hidden rounded-2xl">
              <InfraImage index={2} alt="Frota Própria" />
            </div>
          </motion.div>
        </div>
      </div>
    </PageSection>
  );
};