"use client";

import { Copy } from "@/components/editor/Copy";
import { ClientLogosGallery } from "@/components/editor/ClientLogosGallery";
import { PageSection } from "@/components/editor/PageSection";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";

const { clients } = SOLUCOES_CONTENT;

export const SolucoesClients = () => {
  return (
    <PageSection sectionId="clients" id="clientes" className="overflow-hidden border-y border-gray-100" contentClassName="py-20">
      <div>
        <div className="mb-16 text-center">
          <Copy
            path="clients.title"
            fallback={clients.title}
            viewClassName="mb-4 block text-3xl font-bold text-text-main md:text-4xl"
          />
        </div>

        <ClientLogosGallery />
      </div>
    </PageSection>
  );
};
