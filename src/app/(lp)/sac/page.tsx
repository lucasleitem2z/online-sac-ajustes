'use client'

import { SAC_CONTENT } from "@/data/sac-content";
import { TrackView } from "ninetwo-user-tracking";

// Componentes da LP
import { SacHero } from "@/components/sections/sac/Hero";
import { SacPainPoints } from "@/components/sections/sac/PainPoints";
import { SacSolution } from "@/components/sections/sac/Solution";
import { SacFeatures } from "@/components/sections/sac/Features";
import { SacBenefits } from "@/components/sections/sac/Benefits";
import { SacTestimonials } from "@/components/sections/sac/Testimonials";
import { SacContact } from "@/components/sections/sac/Contact";

// Reutilizando Componente da Home
import { ClientsSection } from "@/components/sections/home/Clients";

export default function SacPage() {
  const data = SAC_CONTENT;

  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="SAC_LP" label="Hero">
        <SacHero data={data.hero} />
      </TrackView>

      <TrackView eventName="view_pain_points" category="SAC_LP" label="Dores">
        <SacPainPoints data={data.painPoints} />
      </TrackView>

      <TrackView eventName="view_solution" category="SAC_LP" label="Solucao">
        <SacSolution data={data.solution} />
      </TrackView>

      <TrackView eventName="view_features" category="SAC_LP" label="Features">
        <SacFeatures data={data.features} />
      </TrackView>

      {/* Reutilizando Marquee de Clientes */}
      <ClientsSection />

      <TrackView eventName="view_testimonials" category="SAC_LP" label="Depoimentos">
        <SacTestimonials data={data.testimonials} />
      </TrackView>


      <TrackView eventName="view_benefits" category="SAC_LP" label="Beneficios">
        <SacBenefits data={data.benefits} />
      </TrackView>

      <TrackView eventName="view_contact" category="SAC_LP" label="Contato">
        <SacContact data={data.contact} />
      </TrackView>
    </div>
  );
}