"use client"
import { HOME_CONTENT } from "@/data/home-content";
import { TrackView } from "ninetwo-user-tracking";

// Componentes
import { HeroSection } from "@/components/sections/home/Hero";
import { PainPointsSection } from "@/components/sections/home/PainPoints";
import { SolutionSection } from "@/components/sections/home/Solution";
import { ServicesSection } from "@/components/sections/home/Services";
import { ClientsSection } from "@/components/sections/home/Clients";
import { FeaturesSection } from "@/components/sections/home/Features";
import { ContactSection } from "@/components/sections/home/Contact";
import { cn, LAYOUT } from "@/lib/utils";
import { InfrastructureSection } from "@/components/sections/home/Infrastructure";

export default function Home() {
  const data = HOME_CONTENT;

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero */}
      <TrackView eventName="view_hero" category="Home" label="Hero">
        <HeroSection data={data.hero} />
      </TrackView>

      {/* 2. Pain Points */}
      <TrackView eventName="view_pain_points" category="Home" label="Dores">
        <PainPointsSection data={data.painPoints} />
      </TrackView>

      {/* 3. Solution */}
      <TrackView eventName="view_solution" category="Home" label="Solucao">
        <SolutionSection data={data.solution} />
      </TrackView>

      {/* 4. Services */}
      <TrackView eventName="view_services" category="Home" label="Servicos">
        <ServicesSection data={data.services} />
      </TrackView>

      {/* 5. Clients */}
      <ClientsSection />

      {/* 6. Features */}
      <TrackView eventName="view_features" category="Home" label="Diferenciais">
        <FeaturesSection data={data.features} />
      </TrackView>

      <InfrastructureSection data={data.infrastructure}/>

      {/* 8 & 9. Contact Combined */}
      <TrackView eventName="view_contact" category="Home" label="Contato">
        <ContactSection contact={data.contact} />
      </TrackView>
    </div>
  );
}