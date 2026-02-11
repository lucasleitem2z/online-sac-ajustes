"use client";
import { Button } from "@/components/ui/Button";
import { Send, Facebook, Instagram, Linkedin, Globe } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { ContactForm } from "@/components/shared/ContactForm";

// Mapeamento simples: vincula a chave do objeto ao ícone correspondente
const SOCIAL_ICONS: Record<string, any> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
};

export const ContactSection = ({ contact }: { contact: any }) => {
  // Pega o objeto socials de dentro do contact (com um fallback vazio caso não exista)
  const socials = contact?.socials || {};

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
                <p className="text-primary font-bold text-2xl">{contact.phones?.[0]}</p>
                <p className="text-text-main">{contact.email}</p>
                
                {/* Verifica se o objeto tem chaves antes de renderizar a div */}
                {Object.keys(socials).length > 0 && (
                  <div className="flex items-center gap-4 pt-6">
                    {/* Transforma o objeto em um array de arrays para poder usar o .map() */}
                    {Object.entries(socials).map(([network, url]) => {
                      if (!url) return null; // Ignora se a URL estiver vazia
                      
                      // Busca o ícone no mapa usando a chave (ex: 'facebook'). Se não achar, usa o Globe.
                      const Icon = SOCIAL_ICONS[network.toLowerCase()] || Globe;
                      
                      return (
                        <a
                          key={network}
                          href={url as string}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 bg-white rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                          aria-label={`Siga-nos no ${network}`}
                          title={`Siga-nos no ${network}`}
                        >
                          <Icon className="w-5 h-5" strokeWidth={2} />
                        </a>
                      );
                    })}
                  </div>
                )}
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