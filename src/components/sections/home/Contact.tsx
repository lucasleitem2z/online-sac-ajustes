"use client";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";

export const ContactSection = ({ contact }: { contact: any }) => {
  return (
    <section id="contato" className={cn("bg-white", LAYOUT.sectionPadding)}>
      <div className={LAYOUT.container}>
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text-main mb-4">{contact.title}</h2>
              <p className="text-text-muted text-lg mb-8">{contact.description}</p>

              <div className="space-y-2">
                <p className="font-bold text-text-main">Canais diretos:</p>
                <p className="text-primary font-bold text-2xl">{contact.phones[0]}</p>
                <p className="text-text-main">{contact.email}</p>
              </div>
            </div>

            <ContactForm
              tracking={{ category: "Home", label: "Formulario_Contato" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};