"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { LogoBadge } from "@/components/shared/Logo";

interface InternalHeroProps {
  title: string;
  subtitle?: string;
  className?: string;
  showLogo?: boolean;
}

export const InternalHero = ({
  title,
  subtitle,
  className,
  showLogo = false,
}: InternalHeroProps) => {
  return (
    <section
      className={cn(
        "relative bg-secondary text-white pt-36 pb-24 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

      <div className={cn(LAYOUT.container, "relative z-10 text-center")}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          {showLogo && (
            <div className="mb-8">
              <LogoBadge href="/" size="md" />
            </div>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            {ensurePeriod(title)}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-text-on-dark max-w-3xl mx-auto font-light leading-relaxed">
              {ensurePeriod(subtitle)}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
