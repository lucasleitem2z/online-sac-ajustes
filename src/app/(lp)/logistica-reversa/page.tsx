'use client'

import { LOGISTICA_CONTENT } from "@/data/logistica-content";
import { TrackView } from "ninetwo-user-tracking";

// Componentes da LP
import { LogisticaHero } from "@/components/sections/logistica/Hero";
import { LogisticaPainPoints } from "@/components/sections/logistica/PainPoints";
import { LogisticaSolution } from "@/components/sections/logistica/Solution";
import { LogisticaFeatures } from "@/components/sections/logistica/Features";
import { LogisticaStorage } from "@/components/sections/logistica/Storage";
import { LogisticaLab } from "@/components/sections/logistica/Lab";
import { LogisticaTestimonials } from "@/components/sections/logistica/Testimonials";
import { LogisticaContact } from "@/components/sections/logistica/Contact";

// Reutilização da Home
import { ClientsSection } from "@/components/sections/home/Clients"; 

export default function LogisticaPage() {
  const data = LOGISTICA_CONTENT;

  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="Logistica_LP" label="Hero">
        <LogisticaHero data={data.hero} />
      </TrackView>

      <TrackView eventName="view_pain_points" category="Logistica_LP" label="Dores">
        <LogisticaPainPoints data={data.painPoints} />
      </TrackView>

      <TrackView eventName="view_solution" category="Logistica_LP" label="Solucao">
        <LogisticaSolution data={data.solution} />
      </TrackView>

      <TrackView eventName="view_features" category="Logistica_LP" label="Features">
        <LogisticaFeatures data={data.features} />
      </TrackView>

      {/* Marquee de Clientes */}
      <ClientsSection />

      <TrackView eventName="view_storage" category="Logistica_LP" label="Armazenagem">
        <LogisticaStorage data={data.storage} />
      </TrackView>

      <TrackView eventName="view_lab" category="Logistica_LP" label="Laboratorio">
        <LogisticaLab data={data.lab} />
      </TrackView>

      <TrackView eventName="view_testimonials" category="Logistica_LP" label="Depoimentos">
        <LogisticaTestimonials data={data.testimonials} />
      </TrackView>

      <TrackView eventName="view_contact" category="Logistica_LP" label="Contato">
        <LogisticaContact data={data.contact} />
      </TrackView>
    </div>
  );
}