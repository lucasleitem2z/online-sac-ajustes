"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";

const { infrastructure } = SOLUCOES_CONTENT;
const ITEM_COUNT = infrastructure.items.length;
const IMAGE_COUNT = infrastructure.images.length;

export const SolucoesInfrastructure = () => {
  return (
    <PageSection sectionId="infrastructure" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Copy
              path="infrastructure.title"
              fallback={infrastructure.title}
              viewClassName="mb-6 block text-3xl font-bold text-text-main md:text-4xl"
            />
            <Copy
              path="infrastructure.subtitle"
              fallback={infrastructure.subtitle}
              viewClassName="mb-8 block text-xl text-text-muted"
            />
            <ul className="space-y-4">
              {Array.from({ length: ITEM_COUNT }, (_, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <Check className="h-6 w-6 rounded-full bg-primary/10 p-1 text-primary" />
                  <Copy
                    path={`infrastructure.items[${idx}]`}
                    fallback={infrastructure.items[idx] ?? ""}
                    viewClassName="block text-lg text-text-muted"
                  />
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="grid h-[500px] grid-cols-2 grid-rows-2 gap-4">
            {Array.from({ length: IMAGE_COUNT }, (_, idx) => (
              <motion.div
                key={idx}
                className={cn(
                  "relative overflow-hidden rounded-2xl shadow-lg",
                  idx === 0 ? "col-span-2 row-span-1" : "col-span-1 row-span-1",
                )}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: (idx + 1) * 0.1 }}
                viewport={{ once: true }}
              >
                <Img
                  path={`infrastructure.images[${idx}]`}
                  fallback={infrastructure.images[idx] ?? ""}
                  alt={`Infraestrutura ${idx + 1}`}
                  fill
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageSection>
  );
};
