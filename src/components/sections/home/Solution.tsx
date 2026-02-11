"use client";
import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

export const SolutionSection = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-white overflow-hidden", LAYOUT.sectionPadding)}>
      <div className={cn(LAYOUT.container, "grid lg:grid-cols-2 gap-16 items-center")}>
        
        {/* Lado Visual (Imagem Abstrata) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
             {/* Fundo Placeholder Bonito */}
             <div className="absolute inset-0 bg-gradient-to-br from-secondary to-[#0a2357]"></div>
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
             
             {/* Elemento Central */}
             <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                <ShieldCheck className="w-24 h-24 mb-6 text-primary animate-pulse" strokeWidth={1} />
                <h3 className="text-3xl font-bold mb-2">Controle Total</h3>
                <p className="text-blue-200">Da coleta à entrega final</p>
             </div>
          </div>
          
          {/* Card Flutuante Decorativo */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-8 -right-8 md:bottom-8 md:-right-8 bg-white p-6 rounded-2xl shadow-xl max-w-[260px] border border-gray-100 hidden md:block"
          >
             <p className="text-primary font-bold text-4xl mb-1">+38</p>
             <p className="text-gray-600 font-medium leading-tight">Anos de experiência em operações críticas.</p>
          </motion.div>
        </motion.div>

        {/* Lado Texto */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2 space-y-8"
        >
          <div>
            <span className="text-secondary font-bold tracking-widest text-sm uppercase mb-2 block">A Solução Definitiva</span>
            <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">{data.title}</h2>
            <h3 className="text-xl font-medium text-primary">{data.subtitle}</h3>
          </div>
          
          <div className="space-y-6 text-text-muted leading-relaxed text-lg">
            <p className="text-gray-800">{data.description}</p>
            <p className="border-l-4 border-primary pl-6 italic text-gray-900 bg-gray-50 py-4 rounded-r-lg">
              {data.details}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
             {["Tecnologia Própria", "Frota Dedicada", "Laboratório", "Cobertura Nacional"].map((feat, i) => (
               <div key={i} className="flex items-center gap-3">
                 <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-green-600" strokeWidth={4} />
                 </div>
                 <span className="font-semibold text-gray-800 text-sm">{feat}</span>
               </div>
             ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};