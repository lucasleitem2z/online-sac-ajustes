"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { cn, LAYOUT, formatSectionTitle, ensurePeriod } from "@/lib/utils";

export const SolutionSection = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-white overflow-hidden", LAYOUT.sectionPadding)}>
      <div className={cn(LAYOUT.container, "grid lg:grid-cols-2 gap-16 items-center")}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/infrastructure/IMG_1324.jpg"
              alt="Operação On Line SAC"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/40 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-left">
              <ShieldCheck className="w-10 h-10 mb-3 text-primary" strokeWidth={1.5} />
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1 drop-shadow-md">
                Controle total.
              </h3>
              <p className="text-sm md:text-base text-white/90 drop-shadow-md">
                Da coleta à entrega final.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-8 -right-8 md:bottom-8 md:-right-8 bg-white p-6 rounded-2xl shadow-xl max-w-[260px] border border-border hidden md:block"
          >
            <p className="text-primary font-bold text-4xl mb-1">+39</p>
            <p className="text-text-muted font-medium leading-tight">
              Anos de experiência em operações críticas.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2 space-y-8"
        >
          <div>
            <span className="text-primary font-bold tracking-widest text-sm uppercase mb-2 block">
              A solução definitiva
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">
              {formatSectionTitle(data.title)}
            </h2>
            <h3 className="text-xl font-medium text-secondary">{ensurePeriod(data.subtitle)}</h3>
          </div>

          <div className="space-y-6 text-text-muted leading-relaxed text-lg">
            <p className="text-text-main">{ensurePeriod(data.description)}</p>
            <p className="border-l-4 border-primary pl-6 italic text-text-main bg-surface py-4 rounded-r-lg">
              {ensurePeriod(data.details)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            {["Tecnologia Própria.", "Frota Dedicada.", "Laboratório.", "Cobertura Nacional."].map(
              (feat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-primary" strokeWidth={4} />
                  </div>
                  <span className="font-semibold text-text-main text-sm">{feat}</span>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
