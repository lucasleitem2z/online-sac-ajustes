"use client";

import { LpHero } from "@/components/editor/LpHero";

export const SacHero = () => (
  <LpHero
    badgeFallback="Solução de SAC Terceirizado"
    showSecondaryCta
    trackingEvent="clique_hero_sac"
    trackingCategory="SAC_LP"
  />
);
