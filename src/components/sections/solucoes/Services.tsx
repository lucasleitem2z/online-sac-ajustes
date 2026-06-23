"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";

const { services } = SOLUCOES_CONTENT;
const ITEM_COUNT = services.items.length;

export const SolucoesServices = () => {
  return (
    <PageSection sectionId="services" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Copy
            path="services.title"
            fallback={services.title}
            viewClassName="mb-4 block text-3xl font-bold text-text-main md:text-4xl"
          />
        </div>

        <div className="space-y-16">
          {Array.from({ length: ITEM_COUNT }, (_, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={cn(
                "grid lg:grid-cols-2 gap-12 items-center",
                idx % 2 !== 0 && "lg:grid-flow-col-dense",
              )}
            >
              <div
                className={cn(
                  "relative h-80 overflow-hidden rounded-2xl shadow-lg",
                  idx % 2 !== 0 && "lg:order-2",
                )}
              >
                <Img
                  path={`services.items[${idx}].image`}
                  fallback={services.items[idx]?.image ?? "/images/services/sac.webp"}
                  alt={services.items[idx]?.title ?? "Serviço"}
                  fill
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className={cn(idx % 2 !== 0 && "lg:order-1")}>
                <Copy
                  path={`services.items[${idx}].title`}
                  fallback={services.items[idx]?.title ?? ""}
                  viewClassName="mb-4 block text-2xl font-bold text-primary"
                />
                <Copy
                  path={`services.items[${idx}].desc`}
                  fallback={services.items[idx]?.desc ?? ""}
                  viewClassName="block text-lg leading-relaxed text-text-muted"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageSection>
  );
};
