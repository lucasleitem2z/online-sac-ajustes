"use client";

import { Copy } from "@/components/editor/Copy";
import { ClientLogosGallery } from "@/components/editor/ClientLogosGallery";
import { PageSection } from "@/components/editor/PageSection";

export const ClientsSection = () => {
  return (
    <PageSection sectionId="clients" id="clientes" className="overflow-hidden border-y border-gray-100" contentClassName="py-20">
      <div>
        <div className="mb-16 text-center">
          <Copy
            path="clients.title"
            fallback="Marcas que confiam na On Line SAC"
            viewClassName="mb-4 block text-3xl font-bold text-text-main md:text-4xl"
          />
        </div>

        <ClientLogosGallery />
      </div>
    </PageSection>
  );
};
