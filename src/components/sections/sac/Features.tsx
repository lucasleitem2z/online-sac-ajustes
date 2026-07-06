"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT, formatSectionTitle, ensurePeriod } from "@/lib/utils";
import { IconBox } from "@/components/shared/IconBox";
import { MessageSquare, Eye, Users, MonitorSmartphone, FileBarChart, Globe } from "lucide-react";

const ICONS = [MessageSquare, Eye, Users, MonitorSmartphone, FileBarChart, Globe];

export const SacFeatures = ({ data }: { data: any }) => {
  return (
    <section className="bg-secondary text-white py-24 relative overflow-hidden">
      <div className="absolute inset-0 hero-overlay opacity-50" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/15 blur-3xl pointer-events-none" />

      <div className={cn(LAYOUT.container, "relative z-10")}>
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{formatSectionTitle(data.title)}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item: any, idx: number) => {
            const Icon = ICONS[idx] || MessageSquare;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white/8 backdrop-blur-sm border border-white/12 p-6 rounded-2xl hover:bg-white/12 hover:border-primary/30 transition-all duration-300"
              >
                <IconBox icon={Icon} variant="on-dark" size="md" className="mb-4" />
                <h3 className="text-xl font-bold mb-3">{ensurePeriod(item.title)}</h3>
                <p className="text-text-on-dark-muted leading-relaxed">{ensurePeriod(item.desc)}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
