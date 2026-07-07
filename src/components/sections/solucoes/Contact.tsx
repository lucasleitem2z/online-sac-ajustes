"use client";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";
import { Copy } from "@/components/editor/Copy";
import { EditSafeAnchor } from "@/components/editor/EditSafeLink";
import { PageSection } from "@/components/editor/PageSection";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";
import { fromHtml } from "@/lib/html";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";

const { contact } = SOLUCOES_CONTENT;

export const SolucoesContact = () => {
  const ctx = usePageContextOptional();

  const facebook =
    (ctx ? getAtPathSimple(ctx.state, "contact.info.social.facebook") : "") ||
    contact.info.social.facebook;
  const instagram =
    (ctx ? getAtPathSimple(ctx.state, "contact.info.social.instagram") : "") ||
    contact.info.social.instagram;
  const linkedin =
    (ctx ? getAtPathSimple(ctx.state, "contact.info.social.linkedin") : "") ||
    contact.info.social.linkedin;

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
          </div>

          <div className="bg-white text-text-main p-8 rounded-3xl shadow-2xl">
            <ContactForm
              btnText="ENVIAR"
              tracking={{ category: "SOLUCOES_LP", label: "Formulario_Conversao" }}
            />
          </div>
        </div>

        <div className="mt-24 text-center border-t border-white/10 pt-12">
          <Copy
            path="contact.info.title"
            fallback={contact.info.title}
            viewClassName="mb-4 block text-2xl font-bold"
          />
          <Copy
            path="contact.info.subtitle"
            fallback={contact.info.subtitle}
            viewClassName="mx-auto mb-8 block max-w-lg text-lg text-blue-100"
          />

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-12">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary" />
              <span className="font-semibold">
                <Copy path="contact.info.phone" fallback={contact.info.phone} />
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <span className="font-semibold">
                <Copy path="contact.info.email" fallback={contact.info.email} />
              </span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-sm">
                <Copy path="contact.info.address" fallback={contact.info.address} />
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-6">
            <EditSafeAnchor
              href={fromHtml(facebook)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
            >
              <Facebook size={24} />
            </EditSafeAnchor>
            <EditSafeAnchor
              href={fromHtml(instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
            >
              <Instagram size={24} />
            </EditSafeAnchor>
            <EditSafeAnchor
              href={fromHtml(linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </EditSafeAnchor>
          </div>
        </div>
      </div>
    </PageSection>
  );
};
