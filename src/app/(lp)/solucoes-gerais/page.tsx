'use client'

import { SOLUCOES_CONTENT } from "@/data/solucoes-content";
import { TrackView } from "ninetwo-user-tracking";

// Componentes da LP
import { SolucoesHero } from "@/components/sections/solucoes/Hero";
import { SolucoesPainPoints } from "@/components/sections/solucoes/PainPoints";
import { SolucoesSolution } from "@/components/sections/solucoes/Solution";
import { SolucoesClients } from "@/components/sections/solucoes/Clients";
import { SolucoesServices } from "@/components/sections/solucoes/Services";
import { SolucoesFeatures } from "@/components/sections/solucoes/Features";
import { SolucoesInfrastructure } from "@/components/sections/solucoes/Infrastructure";
import { SolucoesTestimonials } from "@/components/sections/solucoes/Testimonials";
import { SolucoesContact } from "@/components/sections/solucoes/Contact";

export default function SolucoesPage() {
  const data = SOLUCOES_CONTENT;

  return (
    <div className="flex flex-col w-full">
      <TrackView eventName="view_hero" category="SOLUCOES_LP" label="Hero">
        <SolucoesHero data={data.hero} />
      </TrackView>

      <TrackView eventName="view_pain_points" category="SOLUCOES_LP" label="Dores">
        <SolucoesPainPoints data={data.painPoints} />
      </TrackView>

      <TrackView eventName="view_solution" category="SOLUCOES_LP" label="Solucao">
        <SolucoesSolution data={data.solution} />
      </TrackView>

      <TrackView eventName="view_clients" category="SOLUCOES_LP" label="Clientes">
        <SolucoesClients data={data.clients} />
      </TrackView>
      
      <TrackView eventName="view_services" category="SOLUCOES_LP" label="Servicos">
        <SolucoesServices data={data.services} />
      </TrackView>

      <TrackView eventName="view_features" category="SOLUCOES_LP" label="Features">
        <SolucoesFeatures data={data.features} />
      </TrackView>

      <TrackView eventName="view_infrastructure" category="SOLUCOES_LP" label="Infraestrutura">
        <SolucoesInfrastructure data={data.infrastructure} />
      </TrackView>

      <TrackView eventName="view_testimonials" category="SOLUCOES_LP" label="Depoimentos">
        <SolucoesTestimonials data={data.testimonials} />
      </TrackView>

      <TrackView eventName="view_contact" category="SOLUCOES_LP" label="Contato">
        <SolucoesContact data={data.contact} />
      </TrackView>
    </div>
  );
}
