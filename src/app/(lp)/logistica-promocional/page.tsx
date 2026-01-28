'use client'

import { PROMOCIONAL_CONTENT } from "@/data/promocional-content";
import { TrackView } from "ninetwo-user-tracking";

// Componentes da LP
import { PromoHero } from "@/components/sections/promocional/Hero";
import { PromoPainPoints } from "@/components/sections/promocional/PainPoints";
import { PromoSolution } from "@/components/sections/promocional/Solution";
import { PromoFeatures } from "@/components/sections/promocional/Features";
import { PromoBenefits } from "@/components/sections/promocional/Benefits";
import { PromoTestimonials } from "@/components/sections/promocional/Testimonials";
import { PromoContact } from "@/components/sections/promocional/Contact";

// Reutilização da Home
import { ClientsSection } from "@/components/sections/home/Clients"; 

export default function PromocionalPage() {
  const data = PROMOCIONAL_CONTENT;

  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="Promo_LP" label="Hero">
        <PromoHero data={data.hero} />
      </TrackView>

      <TrackView eventName="view_pain_points" category="Promo_LP" label="Dores">
        <PromoPainPoints data={data.painPoints} />
      </TrackView>

      <TrackView eventName="view_solution" category="Promo_LP" label="Solucao">
        <PromoSolution data={data.solution} />
      </TrackView>

      <TrackView eventName="view_features" category="Promo_LP" label="Features">
        <PromoFeatures data={data.features} />
      </TrackView>

      {/* Marquee de Clientes */}
      <ClientsSection />

      <TrackView eventName="view_benefits" category="Promo_LP" label="Beneficios">
        <PromoBenefits data={data.benefits} />
      </TrackView>

      <TrackView eventName="view_testimonials" category="Promo_LP" label="Depoimentos">
        <PromoTestimonials data={data.testimonials} />
      </TrackView>

      <TrackView eventName="view_contact" category="Promo_LP" label="Contato">
        <PromoContact data={data.contact} />
      </TrackView>
    </div>
  );
}