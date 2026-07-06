"use client";
import { motion } from "framer-motion";
import { CircleAlert } from "lucide-react";
import { cn, LAYOUT, formatSectionTitle, ensurePeriod } from "@/lib/utils";
import { IconBox } from "@/components/shared/IconBox";

export const SacPainPoints = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-surface", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">
            Desafios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">
            {formatSectionTitle(data.title)}
          </h2>
          <p className="text-xl text-text-muted">{formatSectionTitle(data.subtitle)}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="group bg-white p-6 rounded-2xl border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:border-primary/25 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <IconBox icon={CircleAlert} variant="primary" size="sm" className="mt-0.5" />
                <div>
                  <h3 className="font-bold text-lg text-text-main mb-2 group-hover:text-primary transition-colors">
                    {ensurePeriod(item.title)}
                  </h3>
                  <p className="text-text-muted leading-relaxed text-sm">{ensurePeriod(item.desc)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
