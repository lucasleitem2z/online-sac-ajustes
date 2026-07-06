"use client";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";

export const SolucoesContact = ({ data }: { data: any }) => {
  return (
    <section id="contato" className={cn("bg-secondary py-24 text-white relative overflow-hidden")}>
      <div className={cn(LAYOUT.container, "relative z-10")}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">{ensurePeriod(data.title)}</h2>
            <p className="text-xl text-text-on-dark">{ensurePeriod(data.subtitle)}</p>
          </div>

          <div className="bg-white text-text-main p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-center">Solicite sua proposta.</h3>
            <ContactForm
              btnText="SOLICITAR PROPOSTA"
              tracking={{ category: "SOLUCOES_LP", label: "Formulario_Conversao" }}
            />
          </div>
        </div>

        <div className="mt-24 text-center border-t border-white/10 pt-12">
          <h3 className="text-2xl font-bold mb-4">{ensurePeriod(data.info.title)}</h3>
          <p className="text-lg text-text-on-dark mb-8 max-w-lg mx-auto">{ensurePeriod(data.info.subtitle)}</p>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-12">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary" />
              <span className="font-semibold">{data.info.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <span className="font-semibold">{data.info.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-sm">{data.info.address}</span>
            </div>
          </div>

          <div className="flex justify-center gap-6">
            <a href={data.info.social.facebook} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors" aria-label="Facebook">
              <Facebook size={24} />
            </a>
            <a href={data.info.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors" aria-label="Instagram">
              <Instagram size={24} />
            </a>
            <a href={data.info.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
