"use client";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Globe } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
};

export const ContactSection = ({ contact }: { contact: any }) => {
  const socials = contact?.socials || {};

  return (
    <section id="contato" className={cn("bg-white", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="bg-surface rounded-3xl p-8 md:p-12 border border-border">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text-main mb-4">{ensurePeriod(contact.title)}</h2>
              <p className="text-text-muted text-lg mb-8">{ensurePeriod(contact.description)}</p>

              <div className="space-y-2">
                <p className="font-bold text-text-main">Canais diretos</p>
                <p className="text-primary font-bold text-2xl">{contact.phones?.[0]}</p>
                <p className="text-text-main">{contact.email}</p>

                {Object.keys(socials).length > 0 && (
                  <div className="flex items-center gap-4 pt-6">
                    {Object.entries(socials).map(([network, url]) => {
                      if (!url) return null;
                      const Icon = SOCIAL_ICONS[network.toLowerCase()] || Globe;
                      return (
                        <a
                          key={network}
                          href={url as string}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 bg-white rounded-full border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                          aria-label={`Siga-nos no ${network}`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={2} />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-text-main">Solicite sua proposta.</h3>
              <ContactForm tracking={{ category: "Home", label: "Formulario_Contato" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
