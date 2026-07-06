"use client";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";

export const LogisticaContact = ({ data }: { data: any }) => {
  return (
    <section id="contato" className={cn("bg-secondary py-24 text-white relative overflow-hidden")}>
      <div className={cn(LAYOUT.container, "relative z-10")}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">{ensurePeriod(data.title)}</h2>
            <p className="text-xl text-text-on-dark">{ensurePeriod(data.subtitle)}</p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span className="font-bold text-lg">{data.info.phone}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span>{data.info.email}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="max-w-xs text-sm">{data.info.address}</span>
              </div>
            </div>
          </div>

          <div className="bg-white text-text-main p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-center">Solicite sua proposta.</h3>
            <ContactForm
              btnText="SOLICITAR PROPOSTA"
              tracking={{ category: "Logistica_LP", label: "Formulario_Conversao" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
