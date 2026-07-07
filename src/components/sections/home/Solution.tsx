"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
import { Logo } from "@/components/shared/Logo";

type SolutionData = {
  image?: string;
  imageBadge?: {
    title: string;
    subtitle: string;
  };
  title: string;
  description: string;
  details: string;
};

export const SolutionSection = ({ data }: { data: SolutionData }) => {
  const badge = data.imageBadge ?? {
    title: "Controle Total",
    subtitle: "Da coleta à entrega final",
  };

  return (
    <section className={cn("overflow-hidden bg-white", LAYOUT.sectionPadding)}>
      <div className={cn(LAYOUT.container, "grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20")}>
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[var(--shadow-brand)] md:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={data.image ?? "/images/home/img_01.jpg"}
              alt="Centro operacional On Line SAC"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-secondary/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/10" />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
              <div className="max-w-xs space-y-2">
                <h3 className="text-3xl font-bold tracking-tight text-white drop-shadow-lg md:text-4xl">
                  {badge.title}
                </h3>
                <p className="text-base font-medium text-white/90 drop-shadow-md md:text-lg">
                  {badge.subtitle}
                </p>
              </div>
              <div className="mt-8 rounded-2xl bg-white/95 px-5 py-3 shadow-lg ring-1 ring-white/80">
                <Logo href="/" size="sm" variant="dark" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-1 space-y-8 lg:order-2"
        >
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-text-main">
            {data.title.split("\n").map((line, index) => (
              <span key={index} className={index === 1 ? "text-secondary" : undefined}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h2>

          <p className="text-base leading-relaxed text-text-muted md:text-lg md:leading-8">
            {data.description}
          </p>

          <blockquote className="rounded-2xl border-l-4 border-primary bg-surface px-6 py-5 md:px-7 md:py-6">
            <p className="text-base italic leading-relaxed text-text-main md:text-lg md:leading-8">
              {data.details}
            </p>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};
