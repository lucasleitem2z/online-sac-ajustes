"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react"; // Os outros ícones foram removidos
import { Button } from "@/components/ui/Button";
import { cn, LAYOUT } from "@/lib/utils";

export const ServicesSection = ({ data }: { data: any }) => {
  return (
    <section id="solucoes" className={cn("bg-gray-50", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-2 block">
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">
            Soluções completas de ponta a ponta
          </h2>
          <p className="text-lg text-text-muted text-gray-800">
            Integramos atendimento e logística para oferecer uma experiência completa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.map((service: any, idx: number) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, type: "spring", stiffness: 50 }}
                /* Note que o overflow-hidden foi adicionado e o p-8 foi movido para o container de texto */
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100 hover:border-primary/20 hover:-translate-y-2"
              >
                {/* Linha colorida animada no topo (mantida, mas com z-index alto para ficar sobre a imagem) */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20"></div>

                {/* Container da Imagem (Hero do Card) */}
                <div className="relative w-full h-56 overflow-hidden bg-gray-100">
                  {/* Overlay sutil que some no hover para dar mais vida à imagem */}
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>

                {/* Container de Texto e Botão */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="mb-8 leading-relaxed text-lg flex-grow text-gray-700">
                    {service.description}
                  </p>

                  <div className="pt-6 border-t border-gray-50 mt-auto">
                    <Button 
                      href={service.href} 
                      variant="secondary" 
                      className="pl-4 hover:bg-transparent hover:pl-2 gap-2 text-white font-bold transition-all"
                    >
                      {service.cta} <ArrowRight className="w-4 h-4" />
                    </Button>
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