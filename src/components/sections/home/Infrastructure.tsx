"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export const InfrastructureSection = ({ data }: { data: any }) => {
  return (
    <section id="estrutura" className={cn("bg-white overflow-hidden", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* 1. Texto e Lista de Diferenciais */}
            <motion.div
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
               <div className="inline-block px-3 py-1 mb-4 rounded-full bg-blue-50 text-secondary text-xs font-bold uppercase tracking-wider">
                 Nossa Capacidade
               </div>
               <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight">
                 {data.title}
               </h2>
               <p className="text-lg text-text-muted mb-8 leading-relaxed">
                 {data.subtitle}
               </p>
               
               <div className="grid gap-4">
                   {data.items.map((item: string, idx: number) => (
                       <motion.div 
                         key={idx}
                         initial={{ opacity: 0, y: 10 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ delay: idx * 0.1 }}
                         className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
                       >
                           <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                             <CheckCircle2 className="w-5 h-5 text-secondary group-hover:text-white transition-colors" />
                           </div>
                           <span className="font-medium text-gray-700 group-hover:text-gray-900">{item}</span>
                       </motion.div>
                   ))}
               </div>
            </motion.div>

            {/* 2. Mosaico de Fotos (Bento Grid Style) */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="grid grid-cols-2 gap-4 h-[600px] w-full"
            >
                {/* Foto Principal (Call Center) - Ocupa a altura toda esquerda */}
                <div className="relative row-span-2 rounded-3xl overflow-hidden shadow-2xl group">
                    <Image 
                      src="/images/infrastructure/infra_01.avif"
                      alt="Operação de Call Center Online SAC"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                       <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                          <p className="text-white font-bold text-lg">Call Center Humanizado</p>
                          <p className="text-white/80 text-xs mt-1">Atendimento multicanal 24/7</p>
                       </div>
                    </div>
                </div>

                {/* Foto Superior Direita (Armazém) */}
                <div className="relative rounded-3xl overflow-hidden shadow-xl group">
                    <Image 
                      src="/images/infrastructure/infra_02.avif"
                      alt="Centro de Distribuição e Armazenagem"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                       <span className="inline-block px-3 py-1 bg-primary/90 text-white text-xs font-bold rounded-lg backdrop-blur-sm shadow-sm">
                         Armazém Inteligente
                       </span>
                    </div>
                </div>

                {/* Foto Inferior Direita (Frota/Logística) */}
                <div className="relative rounded-3xl overflow-hidden shadow-xl group">
                    <Image 
                      src="/images/infrastructure/infra_03.avif"
                      alt="Frota e Logística de Entrega"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                       <span className="inline-block px-3 py-1 bg-secondary/90 text-white text-xs font-bold rounded-lg backdrop-blur-sm shadow-sm">
                         Frota Própria
                       </span>
                    </div>
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
};