"use client";
import { motion } from "framer-motion";
import { Smartphone, RefreshCcw, PenTool, Zap, MessageCircle, Settings } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

const ICONS = [Smartphone, RefreshCcw, PenTool, Zap, MessageCircle, Settings];

export const LogisticaFeatures = ({ data }: { data: any }) => {
  return (
    <section className="bg-secondary text-white py-24">
      <div className={LAYOUT.container}>
        <div className="text-center mb-16 max-w-3xl mx-auto">
           <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items.map((item: any, idx: number) => {
            const Icon = ICONS[idx] || Smartphone;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-blue-100/80 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};