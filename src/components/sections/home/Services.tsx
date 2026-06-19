"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Btn } from "@/components/editor/Btn";
import { cn, LAYOUT } from "@/lib/utils";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { Img } from "@/components/editor/Img";
import { usePageContextOptional } from "@/context/PageContext";

const SERVICE_COUNT = 3;

const SERVICE_FALLBACKS = [
  {
    title: "SAC Multicanal",
    description:
      "Atendimento completo ao consumidor em todos os canais: WhatsApp, e-mail, telefone, redes sociais e plataformas como o Reclame AQUI.",
    cta: "SAIBA MAIS",
    href: "/sac",
    image: "/images/services/IMG_1418.jpg",
  },
  {
    title: "Logística Reversa",
    description:
      "Gestão completa de devoluções, trocas, análises e ressarcimentos, com controle, rastreabilidade e conformidade legal.",
    cta: "SAIBA MAIS",
    href: "/logistica-reversa",
    image: "/images/services/logistica-desfoque.jpg",
  },
  {
    title: "Logística Promocional",
    description:
      "Operação completa para campanhas promocionais, desde o armazenamento até a montagem e envio de kits personalizados para clientes e parceiros.",
    cta: "SAIBA MAIS",
    href: "/logistica-promocional",
    image: "/images/services/logistica-promocional.webp",
  },
];

export const ServicesSection = () => {
  const ctx = usePageContextOptional();
  const services = ctx?.state.services as Array<{ title?: string }> | undefined;
  const serviceCount = services?.length ?? SERVICE_COUNT;

  return (
    <PageSection sectionId="services" id="solucoes" contentClassName={LAYOUT.sectionPadding}>
      <div className={LAYOUT.container}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-xs mb-2 block">
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">
            Soluções completas de ponta a ponta
          </h2>
          <p className="text-lg text-text-muted text-gray-800">
            Integramos atendimento e logística para oferecer uma experiência completa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {Array.from({ length: serviceCount }).map((_, idx) => {
            const fallback = SERVICE_FALLBACKS[idx];

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, type: "spring", stiffness: 50 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100 hover:border-primary/20 hover:-translate-y-2"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20"></div>

                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <Img
                    path={`services[${idx}].image`}
                    alt={fallback?.title ?? "Serviço"}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    fallback={fallback?.image ?? ""}
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-black/5 transition-colors duration-500 group-hover:bg-transparent" />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <Copy
                    path={`services[${idx}].title`}
                    fallback={fallback?.title ?? ""}
                    className="text-2xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors"
                  />

                  <Copy
                    path={`services[${idx}].description`}
                    fallback={fallback?.description ?? ""}
                    className="mb-8 leading-relaxed text-lg flex-grow text-gray-700"
                  />

                  <div className="pt-6 border-t border-gray-50 mt-auto">
                    <Btn
                      path={`services[${idx}].button`}
                      legacy={{
                        labelPath: `services[${idx}].cta`,
                        hrefPath: `services[${idx}].href`,
                      }}
                      fallback={{
                        label: fallback?.cta ?? "SAIBA MAIS",
                        href: fallback?.href ?? "#",
                        variant: "secondary",
                      }}
                      className="pl-4 hover:bg-transparent hover:pl-2 gap-2 text-white font-bold transition-all"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Btn>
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
