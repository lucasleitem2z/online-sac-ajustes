"use client";

import { TrackView } from "ninetwo-user-tracking";
import { SacHero } from "@/components/sections/sac/Hero";
import { SacPainPoints } from "@/components/sections/sac/PainPoints";
import { SacSolution } from "@/components/sections/sac/Solution";
import { SacFeatures } from "@/components/sections/sac/Features";
import { SacBenefits } from "@/components/sections/sac/Benefits";
import { SacTestimonials } from "@/components/sections/sac/Testimonials";
import { SacWhatsappSection } from "@/components/sections/sac/Whatsapp";
import { FaleExperienceSection } from "@/components/shared/FaleExperienceSection";
import { SacContact } from "@/components/sections/sac/Contact";
import { ClientsSection } from "@/components/sections/home/Clients";

export function SacContent() {
  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="SAC_LP" label="Hero">
        <SacHero />
      </TrackView>

      <TrackView eventName="view_pain_points" category="SAC_LP" label="Dores">
        <SacPainPoints />
      </TrackView>

      <TrackView eventName="view_solution" category="SAC_LP" label="Solucao">
        <SacSolution />
      </TrackView>

      <TrackView eventName="view_features" category="SAC_LP" label="Features">
        <SacFeatures />
      </TrackView>

      <ClientsSection />

      <TrackView eventName="view_whatsapp" category="SAC_LP" label="WhatsApp">
        <SacWhatsappSection />
      </TrackView>

      <TrackView eventName="view_testimonials" category="SAC_LP" label="Depoimentos">
        <SacTestimonials />
      </TrackView>

      <FaleExperienceSection pathPrefix="faleExperience" showDescription2={false} />

      <TrackView eventName="view_benefits" category="SAC_LP" label="Beneficios">
        <SacBenefits />
      </TrackView>

      <TrackView eventName="view_contact" category="SAC_LP" label="Contato">
        <SacContact />
      </TrackView>
    </div>
  );
}
