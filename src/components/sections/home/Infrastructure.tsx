"use client";
import { motion } from "framer-motion";
import { cn, LAYOUT } from "@/lib/utils";
// Importações do Editor
import { EditableText, EditableImage, EditableIcon } from "m2z-content-editor";

// Dados padrão (Mock) caso a API não retorne nada ainda
const DEFAULT_DATA = {
  title: "Infraestrutura de Ponta a Ponta",
  subtitle: "Conheça nossa capacidade operacional projetada para escalar seu negócio com segurança e eficiência.",
  items: [
    "Tecnologia de rastreamento em tempo real",
    "Equipes dedicadas e treinadas",
    "Integração total com seu ERP",
    "Relatórios de performance SLA"
  ]
};

export const InfrastructureSection = ({ data }: { data?: any }) => {
  const content = data || DEFAULT_DATA;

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
               <div className="inline-block mb-4">
                 {/* Badge Editável */}
                 <EditableText 
                    id="infra_badge"
                    tag="div"
                    defaultValue="Nossa Capacidade"
                    className="px-3 py-1 rounded-full bg-blue-50 text-secondary text-xs font-bold uppercase tracking-wider"
                 />
               </div>
               
               <EditableText
                 id="infra_title"
                 tag="h2"
                 defaultValue={content.title}
                 className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight"
               />
               
               <EditableText
                 id="infra_subtitle"
                 tag="p"
                 defaultValue={content.subtitle}
                 className="text-lg text-text-muted mb-8 leading-relaxed"
               />
               
               <div className="grid gap-4">
                   {content.items.map((item: string, idx: number) => (
                       <motion.div 
                         key={idx}
                         initial={{ opacity: 0, y: 10 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ delay: idx * 0.1 }}
                         className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
                       >
                           <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                             {/* Ícone Editável */}
                             <EditableIcon 
                                id={`infra_icon_${idx}`}
                                iconName="CheckCircle2"
                                className="text-secondary group-hover:text-white transition-colors"
                                size={20}
                             />
                           </div>
                           
                           {/* Item da Lista Editável */}
                           <EditableText 
                             id={`infra_item_${idx}`}
                             tag="span"
                             defaultValue={item}
                             className="font-medium text-gray-700 group-hover:text-gray-900 flex-1"
                           />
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
                {/* Foto Principal (Call Center) */}
                <div className="relative row-span-2 rounded-3xl overflow-hidden shadow-2xl group">
                    <EditableImage 
                      id="infra_img_main"
                      src="/images/infrastructure/infra_01.avif"
                      alt="Operação de Call Center On Line SAC"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none"></div>
                    
                    {/* Texto sobre a imagem */}
                    <div className="absolute bottom-6 left-6 right-6 pointer-events-auto">
                       <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                          <EditableText 
                            id="infra_img_label_1_title"
                            tag="p"
                            defaultValue="Call Center Humanizado"
                            className="text-white font-bold text-lg"
                          />
                          <EditableText 
                            id="infra_img_label_1_desc"
                            tag="p"
                            defaultValue="Atendimento multicanal 24/7"
                            className="text-white/80 text-xs mt-1"
                          />
                       </div>
                    </div>
                </div>

                {/* Foto Superior Direita (Armazém) */}
                <div className="relative rounded-3xl overflow-hidden shadow-xl group">
                    <EditableImage 
                      id="infra_img_top"
                      src="/images/infrastructure/infra_02.avif"
                      alt="Centro de Distribuição"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                    <div className="absolute bottom-4 left-4 pointer-events-auto">
                       <div className="inline-block px-3 py-1 bg-primary/90 rounded-lg backdrop-blur-sm shadow-sm">
                         <EditableText 
                            id="infra_img_label_2"
                            tag="span"
                            defaultValue="Armazém Inteligente"
                            className="text-white text-xs font-bold"
                         />
                       </div>
                    </div>
                </div>

                {/* Foto Inferior Direita (Frota) */}
                <div className="relative rounded-3xl overflow-hidden shadow-xl group">
                    <EditableImage 
                      id="infra_img_bottom"
                      src="/images/infrastructure/infra_03.avif"
                      alt="Frota Própria"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                    <div className="absolute bottom-4 left-4 pointer-events-auto">
                       <div className="inline-block px-3 py-1 bg-secondary/90 rounded-lg backdrop-blur-sm shadow-sm">
                         <EditableText 
                            id="infra_img_label_3"
                            tag="span"
                            defaultValue="Frota Própria"
                            className="text-white text-xs font-bold"
                         />
                       </div>
                    </div>
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
};