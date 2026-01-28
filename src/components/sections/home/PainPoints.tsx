"use client";
import { motion } from "framer-motion";
import { AlertCircle, XCircle } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

export const PainPointsSection = ({ data }: { data: any }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className={cn("bg-gray-50 relative overflow-hidden", LAYOUT.sectionPadding)}>
      {/* Elemento decorativo de fundo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-60 pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>

      <div className={LAYOUT.container}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-red-500 font-bold tracking-widest text-sm uppercase mb-3 block">
            Sinais de Alerta
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight">
            {data.title}
          </h2>
          <p className="text-lg text-text-muted">
            {data.subtitle}
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.items.map((item: string, idx: number) => (
            <motion.div
              key={idx}
              variants={itemAnim}
              whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 group transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="bg-red-50 p-3 rounded-xl shrink-0 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300">
                  <XCircle className="w-6 h-6 text-red-500 group-hover:text-white" />
                </div>
                <p className="text-text-main font-medium leading-relaxed group-hover:text-red-900 transition-colors">
                  {item}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};