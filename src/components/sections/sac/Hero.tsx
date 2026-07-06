"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { LogoBadge } from "@/components/shared/Logo";

export const SacHero = ({ data }: { data: any }) => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-secondary">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/banner/banner.jpg"
          alt="Atendimento SAC Profissional"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className={cn(LAYOUT.container, "relative z-10 pt-12 pb-12 flex-grow flex flex-col justify-center items-center text-center")}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <LogoBadge href="/" size="lg" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-white/90 text-sm font-bold uppercase tracking-wider mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Solução de SAC Terceirizado
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-8 tracking-tight">
            {ensurePeriod(data.title)}
          </h1>

          <p className="text-xl md:text-2xl text-text-on-dark leading-relaxed mb-10 max-w-2xl font-light">
            {ensurePeriod(data.subtitle)}
          </p>

          <Button
            size="lg"
            className="text-lg px-10 py-6 shadow-2xl shadow-primary/30 w-full sm:w-auto"
            tracking={{ event: "clique_hero_sac", category: "SAC_LP", label: "CTA Principal" }}
            onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
          >
            {data.cta} <ArrowRight className="ml-2 w-6 h-6" />
          </Button>

          <Button
            variant="outline-white"
            size="lg"
            className="w-full sm:w-auto mt-4"
            href="https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog"
          >
            Faça seu diagnóstico de SAC
          </Button>
        </motion.div>
      </div>

      <div className="relative z-10 bg-white/5 backdrop-blur-md border-t border-white/10 py-6 mt-auto">
        <div className={LAYOUT.container}>
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-center">
            <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
            <p className="text-white font-medium text-base md:text-lg">{data.trustBar}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
