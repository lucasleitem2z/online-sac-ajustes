"use client";
import { Button } from "@/components/ui/Button";
import { Microscope, ArrowRight } from "lucide-react";
import { cn, LAYOUT, ensurePeriod } from "@/lib/utils";

export const LogisticaLab = ({ data }: { data: any }) => {
  return (
    <section className="bg-white py-24 border-t border-border">
      <div className={LAYOUT.container}>
        <div className="bg-secondary/5 rounded-3xl p-8 md:p-16 border border-secondary/10 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-primary">
            <Microscope size={32} />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6 max-w-4xl mx-auto">
            {ensurePeriod(data.title)}
          </h2>
          
          <p className="text-xl text-text-muted leading-relaxed max-w-3xl mx-auto mb-10">
            {ensurePeriod(data.description)}
          </p>

          <Button 
            size="lg"
            tracking={{ event: "clique_lab_logistica", category: "Logistica_LP", label: "CTA Lab" }}
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {data.cta} <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};