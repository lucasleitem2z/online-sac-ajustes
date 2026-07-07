"use client";
import { Phone, Mail, MapPin } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { LOGISTICA_CONTENT } from "@/data/logistica-content";

const { contact } = LOGISTICA_CONTENT;

export const LogisticaContact = () => {
  return (
    <PageSection sectionId="contact" id="contato" className="relative overflow-hidden" contentClassName="text-white py-24">
      <div className={cn(LAYOUT.container, "relative z-10")}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <Copy
              path="contact.title"
              fallback={contact.title}
              viewClassName="block text-3xl font-bold leading-tight md:text-5xl"
            />
            <Copy
              path="contact.subtitle"
              fallback={contact.subtitle}
              viewClassName="block text-xl text-blue-100"
            />

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span className="font-bold text-lg">
                  <Copy path="contact.info.phone" fallback={contact.info.phone} />
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span>
                  <Copy path="contact.info.email" fallback={contact.info.email} />
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="max-w-xs text-sm">
                  <Copy path="contact.info.address" fallback={contact.info.address} />
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white text-text-main p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-center">Fale com Especialista</h3>
            <ContactForm
              btnText="SOLICITAR PROPOSTA"
              tracking={{ category: "Logistica_LP", label: "Formulario_Conversao" }}
            />
          </div>
        </div>
      </div>
    </PageSection>
  );
};
