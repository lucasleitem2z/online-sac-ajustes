"use client";

import { LpHero } from "@/components/editor/LpHero";

export const SolucoesHero = () => (
  <LpHero
    badgeFallback="Soluções Completas"
    showSecondaryCta
    trackingEvent="clique_hero_solucoes"
    trackingCategory="SOLUCOES_LP"
  />
);
