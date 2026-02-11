"use client";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

export const PromoBenefits = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-white", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">{data.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {data.items.map((item: any, idx: number) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
             >
               <div className="w-10 h-10 rounded-full bg-blue-700/10 flex items-center justify-center shrink-0 text-blue-700 mt-1">
                 <CheckCircle strokeWidth={2.5} size={20} />
               </div>
               <div>
                 <h3 className="font-bold text-xl text-text-main mb-2">{item.title}</h3>
                 <p className="text-gray-700 leading-relaxed text-lg">{item.desc}</p>
               </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};