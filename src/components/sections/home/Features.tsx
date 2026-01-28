"use client";
import { motion } from "framer-motion";
import { Monitor, BarChart3, Warehouse, ShieldCheck, MapPin, Globe2 } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

const ICONS = [Monitor, BarChart3, Warehouse, ShieldCheck, MapPin, Globe2];

export const FeaturesSection = ({ data }: { data: any }) => {
  return (
    <section id="diferenciais" className="bg-secondary text-white py-24 relative overflow-hidden">
      {/* Pattern de Fundo */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className={cn(LAYOUT.container, "relative z-10")}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Por que as grandes marcas confiam?</h2>
          <p className="text-blue-200 text-lg">Pilares que sustentam uma operação de alta performance.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {data.map((item: any, idx: number) => {
            const Icon = ICONS[idx] || ShieldCheck;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="flex gap-6">
                  <div className="shrink-0 relative">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-500 shadow-lg shadow-black/20">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    {/* Linha conectora visual (opcional) */}
                    <div className="absolute top-14 left-7 w-px h-full bg-white/10 group-hover:bg-primary/50 transition-colors md:hidden"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-3 text-white group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-blue-100/70 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};