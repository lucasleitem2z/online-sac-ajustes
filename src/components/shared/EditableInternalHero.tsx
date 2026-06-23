"use client";

import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { useHeroBanner } from "@/components/editor/useHeroBanner";
import { DEFAULT_INTERNAL_HERO_BANNER } from "@/lib/snapshots/hero-banner";
import { useM2ZControl } from "@/lib/m2z";

interface EditableInternalHeroProps {
  titlePath: string;
  subtitlePath?: string;
  className?: string;
}

export function EditableInternalHero({
  titlePath,
  subtitlePath,
  className,
}: EditableInternalHeroProps) {
  const { EditableHeroBanner } = useM2ZControl();
  const { bannerProps } = useHeroBanner(DEFAULT_INTERNAL_HERO_BANNER);

  return (
    <EditableHeroBanner
      {...bannerProps}
      minHeight="auto"
      className={cn("bg-secondary text-white", className)}
    >
      <div className="relative py-20 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 -z-10 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:24px_24px]" />
          <Copy
            path={titlePath}
            viewClassName="mb-6 block text-4xl font-bold md:text-5xl lg:text-6xl text-white"
          />
          {subtitlePath ? (
            <Copy
              path={subtitlePath}
              viewClassName="mx-auto block w-full max-w-3xl text-xl font-light leading-relaxed text-blue-100 md:text-2xl"
            />
          ) : null}
        </motion.div>
      </div>
    </EditableHeroBanner>
  );
}
