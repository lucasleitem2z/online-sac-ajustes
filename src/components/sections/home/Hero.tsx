"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, MessageSquare, RotateCcw, Truck, ShieldCheck, TrendingUp } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import Link from "next/link";
import { LogoBadge } from "@/components/shared/Logo";

const SERVICES = [
  { icon: MessageSquare, text: "SAC Multicanal", href: "/sac" },
  { icon: RotateCcw, text: "Logística Reversa", href: "/logistica-reversa" },
  { icon: Truck, text: "Logística Promocional", href: "/logistica-promocional" },
];

const STATS = [
  { value: "+39", label: "Anos de mercado" },
  { value: "100%", label: "Cobertura nacional" },
  { value: "24h", label: "Ressarcimento PIX" },
];

export const HeroSection = ({ data }: { data: any }) => {
  return (
    <section className="relative min-h-[100dvh] flex flex-col overflow-hidden bg-[#0a1033]">
      {/* Fundo: foto + mesh vermelho/azul — sem overlay azul sólido */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 lg:left-[38%]">
          <Image
            src="/images/banner/banner.jpg"
            alt=""
            fill
            className="object-cover opacity-[0.35] lg:opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1033] via-[#0a1033]/92 to-[#0a1033]/55 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1033] via-transparent to-[#0a1033]/40" />
        </div>

        <div className="absolute top-[-10%] right-[-5%] w-[min(520px,70vw)] h-[min(520px,70vw)] rounded-full bg-primary/20 blur-[100px]" />
        <div className="absolute bottom-[5%] left-[-8%] w-[min(400px,60vw)] h-[min(400px,60vw)] rounded-full bg-secondary/25 blur-[90px]" />
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:28px_28px]" />
      </div>

      <div className={cn(LAYOUT.container, "relative z-10 flex-1 flex flex-col pt-28 pb-8 lg:pt-32")}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center flex-1">
          {/* Conteúdo principal — alinhado à esquerda, mais editorial */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 lg:hidden"
            >
              <LogoBadge href="/" size="sm" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-white/95 text-sm font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Desde 1987 · Especialistas em SAC e Logística
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-[clamp(2rem,5vw,3.75rem)] font-bold text-white leading-[1.08] tracking-tight mb-6 max-w-2xl"
            >
              {(() => {
                const match = data.title.match(/^(.+?\sgeram\s)(.+)$/i);
                if (match) {
                  return (
                    <>
                      <span className="text-white/95">{match[1]}</span>
                      <span className="text-primary">{match[2]}</span>
                    </>
                  );
                }
                return ensurePeriod(data.title);
              })()}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="text-base md:text-lg text-white/70 max-w-xl mb-8 leading-relaxed"
            >
              {ensurePeriod(data.subtitle)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-10"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto shadow-xl shadow-primary/30"
                onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
              >
                {data.cta} <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline-white"
                size="lg"
                className="w-full sm:w-auto border-white/25 bg-white/5 hover:bg-white/12"
                href="https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog"
              >
                Diagnóstico de SAC
              </Button>
            </motion.div>

            {/* Stats inline — quebra o monotono azul com cards brancos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="flex flex-wrap gap-3"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col px-4 py-3 rounded-2xl bg-white/95 border border-white shadow-lg shadow-black/10 min-w-[7.5rem]"
                >
                  <span className="text-2xl font-bold text-primary leading-none">{stat.value}</span>
                  <span className="text-xs text-text-muted font-medium mt-1">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Coluna visual — desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="hidden lg:block lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] max-h-[520px] rounded-3xl overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-black/30">
              <Image
                src="/images/infrastructure/IMG_1324.jpg"
                alt="Operação On Line SAC"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1033]/80 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-4 -left-6 bg-white rounded-2xl p-5 shadow-xl shadow-black/15 max-w-[220px] border border-border"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary" strokeWidth={2.25} />
                </div>
                <TrendingUp className="w-5 h-5 text-secondary" />
              </div>
              <p className="text-sm font-bold text-text-main leading-snug">
                Operação integrada de ponta a ponta.
              </p>
              <p className="text-xs text-text-muted mt-1">SAC + Logística + Ressarcimento</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Serviços — cards brancos sólidos, não glass sobre azul */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4"
        >
          {SERVICES.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="group flex items-center gap-4 bg-white rounded-2xl p-4 md:p-5 border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                <item.icon className="w-5 h-5" strokeWidth={2.25} />
              </span>
              <span className="font-semibold text-text-main text-sm md:text-base group-hover:text-primary transition-colors">
                {item.text}
              </span>
              <ArrowRight className="w-4 h-4 text-text-muted ml-auto opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0" />
            </Link>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/25"
        aria-hidden
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-transparent via-white/40 to-transparent" />
      </motion.div>
    </section>
  );
};
