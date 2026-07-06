"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

const images = [
  "/images/infrastructure/infra_01.avif",
  "/images/infrastructure/infra_02.avif",
  "/images/infrastructure/infra_03.avif",
];

export const SolucoesInfrastructure = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-white", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Lado do Conteúdo */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6">{ensurePeriod(data.title)}</h2>
            <p className="text-xl text-text-muted mb-8">{ensurePeriod(data.subtitle)}</p>
            <ul className="space-y-4">
              {data.items.map((item: string, idx: number) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <Check className="w-6 h-6 text-primary bg-primary/10 p-1 rounded-full" />
                  <span className="text-lg text-text-muted">{ensurePeriod(item)}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Lado das Imagens */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[500px]">
            <motion.div 
              className="relative col-span-2 row-span-1 rounded-2xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Image src={images[0]} alt="Infraestrutura 1" fill className="object-cover" />
            </motion.div>
            <motion.div 
              className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Image src={images[1]} alt="Infraestrutura 2" fill className="object-cover" />
            </motion.div>
            <motion.div 
              className="relative col-span-1 row-span-1 rounded-2xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Image src={images[2]} alt="Infraestrutura 3" fill className="object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
