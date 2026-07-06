"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { EditableText, EditableIcon } from "m2z-content-editor";

const DEFAULT_DATA = {
  topTitle: "Sinais de Alerta",
  title: "Sinais que sua operação está travada.",
  subtitle: "Identifique os gargalos que estão impedindo seu crescimento escalável hoje.",
  items: [
    { text: "Processos manuais que consomem horas da equipe.", icon: "Clock" },
    { text: "Falta de visibilidade dos dados em tempo real.", icon: "EyeOff" },
    { text: "Sistemas antigos que não conversam entre si.", icon: "Unplug" },
    { text: "Dependência excessiva de planilhas complexas.", icon: "FileSpreadsheet" },
    { text: "Dificuldade em treinar novos colaboradores.", icon: "Users" },
    { text: "Perda de vendas por falta de agilidade no atendimento.", icon: "TrendingDown" },
  ],
};

export const PainPointsSection = ({ data }: { data?: any }) => {
  const content = data || DEFAULT_DATA;

  return (
    <section className={cn("bg-surface relative overflow-hidden", LAYOUT.sectionPadding)}>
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
            className="text-primary font-bold tracking-widest text-sm uppercase mb-3 block"
          />
          <EditableText
            id="pain_section_title"
            tag="h2"
            defaultValue={content.title}
            className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight"
          />
          <EditableText
            id="pain_section_subtitle"
            tag="p"
            defaultValue={content.subtitle}
            className="text-lg text-text-muted"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {content.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border group transition-all duration-300 hover:border-primary/20"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                  <EditableIcon
                    id={`pain_icon_${idx}`}
                    iconName={item.icon}
                    size={24}
                    className="text-primary"
                  />
                </div>
                <EditableText
                  id={`pain_item_${idx}`}
                  tag="p"
                  defaultValue={item.text}
                  className="text-text-main leading-relaxed flex-1"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
