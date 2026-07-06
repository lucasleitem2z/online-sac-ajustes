"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

export const ServicesSection = ({ data }: { data: any }) => {
  return (
    <section id="solucoes" className={cn("bg-surface", LAYOUT.sectionPadding)}>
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
            {ensurePeriod("Soluções completas de ponta a ponta")}
          </h2>
          <p className="text-lg text-text-muted">
            {ensurePeriod("Integramos atendimento e logística para oferecer uma experiência completa.")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {data.map((service: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, type: "spring", stiffness: 50 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col border border-border hover:border-primary/20 hover:-translate-y-2"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20" />

              <div className="relative w-full h-56 overflow-hidden bg-surface">
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors">
                  {ensurePeriod(service.title)}
                </h3>
                <p className="mb-8 leading-relaxed text-lg flex-grow text-text-muted">
                  {ensurePeriod(service.description)}
                </p>
                <div className="pt-6 border-t border-border mt-auto">
                  <Button href={service.href} variant="secondary" className="gap-2 font-bold hover:bg-secondary-dark">
                    {service.cta} <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
