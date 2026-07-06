"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

const serviceImages: { [key: string]: string } = {
  "SAC MULTICANAL": "/images/services/sac.webp",
  "LOGÍSTICA REVERSA": "/images/services/logistica-reversa.webp",
  "LOGÍSTICA PROMOCIONAL": "/images/services/logistica-promocional.webp",
};

export const SolucoesServices = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-surface", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">{ensurePeriod(data.title)}</h2>
        </div>

        <div className="space-y-16">
          {data.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className={cn(
                "grid lg:grid-cols-2 gap-12 items-center",
                idx % 2 !== 0 && "lg:grid-flow-col-dense" // Inverte a ordem no Lg
              )}
            >
              {/* Imagem */}
              <div
                className={cn(
                  "relative h-80 rounded-2xl overflow-hidden shadow-lg",
                  idx % 2 !== 0 && "lg:order-2" // Inverte a ordem no Lg
                )}
              >
                <Image
                  src={serviceImages[item.title]}
                  alt={ensurePeriod(item.title)}
                  fill
                  className="object-cover"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Texto */}
              <div className={cn(idx % 2 !== 0 && "lg:order-1")}>
                <h3 className="text-2xl font-bold text-primary mb-4">{ensurePeriod(item.title)}</h3>
                <p className="text-lg text-text-muted leading-relaxed">{ensurePeriod(item.desc)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
