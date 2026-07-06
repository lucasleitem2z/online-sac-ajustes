"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

export const LogisticaSolution = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-white overflow-hidden", LAYOUT.sectionPadding)}>
      <div className={cn(LAYOUT.container, "grid lg:grid-cols-2 gap-16 items-center")}>
        
        <motion.div 
          className="order-2 lg:order-1 space-y-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm">
             <ShieldCheck className="w-5 h-5" />
             Proteção e Eficiência
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">{ensurePeriod(data.title)}</h2>
          
          <div className="space-y-4 text-text-muted text-lg leading-relaxed">
            {data.description.map((text: string, i: number) => (
              <p key={i}>{text}</p>
            ))}
          </div>

          <div className="pt-6">
            <Button 
               size="lg"
               tracking={{ event: "clique_solucao_logistica", category: "Logistica_LP", label: "CTA Meio" }}
               onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
               {data.cta} <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        <motion.div 
          className="order-1 lg:order-2 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
           {/* Imagem de Frota/Logística */}
           <Image 
             src="/images/home/img_03.jpeg" 
             alt="Logística On Line SAC" 
             fill 
             className="object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
           <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                 <p className="text-white font-bold text-xl mb-1">Rastreabilidade Total</p>
                 <p className="text-text-on-dark-muted text-sm">Acompanhamento da coleta ao ressarcimento em tempo real.</p>
              </div>
           </div>
        </motion.div>

      </div>
    </section>
  );
};