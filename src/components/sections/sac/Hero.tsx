"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

export const SacHero = ({ data }: { data: any }) => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-secondary">
      {/* Background */}
      <div className="absolute inset-0 z-0">
         <Image 
            src="/images/hero/hero_01.avif" 
            alt="Atendimento SAC Profissional" 
            fill 
            className="object-cover opacity-30" 
            priority
         />
         <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40"></div>
      </div>

      <div className={cn(LAYOUT.container, "relative z-10 pt-12 pb-12 flex-grow flex flex-col justify-center")}>
        
        {/* LOGO (Exclusivo da Landing Page) */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <Image
            width={160} // Ajustei levemente para melhor leitura no Desktop, mas pode manter 120 se preferir
            height={50}
            src="/images/logo-online-sac.svg" // Certifique-se que este arquivo existe em public/images/
            alt="Online Sac"
            className="mx-auto transition-all duration-300 ease-in-out invert brightness-0 opacity-90 hover:opacity-100"
          />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-orange-100 text-sm font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
               <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
               Solução de SAC Terceirizado
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mb-6">
              {data.title}
            </h1>
            
            <p className="text-xl text-blue-100 leading-relaxed mb-8 max-w-2xl">
              {data.subtitle}
            </p>

            <Button 
              size="lg" 
              className="text-lg px-8 py-6 shadow-2xl shadow-primary/30 w-full sm:w-auto"
              tracking={{ event: "clique_hero_sac", category: "SAC_LP", label: "CTA Principal" }}
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {data.cta} <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="relative z-10 bg-white/5 backdrop-blur-md border-t border-white/10 py-6 mt-auto">
        <div className={LAYOUT.container}>
          <div className="flex items-center justify-center gap-3 text-center">
             <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
             <p className="text-white font-medium text-base md:text-lg">
               {data.trustBar}
             </p>
          </div>
        </div>
      </div>
    </section>
  );
};