"use client";
import { motion } from "framer-motion";
import { Box } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { LOGISTICA_CONTENT } from "@/data/logistica-content";

const { storage } = LOGISTICA_CONTENT;
const ICON_FALLBACKS = ["Box", "Thermometer", "Shield", "Award", "Search", "PackageCheck"];
const ITEM_COUNT = storage.items.length;

export const LogisticaStorage = () => {
  const isEdit = useEditAwareMode() === "edit";

  return (
    <PageSection sectionId="storage" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="order-2 lg:order-1">
            <Copy
              path="storage.title"
              fallback={storage.title}
              viewClassName="mb-6 block text-3xl font-bold leading-tight text-text-main md:text-4xl"
            />
            <Copy
              path="storage.description"
              fallback={storage.description}
              viewClassName="mb-4 block text-lg text-gray-700"
            />
            <Copy
              path="storage.highlight"
              fallback={storage.highlight}
              viewClassName="mb-10 block text-lg font-bold text-primary"
            />

            <div className="grid sm:grid-cols-2 gap-6">
              {Array.from({ length: ITEM_COUNT }, (_, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <LucideIcon
                      path={`storage.items[${idx}].icon`}
                      colorPath={`storage.items[${idx}].iconColor`}
                      bgColorPath={`storage.items[${idx}].iconBgColor`}
                      fallback={ICON_FALLBACKS[idx] ?? "Box"}
                      defaultIcon={Box}
                      fallbackColor="#1e3a5f"
                      fallbackBgColor="#ffffff"
                      wrapperClassName="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 p-0 shadow-sm"
                      iconClassName="h-5 w-5"
                    />
                    <div>
                      <Copy
                        path={`storage.items[${idx}].title`}
                        fallback={storage.items[idx]?.title ?? ""}
                        viewClassName="block text-sm font-bold text-text-main"
                      />
                      <Copy
                        path={`storage.items[${idx}].desc`}
                        fallback={storage.items[idx]?.desc ?? ""}
                        viewClassName="mt-1 block text-md leading-relaxed text-gray-700"
                      />
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>

          <motion.div
            className="order-1 lg:order-2 relative h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-xl border border-gray-200"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Img
              path="storage.image"
              fallback={storage.image}
              alt="Armazenagem Segura On Line SAC"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className={cn("absolute bottom-6 left-6 text-white", isEdit && "pointer-events-auto")}>
              <Copy
                path="storage.imageCaption.title"
                fallback={storage.imageCaption.title}
                viewClassName="block text-2xl font-bold text-white"
              />
              <Copy
                path="storage.imageCaption.subtitle"
                fallback={storage.imageCaption.subtitle}
                viewClassName="block opacity-90 text-white"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </PageSection>
  );
};
