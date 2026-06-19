"use client";

import { TrackView } from "ninetwo-user-tracking";
import { SolucoesHero } from "@/components/sections/solucoes/Hero";
import { SolucoesPainPoints } from "@/components/sections/solucoes/PainPoints";
import { SolucoesSolution } from "@/components/sections/solucoes/Solution";
import { SolucoesClients } from "@/components/sections/solucoes/Clients";
import { SolucoesServices } from "@/components/sections/solucoes/Services";
import { SolucoesFeatures } from "@/components/sections/solucoes/Features";
import { SolucoesInfrastructure } from "@/components/sections/solucoes/Infrastructure";
import { SolucoesTestimonials } from "@/components/sections/solucoes/Testimonials";
import { SolucoesContact } from "@/components/sections/solucoes/Contact";

export function SolucoesGeraisContent() {
  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="SOLUCOES_LP" label="Hero">
        <SolucoesHero />
      </TrackView>

      <TrackView eventName="view_pain_points" category="SOLUCOES_LP" label="Dores">
        <SolucoesPainPoints />
      </TrackView>

      <TrackView eventName="view_solution" category="SOLUCOES_LP" label="Solucao">
        <SolucoesSolution />
      </TrackView>

      <TrackView eventName="view_clients" category="SOLUCOES_LP" label="Clientes">
        <SolucoesClients />
      </TrackView>

      <TrackView eventName="view_services" category="SOLUCOES_LP" label="Servicos">
        <SolucoesServices />
      </TrackView>

      <TrackView eventName="view_features" category="SOLUCOES_LP" label="Features">
        <SolucoesFeatures />
      </TrackView>

      <TrackView eventName="view_infrastructure" category="SOLUCOES_LP" label="Infraestrutura">
        <SolucoesInfrastructure />
      </TrackView>

      <TrackView eventName="view_testimonials" category="SOLUCOES_LP" label="Depoimentos">
        <SolucoesTestimonials />
      </TrackView>

      <TrackView eventName="view_contact" category="SOLUCOES_LP" label="Contato">
        <SolucoesContact />
      </TrackView>
    </div>
  );
}
