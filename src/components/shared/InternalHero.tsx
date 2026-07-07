"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";

interface InternalHeroProps {
  titlePath?: string;
  subtitlePath?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export const InternalHero = ({
  titlePath,
  subtitlePath,
  title,
  subtitle,
  className,
}: InternalHeroProps) => {
  return (
    <section className={cn("relative bg-secondary text-white pt-40 pb-20 overflow-hidden", className)}>
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary-dark to-secondary"></div>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className={cn(LAYOUT.container, "relative z-10 text-center")}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Copy
            path={titlePath ?? ""}
            fallback={title}
            viewClassName="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 block"
          />
          {subtitle && (
            <Copy
              path={subtitlePath ?? ""}
              fallback={subtitle}
              viewClassName="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed block"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
};
