"use client";

import Image from "next/image";
import { EditSafeLink } from "@/components/editor/EditSafeLink";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, type LucideIcon } from "lucide-react";
import { EditableHeroBanner } from "@agencia/m2z-control";
import { Btn } from "@/components/editor/Btn";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { useHeroBanner } from "@/components/editor/useHeroBanner";
import { DEFAULT_LP_HERO_BANNER } from "@/lib/snapshots/hero-banner";
import { useEditMode } from "@agencia/m2z-dashboard";

export interface LpHeroProps {
  badgeFallback: string;
  trustIcon?: LucideIcon;
  trustIconClassName?: string;
  showSecondaryCta?: boolean;
  secondaryCtaFallback?: string;
  secondaryCtaHrefFallback?: string;
  trackingEvent?: string;
  trackingCategory?: string;
}

export function LpHero({
  badgeFallback,
  trustIcon: TrustIcon = CheckCircle2,
  trustIconClassName,
  showSecondaryCta = false,
  secondaryCtaFallback = "Faça seu diagnóstico de SAC",
  secondaryCtaHrefFallback =
    "https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog",
  trackingEvent = "clique_hero_lp",
  trackingCategory = "LP",
}: LpHeroProps) {
  const { bannerProps } = useHeroBanner(DEFAULT_LP_HERO_BANNER);
  const { isEditUrlActive, isEditorSession } = useEditMode();
  const editChromeActive = isEditUrlActive && isEditorSession;
  const contentAlign = bannerProps.contentAlign ?? "center";
  const badgeAlignClass =
    contentAlign === "center"
      ? "self-center"
      : contentAlign === "right"
        ? "self-end"
        : "self-start";

  return (
    <EditableHeroBanner
      {...bannerProps}
      minHeight="min(100vh, 920px)"
      contentVerticalAlign="center"
      className={cn("bg-secondary", editChromeActive && "-mt-12")}
    >
      <div className="flex min-h-[inherit] w-full flex-col text-white">
        <div className={cn(LAYOUT.container, "flex flex-grow flex-col justify-center pb-12 pt-12")}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14"
        >
          <EditSafeLink href="/" className="inline-block cursor-pointer">
            <Image
              width={160}
              height={50}
              src="/images/logo-online-sac.svg"
              alt="Online Sac"
              className="mx-auto opacity-90 transition-all duration-300 ease-in-out invert brightness-0 hover:opacity-100"
            />
          </EditSafeLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex w-full flex-col"
        >
          <div
            className={cn(
              "mb-8 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/20 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-orange-100 backdrop-blur-sm",
              badgeAlignClass,
            )}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <Copy
              path="hero.badge"
              fallback={badgeFallback}
              viewClassName="text-orange-100 text-sm font-bold uppercase tracking-wider"
            />
          </div>

          <Copy
            path="hero.title"
            viewClassName="mb-8 block text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-7xl"
          />

          <Copy
            path="hero.subtitle"
            viewClassName="mb-10 block w-full text-xl font-light leading-relaxed text-blue-100 md:text-2xl"
          />

          <Btn
            path="hero.primaryButton"
            legacy={{ labelPath: "hero.cta" }}
            fallback={{
              action: "scroll_to_anchor",
              anchor: "contato",
              size: "lg",
            }}
            className="w-full transform px-10 py-6 text-lg shadow-2xl shadow-primary/30 transition-all duration-300 hover:scale-105 sm:w-auto"
            tracking={{ event: trackingEvent, category: trackingCategory, label: "CTA Principal" }}
          >
            <ArrowRight className="ml-2 h-6 w-6" />
          </Btn>

          {showSecondaryCta ? (
            <Btn
              path="hero.secondaryButton"
              legacy={{ labelPath: "hero.secondaryCta", hrefPath: "hero.secondaryCtaHref" }}
              fallback={{
                label: secondaryCtaFallback,
                href: secondaryCtaHrefFallback,
                variant: "outline-white",
                size: "lg",
              }}
              className="mt-4 w-full sm:w-auto"
            />
          ) : null}
        </motion.div>
        </div>

      <div className="relative z-10 mt-auto border-t border-white/10 bg-white/5 py-6 backdrop-blur-md">
        <div className={LAYOUT.container}>
          <div className="flex flex-col items-center justify-center gap-3 text-center md:flex-row">
            <TrustIcon className={cn("h-6 w-6 shrink-0 text-primary", trustIconClassName)} />
            <Copy
              path="hero.trustBar"
              viewClassName="text-base font-medium text-white opacity-90 md:text-lg"
            />
          </div>
        </div>
      </div>
      </div>
    </EditableHeroBanner>
  );
}
