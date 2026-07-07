"use client";

import { Facebook, Instagram, Linkedin, Globe } from "lucide-react";
import { EditableInternalHero } from "@/components/shared/EditableInternalHero";
import { ContactForm } from "@/components/shared/ContactForm";
import { Copy } from "@/components/editor/Copy";
import { EditSafeAnchor } from "@/components/editor/EditSafeLink";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContext } from "@/context/PageContext";
import { LAYOUT } from "@/lib/utils";

const SOCIAL_ICONS: Record<string, typeof Facebook> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
};

export function ContatoContent() {
  const { state } = usePageContext();
  const socials = (state.socials as Record<string, string>) ?? {};

  return (
    <div className="flex flex-col w-full">
      <EditableInternalHero titlePath="hero.title" subtitlePath="hero.subtitle" />

      <PageSection sectionId="form" id="contato" contentClassName={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <Copy path="text" viewClassName="text-text-muted text-lg block" />
                <Copy
                  path="phone"
                  viewClassName="text-primary font-bold text-2xl block"
                />
                <Copy path="email" viewClassName="text-text-main block" />
                <Copy path="address" viewClassName="text-text-muted block" />

                {Object.keys(socials).length > 0 && (
                  <div className="flex items-center gap-4 pt-6">
                    {Object.entries(socials).map(([network, url]) => {
                      if (!url) return null;
                      const Icon = SOCIAL_ICONS[network.toLowerCase()] || Globe;
                      return (
                        <EditSafeAnchor
                          key={network}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 bg-white rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                          aria-label={`Siga-nos no ${network}`}
                          title={`Siga-nos no ${network}`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={2} />
                        </EditSafeAnchor>
                      );
                    })}
                  </div>
                )}
              </div>

              <ContactForm
                tracking={{ category: "Contato", label: "Formulario_Contato" }}
              />
            </div>
          </div>
        </div>
      </PageSection>
    </div>
  );
}
