"use client";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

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

            <form className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <input className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Nome" />
                 <input className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Empresa" />
               </div>
               <input className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="E-mail" />
               <input className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Telefone" />
               <textarea className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" rows={3} placeholder="Mensagem"></textarea>
               <Button className="w-full py-4 text-lg">ENVIAR AGORA <Send className="ml-2 w-4 h-4" /></Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};