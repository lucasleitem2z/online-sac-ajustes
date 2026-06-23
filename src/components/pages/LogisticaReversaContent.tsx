"use client";

import { TrackView } from "ninetwo-user-tracking";
import { LogisticaHero } from "@/components/sections/logistica/Hero";
import { LogisticaPainPoints } from "@/components/sections/logistica/PainPoints";
import { LogisticaSolution } from "@/components/sections/logistica/Solution";
import { LogisticaFeatures } from "@/components/sections/logistica/Features";
import { LogisticaStorage } from "@/components/sections/logistica/Storage";
import { LogisticaLab } from "@/components/sections/logistica/Lab";
import { LogisticaTestimonials } from "@/components/sections/logistica/Testimonials";
import { LogisticaContact } from "@/components/sections/logistica/Contact";
import { ClientsSection } from "@/components/sections/home/Clients";

export function LogisticaReversaContent() {
  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="Logistica_LP" label="Hero">
        <LogisticaHero />
      </TrackView>

      <TrackView eventName="view_pain_points" category="Logistica_LP" label="Dores">
        <LogisticaPainPoints />
      </TrackView>

      <TrackView eventName="view_solution" category="Logistica_LP" label="Solucao">
        <LogisticaSolution />
      </TrackView>

      <TrackView eventName="view_features" category="Logistica_LP" label="Features">
        <LogisticaFeatures />
      </TrackView>

      <ClientsSection />

      <TrackView eventName="view_storage" category="Logistica_LP" label="Armazenagem">
        <LogisticaStorage />
      </TrackView>

      <TrackView eventName="view_lab" category="Logistica_LP" label="Laboratorio">
        <LogisticaLab />
      </TrackView>

      <TrackView eventName="view_testimonials" category="Logistica_LP" label="Depoimentos">
        <LogisticaTestimonials />
      </TrackView>

      <TrackView eventName="view_contact" category="Logistica_LP" label="Contato">
        <LogisticaContact />
      </TrackView>
    </div>
  );
}
