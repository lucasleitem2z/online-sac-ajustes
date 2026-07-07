"use client";

import { motion } from "framer-motion";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { Copy } from "@/components/editor/Copy";
import { Img } from "@/components/editor/Img";
import { cn } from "@/lib/utils";

export interface LpSolutionMediaProps {
  imageFallback: string;
  imageAlt: string;
  captionTitleFallback: string;
  captionSubtitleFallback: string;
  captionTitleClass?: string;
}

export function LpSolutionMedia({
  imageFallback,
  imageAlt,
  captionTitleFallback,
  captionSubtitleFallback,
  captionTitleClass = "text-xl",
}: LpSolutionMediaProps) {
  const mode = useEditAwareMode();
  const isEdit = mode === "edit";

  return (
    <motion.div
      className="relative order-1 h-[500px] overflow-hidden rounded-3xl shadow-2xl lg:order-2"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
    >
      <Img
        path="solution.image"
        fallback={imageFallback}
        alt={imageAlt}
        fill
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
      <div
        className={cn(
          "absolute bottom-8 left-8 right-8",
          isEdit && "pointer-events-auto",
        )}
      >
        <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
          <Copy
            path="solution.imageCaption.title"
            fallback={captionTitleFallback}
            viewClassName={cn("mb-1 block font-bold text-white", captionTitleClass)}
          />
          <Copy
            path="solution.imageCaption.subtitle"
            fallback={captionSubtitleFallback}
            viewClassName="block text-sm text-blue-100"
          />
        </div>
      </div>
    </motion.div>
  );
}
