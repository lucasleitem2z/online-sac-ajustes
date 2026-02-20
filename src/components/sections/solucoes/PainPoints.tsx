"use client";
import { motion } from "framer-motion";
import { Frown } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export const SolucoesPainPoints = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-gray-50", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">{data.title}</h2>
          <p className="text-xl text-text-muted">{data.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-red-400 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-red-50 p-2 rounded-full">
                  <Frown className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-bold text-lg text-text-main">{item.title}</h3>
              </div>
              <p className="text-text-muted leading-relaxed text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
             <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-6"
                tracking={{ event: "clique_painpoints_solucoes", category: "SOLUCOES_LP", label: "CTA PainPoints" }}
                onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
                {data.cta}
            </Button>
        </div>
      </div>
    </section>
  );
};
