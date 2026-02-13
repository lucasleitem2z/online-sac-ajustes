"use client";

import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
import { EditableText, EditableIcon } from "m2z-content-editor";

// 1. Atualizamos a estrutura de dados para incluir o nome do ícone
const DEFAULT_DATA = {
  topTitle: "Sinais de Alerta",
  title: "Sinais que sua operação está travada",
  subtitle: "Identifique os gargalos que estão impedindo seu crescimento escalável hoje.",
  items: [
    { 
      text: "Processos manuais que consomem horas da equipe", 
      icon: "Clock" // Ícone de relógio
    },
    { 
      text: "Falta de visibilidade dos dados em tempo real", 
      icon: "EyeOff" // Ícone de olho cortado
    },
    { 
      text: "Sistemas antigos que não conversam entre si", 
      icon: "Unplug" // Ícone desconectado
    },
    { 
      text: "Dependência excessiva de planilhas complexas", 
      icon: "FileSpreadsheet" // Ícone de planilha
    },
    { 
      text: "Dificuldade em treinar novos colaboradores", 
      icon: "Users" // Ícone de usuários
    },
    { 
      text: "Perda de vendas por falta de agilidade no atendimento", 
      icon: "TrendingDown" // Ícone de queda
    }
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
            className="text-lg text-gray-800"
          />
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* 2. Alteramos o map para desestruturar o objeto item */}
          {content.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              variants={itemAnim}
              whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 group transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-50 p-3 rounded-xl shrink-0 transition-colors duration-300">
                  
                  {/* 3. Passamos o item.icon dinamicamente para o EditableIcon */}
                  <EditableIcon
                    id={`pain_icon_${idx}`} 
                    iconName={item.icon} // Usa o nome sugerido acima
                    size={24}
                    className="text-secondary transition-colors duration-300"
                  />
                </div>
                
                {/* 4. Passamos item.text para o texto */}
                <EditableText
                  id={`pain_item_${idx}`} 
                  tag="p"
                  defaultValue={item.text}
                  className="text-gray-900 font-lg leading-relaxed transition-colors flex-1"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};