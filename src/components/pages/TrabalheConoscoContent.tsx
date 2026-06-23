"use client";

import { EditableInternalHero } from "@/components/shared/EditableInternalHero";
import { ContactForm } from "@/components/shared/ContactForm";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { LAYOUT } from "@/lib/utils";

export function TrabalheConoscoContent() {
  return (
    <div className="flex flex-col w-full">
      <EditableInternalHero titlePath="hero.title" subtitlePath="hero.subtitle" />

      <PageSection sectionId="form" contentClassName={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <Copy
                path="intro"
                viewClassName="text-text-muted text-lg leading-relaxed block"
              />
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <Copy
                  path="email"
                  viewClassName="text-secondary font-bold block"
                />
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <ContactForm
                variant="trabalhe"
                btnText="ENVIAR CURRÍCULO"
                tracking={{ category: "Trabalhe_Conosco", label: "Envio_Curriculo" }}
              />
            </div>
          </div>
        </div>
      </PageSection>
    </div>
  );
}
