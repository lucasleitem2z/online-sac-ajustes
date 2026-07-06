"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { IconBox } from "@/components/shared/IconBox";
import { CheckCircle2 } from "lucide-react";

export const PromoBenefits = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-surface", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">{ensurePeriod(data.title)}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {data.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group flex gap-4 p-5 rounded-2xl bg-white border border-border hover:border-secondary/25 hover:shadow-[var(--shadow-card)] transition-all duration-300"
            >
              <IconBox icon={CheckCircle2} variant="secondary" size="sm" />
              <div>
                <h3 className="font-bold text-lg text-text-main mb-1 group-hover:text-secondary transition-colors">
                  {ensurePeriod(item.title)}
                </h3>
                <p className="text-text-muted leading-relaxed">{ensurePeriod(item.desc)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
