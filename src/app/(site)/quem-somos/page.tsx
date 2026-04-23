import Image from "next/image";
import { InternalHero } from "@/components/shared/InternalHero";
import { ClientsSection } from "@/components/sections/home/Clients";
import { LAYOUT, cn } from "@/lib/utils";
import { SITE_CONTENT } from "@/data/site-content";
import { Target, Eye, Heart, Headset, Microscope, Warehouse, Star } from "lucide-react";

export const metadata = { title: "Quem Somos | On Line SAC" };

export default function QuemSomosPage() {
  const { about } = SITE_CONTENT;

  return (
    <div className="flex flex-col w-full">
      <InternalHero title="QUEM SOMOS" subtitle={about.title} />

      {/* História */}
      <section className={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
             <div className="space-y-6 text-lg text-text-muted leading-relaxed">
                <p className="text-xl font-medium text-primary">{about.intro}</p>
                <p>{about.history}</p>
             </div>
                           <div className="relative h-[400px] bg-gray-100 rounded-3xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.youtube.com/embed/naEBx-GCdzc"
                  title="Vídeo sobre a On Line SAC"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="bg-gray-50 py-20">
        <div className={LAYOUT.container}>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: Target, title: "Missão", text: about.mission, color: "text-primary", border: "border-primary" },
              { icon: Eye, title: "Visão", text: about.vision, color: "text-secondary", border: "border-secondary" },
              { icon: Star, title: "Propósito", text: about.purpose, color: "text-primary", border: "border-primary" },
              { icon: Heart, title: "Valores", values: about.values, color: "text-secondary", border: "border-secondary" }
            ].map((item, idx) => (
              <div key={idx} className={cn("bg-white p-8 rounded-2xl shadow-sm text-center border-t-4", item.border)}>
                <item.icon className={cn("w-12 h-12 mx-auto mb-4", item.color)} />
                <h3 className="font-bold text-xl mb-3 text-text-main">{item.title}</h3>
                {item.values ? (
                  <div className="flex flex-wrap justify-center gap-2">
                    {item.values.map(v => <span key={v} className="bg-gray-100 px-3 py-1 rounded-full text-sm font-bold text-text-muted">{v}</span>)}
                  </div>
                ) : (
                  <p className="text-text-muted">{item.text}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clientes */}
      <ClientsSection />

      {/* Infraestrutura */}
      <section className={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <h2 className="text-3xl font-bold text-center mb-16 text-text-main">Nossa Infraestrutura</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
               { icon: Headset, img: "/images/infraestrutura/call-center-especializado.jpg" },
               { icon: Microscope, img: "/images/infraestrutura/laboratório-de-analises.jpg" }, // usando infra_02 como placeholder
               { icon: Warehouse, img: "/images/infraestrutura/setor-de-armazenamento-borrado.jpeg" }
            ].map((imgData, idx) => (
              <div key={idx} className="space-y-4 group">
                 <div className="h-64 bg-gray-200 rounded-2xl relative overflow-hidden shadow-md">
                    <Image src={imgData.img} alt={about.infra[idx].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                 </div>
                 <h3 className="text-xl font-bold flex items-center gap-2 text-text-main">
                    <imgData.icon className="text-primary w-5 h-5"/> {about.infra[idx].title}
                 </h3>
                 <p className="text-text-muted text-sm leading-relaxed">{about.infra[idx].text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}