"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, MessageSquare, RotateCcw, Truck, Mouse } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import Link from "next/link";

export const HeroSection = ({ data }: { data: any }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary">

      {/* 1. Background Image + Overlay Azul Profundo */}
      <div className="absolute inset-0 z-0">
        {/* Imagem de escritório ao fundo (Placeholder) */}
        <div className="absolute inset-0 bg-[url('/images/hero/hero_01.avif')] bg-cover bg-center opacity-40"></div>
        {/* Gradiente Azul Overlay (Multiplicação para dar o tom da marca) */}
        <div className="absolute inset-0 bg-secondary/90 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-transparent to-secondary"></div>
      </div>

      <div className={cn(LAYOUT.container, "relative z-10 flex flex-col items-center text-center pt-20")}>

        {/* 2. Top Tag (Pill Shape) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-sm font-medium tracking-wide"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Há mais de 39 anos gerando resultados
        </motion.div>

        {/* 3. Título Principal */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] max-w-5xl"
        >
          Atendimento e logística que geram <span className="text-primary">confiança e controle.</span>
        </motion.h1>

        {/* 4. Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-blue-100 max-w-3xl mb-10 leading-relaxed font-light"
        >
          {data.subtitle}
        </motion.p>

        {/* 5. Botões CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button
            size="lg"
            className="w-full sm:w-auto shadow-xl shadow-orange-900/20"
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {data.cta} <ArrowRight className="w-5 h-5 ml-2" />
          </Button>

          <Button
            variant="outline-white"
            size="lg"
            className="w-full sm:w-auto"
            href="https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog"
          >
            Faça seu diagnóstico gratuito
          </Button>
        </motion.div>

        {/* 6. Pills de Características (Bottom) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 w-full max-w-4xl"
        >
          {[
            { icon: MessageSquare, text: "SAC Multicanal", href: "/sac" },
            { icon: RotateCcw, text: "Logística Reversa", href: "/logistica-reversa" }, // Corrigido // para /
            { icon: Truck, text: "Logística Promocional", href: "/logistica-promocional" },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="flex items-center justify-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-full text-white font-medium hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <item.icon className="w-5 h-5 text-primary" />
              {item.text}
            </Link>
          ))}
        </motion.div>

      </div>

      {/* 7. Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/0 via-white/50 to-white/0"></div>
      </motion.div>

    </section>
  );
};