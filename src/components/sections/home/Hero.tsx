"use client";

import { motion } from "framer-motion";
import { Btn } from "@/components/editor/Btn";
import { EditSafeLink } from "@/components/editor/EditSafeLink";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { ArrowRight, MessageSquare } from "lucide-react";
import { EditableHeroBanner } from "@agencia/m2z-control";
import { Copy } from "@/components/editor/Copy";
import { useHeroBanner } from "@/components/editor/useHeroBanner";
import { usePageContextOptional } from "@/context/PageContext";
import { fromHtml } from "@/lib/html";
import { cn } from "@/lib/utils";
import { useEditMode } from "@agencia/m2z-dashboard";
import { DEFAULT_HOME_HERO_BANNER } from "@/lib/snapshots/hero-banner";

const SERVICE_PILL_ICON_FALLBACKS = ["MessageSquare", "RotateCcw", "Truck"];
const SERVICE_PILL_COUNT = 3;

export const HeroSection = () => {
  const { bannerProps } = useHeroBanner(DEFAULT_HOME_HERO_BANNER);
  const { isEditUrlActive, isEditorSession } = useEditMode();
  const editChromeActive = isEditUrlActive && isEditorSession;
  const ctx = usePageContextOptional();
  const hero = ctx?.state.hero as { servicePills?: Array<{ href?: string }> } | undefined;
  const servicePills = hero?.servicePills;
  const pillCount = servicePills?.length ?? SERVICE_PILL_COUNT;

  return (
    <EditableHeroBanner
      {...bannerProps}
      minHeight="100vh"
      contentVerticalAlign="center"
      className={cn("bg-secondary", editChromeActive && "-mt-12")}
    >
      <div className="relative flex min-h-[inherit] w-full flex-col items-center justify-center pb-20 pt-28 text-center text-white md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 mx-auto inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium tracking-wide text-white backdrop-blur-md"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <Copy
            path="hero.pill"
            fallback="Há mais de 39 anos gerando resultados"
            viewClassName="text-white text-sm font-medium tracking-wide"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 w-full max-w-5xl text-4xl font-bold leading-[1.15] text-white md:text-6xl lg:text-7xl"
        >
          <Copy
            path="hero.titlePrefix"
            fallback="Atendimento e logística que geram "
            viewClassName="inline text-inherit [&_p]:inline [&_p]:text-inherit"
          />
          <Copy
            path="hero.titleHighlight"
            fallback="confiança e controle."
            viewClassName="inline text-primary [&_p]:inline [&_p]:text-primary"
          />
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-10 w-full text-lg font-light leading-relaxed text-blue-100 md:text-xl"
        >
          <Copy
            path="hero.subtitle"
            fallback="Há mais de 39 anos, a On Line SAC é especialista em terceirização estratégica de SAC, Logística Reversa e Logística Promocional para marcas que exigem excelência operacional, agilidade e controle total."
            viewClassName="text-blue-100 text-lg md:text-xl font-light leading-relaxed"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Btn
            path="hero.primaryButton"
            legacy={{ labelPath: "hero.cta" }}
            fallback={{
              label: "FALE COM UM ESPECIALISTA!",
              action: "scroll_to_anchor",
              anchor: "contato",
              size: "lg",
            }}
            className="w-full shadow-xl shadow-orange-900/20 sm:w-auto"
          >
            <ArrowRight className="ml-2 h-5 w-5" />
          </Btn>

          <Btn
            path="hero.secondaryButton"
            legacy={{ labelPath: "hero.secondaryCta", hrefPath: "hero.secondaryCtaHref" }}
            fallback={{
              label: "Faça seu diagnóstico de SAC",
              href: "https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog",
              variant: "outline-white",
              size: "lg",
            }}
            className="w-full sm:w-auto"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6"
        >
          {Array.from({ length: pillCount }).map((_, idx) => {
            const href = fromHtml(servicePills?.[idx]?.href ?? "") || "#";
            return (
              <EditSafeLink
                key={idx}
                href={href}
                className="flex cursor-pointer items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 p-4 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/10 active:scale-95"
              >
                <LucideIcon
                  path={`hero.servicePills[${idx}].icon`}
                  colorPath={`hero.servicePills[${idx}].iconColor`}
                  bgColorPath={`hero.servicePills[${idx}].iconBgColor`}
                  fallback={SERVICE_PILL_ICON_FALLBACKS[idx] ?? "MessageSquare"}
                  defaultIcon={MessageSquare}
                  fallbackColor="#ea1232"
                  fallbackBgColor="transparent"
                  wrapperClassName="rounded-none bg-transparent p-0"
                  iconClassName="h-5 w-5"
                />
                <Copy
                  path={`hero.servicePills[${idx}].text`}
                  fallback={
                    ["SAC Multicanal", "Logística Reversa", "Logística Promocional"][idx] ?? ""
                  }
                  viewClassName="text-white font-medium"
                />
              </EditSafeLink>
            );
          })}
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/30 md:flex"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
        </motion.div>
      </div>
    </EditableHeroBanner>
  );
};
