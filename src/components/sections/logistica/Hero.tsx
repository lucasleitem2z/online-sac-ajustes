"use client";

import { Truck } from "lucide-react";
import { LpHero } from "@/components/editor/LpHero";

export const LogisticaHero = () => (
  <LpHero
    badgeFallback="Logística Reversa & Ressarcimento"
    trustIcon={Truck}
    trackingEvent="clique_hero_logistica"
    trackingCategory="Logistica_LP"
  />
);
