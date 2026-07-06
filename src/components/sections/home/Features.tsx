"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { IconBox } from "@/components/shared/IconBox";
import { Monitor, BarChart3, Warehouse, ShieldCheck, MapPin, Globe2 } from "lucide-react";

const ICONS = [Monitor, BarChart3, Warehouse, ShieldCheck, MapPin, Globe2];

export const FeaturesSection = ({ data }: { data: any }) => {
  return (
    <section id="diferenciais" className="bg-secondary text-white py-24 relative overflow-hidden">
      <div className="absolute inset-0 hero-overlay opacity-60" />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

      <div className={cn(LAYOUT.container, "relative z-10")}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-4xl mx-auto"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">
            Diferenciais
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {ensurePeriod("Por que as grandes marcas confiam?")}
          </h2>
          <p className="text-text-on-dark-muted text-lg">
            {ensurePeriod("Pilares que sustentam uma operação de alta performance.")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item: any, idx: number) => {
            const Icon = ICONS[idx] || ShieldCheck;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group flex gap-5 p-6 rounded-2xl bg-white/8 border border-white/12 hover:bg-white/12 hover:border-primary/30 transition-all duration-300"
              >
                <IconBox icon={Icon} variant="on-dark" size="lg" className="shrink-0" />
                <div>
                  <h4 className="font-bold text-xl mb-2 text-white group-hover:text-primary transition-colors">
                    {ensurePeriod(item.title)}
                  </h4>
                  <p className="text-text-on-dark-muted leading-relaxed">{ensurePeriod(item.desc)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
