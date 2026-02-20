import { InternalHero } from "@/components/shared/InternalHero";
import { LAYOUT, cn } from "@/lib/utils";
import { SITE_CONTENT } from "@/data/site-content";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export const metadata = { title: "Soluções | On Line SAC" };

export default function NossasSolucoesPage() {
  return (
    <div className="flex flex-col w-full">
      <InternalHero title="NOSSAS SOLUÇÕES" subtitle="Atendimento, logística e inteligência para sua operação" />

      <div className="flex flex-col gap-0">
        {SITE_CONTENT.solutions.map((solution, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section key={idx} className={cn("py-20", isEven ? "bg-white" : "bg-gray-50")}>
              <div className={LAYOUT.container}>
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-text-main mb-4">{solution.title}</h2>
                    <p className="text-lg text-text-muted">{solution.desc}</p>
                  </div>
                  
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="grid md:grid-cols-2 gap-y-4 gap-x-8">
                      {solution.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="text-text-muted font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 text-center pt-8 border-t border-gray-100">
                        {/* Link para a LP específica */}
                        <Link href={idx === 0 ? "/sac" : idx === 1 ? "/logistica-reversa" : "/logistica-promocional"}>
                           <Button variant="outline">SAIBA MAIS DETALHES</Button>
                        </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  );
}
