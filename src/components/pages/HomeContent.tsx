"use client";

import { TrackView } from "ninetwo-user-tracking";
import { HeroSection } from "@/components/sections/home/Hero";
import { PainPointsSection } from "@/components/sections/home/PainPoints";
import { SolutionSection } from "@/components/sections/home/Solution";
import { ServicesSection } from "@/components/sections/home/Services";
import { ClientsSection } from "@/components/sections/home/Clients";
import { FeaturesSection } from "@/components/sections/home/Features";
import { ContactSection } from "@/components/sections/home/Contact";
import { InfrastructureSection } from "@/components/sections/home/Infrastructure";
import { FaleExperienceSection } from "@/components/shared/FaleExperienceSection";

export function HomeContent() {
  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="Home" label="Hero">
        <HeroSection />
      </TrackView>

      <TrackView eventName="view_pain_points" category="Home" label="Dores">
        <PainPointsSection />
      </TrackView>

      <TrackView eventName="view_solution" category="Home" label="Solucao">
        <SolutionSection />
      </TrackView>

      <TrackView eventName="view_services" category="Home" label="Servicos">
        <ServicesSection />
      </TrackView>

      <ClientsSection />

      <TrackView eventName="view_features" category="Home" label="Diferenciais">
        <FeaturesSection />
      </TrackView>

      <InfrastructureSection />

      <FaleExperienceSection />

      <TrackView eventName="view_contact" category="Home" label="Contato">
        <ContactSection />
      </TrackView>
    </div>
  );
}
