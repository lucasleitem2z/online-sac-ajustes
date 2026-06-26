"use client";
import { motion } from "framer-motion";
import { MonitorSmartphone } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContextOptional } from "@/context/PageContext";

const ICON_FALLBACKS = [
  "MonitorSmartphone",
  "BarChart",
  "Package",
  "ShieldCheck",
  "Pin",
  "BrazilMap",
];
const FEATURE_COUNT = 6;

const FEATURE_FALLBACKS = [
  {
    title: "Sistema digital",
    desc: "Plataforma 100% online que permite acompanhar em tempo real o status dos atendimentos, devoluções, ressarcimentos e operações logísticas.",
  },
  {
    title: "Tomada de decisão rápida e estratégica",
    desc: "Tecnologia que permite tomadas de decisão rápidas e estratégicas, com indicadores, relatórios e acompanhamento conjunto com nossa equipe.",
  },
  {
    title: "Armazenamento inteligente",
    desc: "Estrutura de armazenamento setorizada, informatizada e preparada para diferentes tipos de produtos, garantindo organização, rastreabilidade e segurança.",
  },
  {
    title: "Controle total",
    desc: "Processos de manuseio, acondicionamento e controle de qualidade adequados a cada tipo de produto, preservando sua integridade até o consumidor final.",
  },
  {
    title: "Localização estratégica",
    desc: "Centro operacional em Alphaville (SP), com fácil acesso logístico e distribuição nacional ágil e eficiente.",
  },
  {
    title: "Cobertura nacional",
    desc: "Estrutura e suporte para atender demandas em todo o Brasil, com frota própria, parceiros homologados e operação escalável.",
  },
];

export const FeaturesSection = () => {
  const ctx = usePageContextOptional();
  const features = ctx?.state.features as unknown[] | undefined;
  const featureCount = features?.length ?? FEATURE_COUNT;

  return (
    <PageSection sectionId="features" id="diferenciais" className="relative overflow-hidden" contentClassName="text-white py-24">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className={cn(LAYOUT.container, "relative z-10")}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Por que as grandes marcas confiam?</h2>
          <p className="text-blue-200 text-lg">Pilares que sustentam uma operação de alta performance.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {Array.from({ length: featureCount }).map((_, idx) => {
            const fallback = FEATURE_FALLBACKS[idx];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="flex gap-6">
                  <div className="relative shrink-0">
                    <LucideIcon
                      path={`features[${idx}].icon`}
                      colorPath={`features[${idx}].iconColor`}
                      bgColorPath={`features[${idx}].iconBgColor`}
                      fallback={ICON_FALLBACKS[idx] ?? "MonitorSmartphone"}
                      defaultIcon={MonitorSmartphone}
                      fallbackColor="#ffffff"
                      fallbackBgColor="rgba(255,255,255,0.1)"
                      wrapperClassName="flex h-14 w-14 items-center justify-center rounded-2xl p-0 shadow-lg shadow-black/20 group-hover:bg-primary"
                      iconClassName="h-7 w-7"
                    />
                    <div className="absolute top-14 left-7 w-px h-full bg-white/10 group-hover:bg-primary/50 transition-colors md:hidden"></div>
                  </div>
                  <div>
                    <Copy
                      path={`features[${idx}].title`}
                      fallback={fallback?.title ?? ""}
                      className="font-bold text-xl mb-3 text-white group-hover:text-primary transition-colors"
                    />
                    <Copy
                      path={`features[${idx}].desc`}
                      fallback={fallback?.desc ?? ""}
                      className="text-blue-white text-lg leading-relaxed"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageSection>
  );
};
