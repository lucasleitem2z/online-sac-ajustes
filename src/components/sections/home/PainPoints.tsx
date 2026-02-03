"use client";

import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
// 1. Importamos AMBOS os componentes do seu pacote
import { EditableText, EditableIcon } from "m2z-content-editor";

const DEFAULT_DATA = {
  topTitle: "Sinais de Alerta",
  title: "Sinais que sua operação está travada",
  subtitle: "Identifique os gargalos que estão impedindo seu crescimento escalável hoje.",
  items: [
    "Processos manuais que consomem horas da equipe",
    "Falta de visibilidade dos dados em tempo real",
    "Sistemas antigos que não conversam entre si",
    "Dependência excessiva de planilhas complexas",
    "Dificuldade em treinar novos colaboradores",
    "Perda de vendas por falta de agilidade no atendimento"
  ]
};

export const PainPointsSection = ({ data }: { data?: any }) => {
  const content = data || DEFAULT_DATA;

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
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-60 pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>

      <div className={LAYOUT.container}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >

          <EditableText
            id="pain_section_top_title"
            tag="span"
            defaultValue={content.topTitle}
            className="text-red-500 font-bold tracking-widest text-sm uppercase mb-3 block"
          />
          
          <EditableText
            id="pain_section_title"
            tag="h2"
            defaultValue={content.title}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight"
          />

          <EditableText
            id="pain_section_subtitle"
            tag="p"
            defaultValue={content.subtitle}
            className="text-lg text-gray-600"
          />
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {content.items.map((item: string, idx: number) => (
            <motion.div
              key={idx}
              variants={itemAnim}
              whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 group transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="bg-red-50 p-3 rounded-xl shrink-0 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300">
                  {/* ATUALIZAÇÃO AQUI: Substituímos o <XCircle> pelo <EditableIcon> */}
                  <EditableIcon
                    id={`pain_icon_${idx}`} // ID Único para cada card
                    iconName="XCircle"      // O ícone padrão inicial
                    size={24}
                    // Mantivemos as classes para garantir a cor vermelha e o hover branco
                    className="text-red-500 group-hover:text-white transition-colors duration-300"
                  />
                </div>
                
                <EditableText
                  id={`pain_item_${idx}`} 
                  tag="p"
                  defaultValue={item}
                  className="text-gray-700 font-medium leading-relaxed group-hover:text-red-900 transition-colors flex-1"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};