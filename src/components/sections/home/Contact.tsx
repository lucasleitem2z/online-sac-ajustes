"use client";
import { Facebook, Instagram, Linkedin, Globe } from "lucide-react";
import { LAYOUT } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";
import { Copy } from "@/components/editor/Copy";
import { EditSafeAnchor } from "@/components/editor/EditSafeLink";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContextOptional } from "@/context/PageContext";
import { fromHtml } from "@/lib/html";

const SOCIAL_ICONS: Record<string, typeof Facebook> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
};

export const ContactSection = () => {
  const ctx = usePageContextOptional();
  const contact = ctx?.state.contact as
    | {
        socials?: Record<string, string>;
      }
    | undefined;
  const socials = contact?.socials ?? {};

  return (
    <PageSection sectionId="contact" id="contato" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Copy
                path="contact.title"
                fallback="Vamos falar sobre a sua operação?"
                className="text-3xl font-bold text-text-main mb-4"
              />
              <Copy
                path="contact.description"
                fallback="Fale com um de nossos especialistas e descubra como a On Line SAC pode transformar seu SAC, sua logística reversa e suas campanhas promocionais em uma operação eficiente, segura e escalável."
                className="text-text-muted text-lg mb-8"
              />

              <div className="space-y-2">
                <p className="font-bold text-text-main">Canais diretos:</p>
                <Copy
                  path="contact.phones[0]"
                  fallback="(11) 4196-7777"
                  className="text-primary font-bold text-2xl"
                />
                <Copy
                  path="contact.email"
                  fallback="comercial01@onlinesac.com.br"
                  className="text-text-main"
                />
                <Copy
                  path="contact.address"
                  fallback="Av. Tamboré, 865 - Tamboré - Barueri/SP | CEP: 06460-000"
                  className="text-text-muted text-sm mt-2"
                />

                {Object.keys(socials).length > 0 && (
                  <div className="flex items-center gap-4 pt-6">
                    {Object.entries(socials).map(([network, url]) => {
                      if (!url) return null;

                      const Icon = SOCIAL_ICONS[network.toLowerCase()] || Globe;

                      return (
                        <EditSafeAnchor
                          key={network}
                          href={fromHtml(url)}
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
            </div>

            <ContactForm tracking={{ category: "Home", label: "Formulario_Contato" }} />
          </div>
        </div>
      </div>
    </PageSection>
  );
};
