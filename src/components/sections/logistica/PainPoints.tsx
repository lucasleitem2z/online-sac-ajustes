"use client";
import { motion } from "framer-motion";
import { AlertOctagon } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

export const LogisticaPainPoints = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-surface", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-3 block">Sinais de Alerta</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6">{ensurePeriod(data.title)}</h2>
          <p className="text-lg text-text-muted leading-relaxed mb-8">{ensurePeriod(data.description)}</p>
          <p className="text-xl font-bold text-primary">{ensurePeriod(data.subtitle)}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:border-primary/20 hover:shadow-lg transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg shrink-0 group-hover:bg-primary/20 transition-colors">
                  <AlertOctagon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-text-main mb-2 group-hover:text-primary transition-colors">
                    {ensurePeriod(item.title)}
                  </h3>
                  <p className="leading-relaxed text-md text-text-muted">{ensurePeriod(item.desc)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
