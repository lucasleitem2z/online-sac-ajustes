"use client";
import { Button } from "@/components/ui/Button";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

export const LogisticaContact = ({ data }: { data: any }) => {
  return (
    <section id="contato" className={cn("bg-secondary py-24 text-white relative overflow-hidden")}>
      <div className={cn(LAYOUT.container, "relative z-10")}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">{data.title}</h2>
            <p className="text-xl text-blue-100">{data.subtitle}</p>
            
            <div className="space-y-4 pt-4">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Phone className="w-5 h-5 text-primary"/></div>
                 <span className="font-bold text-lg">{data.info.phone}</span>
               </div>
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Mail className="w-5 h-5 text-primary"/></div>
                 <span>{data.info.email}</span>
               </div>
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><MapPin className="w-5 h-5 text-primary"/></div>
                 <span className="max-w-xs text-sm">{data.info.address}</span>
               </div>
            </div>
          </div>

          <div className="bg-white text-text-main p-8 rounded-3xl shadow-2xl">
             <h3 className="text-2xl font-bold mb-6 text-center">Fale com Especialista</h3>
             <form className="space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <input placeholder="Nome" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary transition-colors" />
                 <input placeholder="Empresa" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary transition-colors" />
               </div>
               <input placeholder="E-mail Corporativo" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary transition-colors" />
               <input placeholder="Telefone / WhatsApp" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary transition-colors" />
               <textarea rows={3} placeholder="Descreva sua operação atual..." className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary transition-colors resize-none"></textarea>
               
               <Button className="w-full py-4 text-lg" tracking={{ event: "envio_form_logistica", category: "Logistica_LP", label: "Formulario" }}>
                 SOLICITAR PROPOSTA <Send className="w-5 h-5 ml-2" />
               </Button>
             </form>
          </div>

        </div>
      </div>
    </section>
  );
};