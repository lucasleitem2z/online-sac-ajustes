"use client";
import { motion } from "framer-motion";
import { Headset, Repeat, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, LAYOUT } from "@/lib/utils";

const ICONS = [Headset, Repeat, Package];

export const ServicesSection = ({ data }: { data: any }) => {
  return (
    <section id="solucoes" className={cn("bg-gray-50", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="text-center mb-16 max-w-3xl mx-auto"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-2 block">O que fazemos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">
            Soluções completas de ponta a ponta
          </h2>
          <p className="text-lg text-text-muted">
            Integramos atendimento e logística para oferecer uma experiência fluida.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.map((service: any, idx: number) => {
            const Icon = ICONS[idx] || Package;
            return (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, type: "spring", stiffness: 50 }}
                className="group relative bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100 hover:border-primary/20 hover:-translate-y-2"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-t-3xl"></div>
                
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shadow-inner">
                  <Icon className="w-8 h-8 text-secondary group-hover:text-white transition-colors" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-2xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                </h3>
                
                <p className="text-text-muted mb-8 leading-relaxed text-sm flex-grow">
                    {service.description}
                </p>
                
                <div className="pt-6 border-t border-gray-50">
                   <Button variant="ghost" className="pl-0 hover:bg-transparent hover:pl-2 gap-2 text-primary font-bold">
                     {service.cta} <ArrowRight className="w-4 h-4" />
                   </Button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};