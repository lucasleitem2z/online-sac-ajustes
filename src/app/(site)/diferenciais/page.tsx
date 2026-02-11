import { InternalHero } from "@/components/shared/InternalHero";
import { LAYOUT } from "@/lib/utils";
import { SITE_CONTENT } from "@/data/site-content";
import { CheckCircle2 } from "lucide-react";

export const metadata = { title: "Diferenciais | On Line SAC" };

export default function DiferenciaisPage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero title="DIFERENCIAIS" subtitle="O que nos torna referência em atendimento e logística?" />

      <section className={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SITE_CONTENT.differentials.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-secondary">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">{item.title}</h3>
                <p className="text-text-muted leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}