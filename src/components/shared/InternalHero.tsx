"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";

interface InternalHeroProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const InternalHero = ({ title, subtitle, className }: InternalHeroProps) => {
  return (
    <section className={cn("relative bg-secondary text-white pt-40 pb-20 overflow-hidden", className)}>
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary-dark to-secondary"></div>
        {/* Pattern sutil de fundo */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className={cn(LAYOUT.container, "relative z-10 text-center")}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{title}</h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};