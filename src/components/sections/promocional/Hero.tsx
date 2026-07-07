"use client";

import { Star } from "lucide-react";
import { LpHero } from "@/components/editor/LpHero";

export const PromoHero = () => (
  <LpHero
    badgeFallback="Logística Promocional"
    trustIcon={Star}
    trustIconClassName="fill-current"
    trackingEvent="clique_hero_promo"
    trackingCategory="Promo_LP"
  />
);
