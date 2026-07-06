"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Box, Thermometer, Shield, Award, Search, PackageCheck } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

const ICONS = [Box, Thermometer, Shield, Award, Search, PackageCheck];

export const LogisticaStorage = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-surface", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Lado Texto + Grid de Ícones */}
          <div className="order-2 lg:order-1">
             <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight">{ensurePeriod(data.title)}</h2>
             <p className="text-lg text-text-muted mb-4">{ensurePeriod(data.description)}</p>
             <p className="text-lg font-bold text-primary mb-10">{data.highlight}</p>

             <div className="grid sm:grid-cols-2 gap-6">
               {data.items.map((item: any, idx: number) => {
                 const Icon = ICONS[idx] || Box;
                 return (
                   <motion.div 
                     key={idx}
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     transition={{ delay: idx * 0.1 }}
                     viewport={{ once: true }}
                     className="flex gap-4"
                   >
                     <div className="shrink-0 w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-secondary shadow-sm">
                       <Icon size={20} />
                     </div>
                     <div>
                       <h4 className="font-bold text-text-main text-sm">{ensurePeriod(item.title)}</h4>
                       <p className="text-md text-text-muted mt-1 leading-relaxed">{ensurePeriod(item.desc)}</p>
                     </div>
                   </motion.div>
                 )
               })}
             </div>
          </div>

          {/* Lado Imagem (Armazém) */}
          <motion.div 
             className="order-1 lg:order-2 relative h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-xl border border-border"
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
             <Image 
               src="/images/home/img_02.jpeg" 
               alt="Armazenagem Segura On Line SAC" 
               fill 
               className="object-cover hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
             <div className="absolute bottom-6 left-6 text-white pointer-events-none">
                <p className="font-bold text-2xl">1.200 m²</p>
                <p className="opacity-90">De área climatizada e segura.</p>
             </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};