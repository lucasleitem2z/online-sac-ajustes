"use client";
import { motion } from "framer-motion";
import { MonitorSmartphone, BarChart, Package, ShieldCheck, Pin, Globe, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, LAYOUT } from "@/lib/utils";

const ICONS = [MonitorSmartphone, BarChart, Package, ShieldCheck, Pin, Globe];

export const SolucoesFeatures = ({ data }: { data: any }) => {
  return (
    <section className="bg-secondary text-white py-24">
      <div className={LAYOUT.container}>
        <div className="text-center mb-16 max-w-3xl mx-auto">
           <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items.map((item: any, idx: number) => {
            const Icon = ICONS[idx] || MessageSquare;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4 text-white shadow-lg shadow-primary/30">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-blue-100/90 leading-relaxed text-md">
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-16">
            <Button
                size="lg"
                variant="primary"
                className="text-lg px-10 py-6"
                tracking={{ event: "clique_features_solucoes", category: "SOLUCOES_LP", label: "CTA Features" }}
                onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
                {data.cta}
            </Button>
        </div>
      </div>
    </section>
  );
};
