"use client";

import { TrackView } from "ninetwo-user-tracking";
import { PromoHero } from "@/components/sections/promocional/Hero";
import { PromoPainPoints } from "@/components/sections/promocional/PainPoints";
import { PromoSolution } from "@/components/sections/promocional/Solution";
import { PromoFeatures } from "@/components/sections/promocional/Features";
import { PromoBenefits } from "@/components/sections/promocional/Benefits";
import { PromoTestimonials } from "@/components/sections/promocional/Testimonials";
import { PromoContact } from "@/components/sections/promocional/Contact";
import { ClientsSection } from "@/components/sections/home/Clients";

export function LogisticaPromocionalContent() {
  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="Promo_LP" label="Hero">
        <PromoHero />
      </TrackView>

      <TrackView eventName="view_pain_points" category="Promo_LP" label="Dores">
        <PromoPainPoints />
      </TrackView>

      <TrackView eventName="view_solution" category="Promo_LP" label="Solucao">
        <PromoSolution />
      </TrackView>

      <TrackView eventName="view_features" category="Promo_LP" label="Features">
        <PromoFeatures />
      </TrackView>

      <ClientsSection />

      <TrackView eventName="view_benefits" category="Promo_LP" label="Beneficios">
        <PromoBenefits />
      </TrackView>

      <TrackView eventName="view_testimonials" category="Promo_LP" label="Depoimentos">
        <PromoTestimonials />
      </TrackView>

      <TrackView eventName="view_contact" category="Promo_LP" label="Contato">
        <PromoContact />
      </TrackView>
    </div>
  );
}
