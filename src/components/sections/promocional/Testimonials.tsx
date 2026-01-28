"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

export const PromoTestimonials = ({ data }: { data: any }) => {
  return (
    <section className={cn("bg-gray-50", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <h2 className="text-3xl font-bold text-center mb-12">{data.title}</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {data.items.map((item: any, idx: number) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col hover:-translate-y-1 transition-transform duration-300"
            >
              <Quote className="text-primary/20 w-10 h-10 mb-4" />
              <p className="text-text-muted italic mb-6 flex-grow text-lg">"{item.quote}"</p>
              <div className="mt-auto border-t border-gray-100 pt-4">
                <p className="font-bold text-text-main">{item.author}</p>
                <p className="text-sm text-primary">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};