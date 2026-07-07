"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, MessageSquare, RotateCcw, Truck } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import Link from "next/link";

const SERVICES = [
  { icon: MessageSquare, text: "SAC Multicanal", href: "/sac" },
  { icon: RotateCcw, text: "Logística Reversa", href: "/logistica-reversa" },
  { icon: Truck, text: "Logística Promocional", href: "/logistica-promocional" },
];

type HeroData = {
  bannerImage?: string;
  pill?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  subtitle?: string;
  cta?: string;
  secondaryCta?: string;
};

export const HeroSection = ({ data }: { data: HeroData }) => {
  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-secondary">
      <div className="absolute inset-0 z-0">
        <Image
          src={data.bannerImage ?? "/images/banner/banner.jpg"}
          alt="On Line SAC — recepção"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#052dd1]/50 via-[#052dd1]/28 to-[#041f9e]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041f9e]/45 via-transparent to-transparent" />
      </div>

      <div
        className={cn(
          LAYOUT.container,
          "relative z-10 flex min-h-[100dvh] flex-col pt-24 pb-6 text-center md:pt-28 md:pb-8"
        )}
      >
        <div className="flex flex-1 flex-col items-center justify-center min-h-0">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium tracking-wide text-white backdrop-blur-md md:mb-6"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            {data.pill ?? "Desde 1987, fidelizando e encantando seu consumidor"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-4 max-w-5xl text-[clamp(1.75rem,4.5vw,4.5rem)] font-bold leading-[1.12] text-white md:mb-5"
          >
            {data.titlePrefix ?? "SAC completo para operações que exigem "}
            <span className="text-primary">{data.titleHighlight ?? "controle e excelência"}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 max-w-3xl text-base font-light leading-relaxed text-blue-100 md:mb-8 md:text-xl"
          >
            {data.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex w-full max-w-xl flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4"
          >
            <Button
              size="lg"
              className="w-full shadow-xl shadow-primary/25 sm:w-auto"
              onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
            >
              {data.cta ?? "FALE COM UM ESPECIALISTA!"} <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              variant="outline-white"
              size="lg"
              className="w-full sm:w-auto"
              href="https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog"
            >
              {data.secondaryCta ?? "Faça seu diagnóstico de SAC"}
            </Button>
          </motion.div>
        </div>

        <div className="mx-auto w-full max-w-4xl shrink-0 pt-4 md:pt-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center"
          >
            {SERVICES.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="flex min-w-[220px] flex-1 cursor-pointer items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3.5 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 sm:max-w-[280px] sm:flex-none"
              >
                <item.icon className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm md:text-base">{item.text}</span>
              </Link>
            ))}
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-4 hidden flex-col items-center gap-1.5 text-white/40 md:flex"
            aria-hidden
          >
            <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            <div className="h-5 w-px bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
