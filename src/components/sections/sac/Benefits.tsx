"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { IconBox } from "@/components/shared/IconBox";
import { Check } from "lucide-react";

export const SacBenefits = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-background", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">
            Vantagens
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">{ensurePeriod(data.title)}</h2>
          <p className="text-xl text-secondary font-medium">{ensurePeriod(data.subtitle)}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="group flex gap-4 p-6 rounded-2xl bg-white border border-border shadow-sm hover:shadow-[var(--shadow-card-hover)] hover:border-primary/20 transition-all duration-300"
            >
              <IconBox icon={Check} variant="primary" size="sm" className="mt-0.5" />
              <div>
                <h3 className="font-bold text-lg text-text-main mb-2 group-hover:text-primary transition-colors">
                  {ensurePeriod(item.title)}
                </h3>
                <p className="leading-relaxed text-text-muted">{ensurePeriod(item.desc)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
