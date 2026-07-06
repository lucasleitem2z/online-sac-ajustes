"use client";
import { motion } from "framer-motion";
import { CircleAlert } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { IconBox } from "@/components/shared/IconBox";
import { Button } from "@/components/ui/Button";

export const SolucoesPainPoints = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-surface", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">{ensurePeriod(data.title)}</h2>
          <p className="text-xl text-text-muted">{ensurePeriod(data.subtitle)}</p>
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
        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-10 py-6"
            tracking={{ event: "clique_painpoints_solucoes", category: "SOLUCOES_LP", label: "CTA PainPoints" }}
            onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
          >
            {data.cta}
          </Button>
        </div>
      </div>
    </section>
  );
};
