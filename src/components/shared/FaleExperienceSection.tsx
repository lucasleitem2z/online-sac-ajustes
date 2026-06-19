"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Btn } from "@/components/editor/Btn";
import { Copy } from "@/components/editor/Copy";
import { PageSection } from "@/components/editor/PageSection";
import { cn, LAYOUT } from "@/lib/utils";
import { fromHtml } from "@/lib/html";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";

const FALE_FALLBACK = {
  badge: "FALE EXPERIENCE",
  title: "Acompanhe seu SAC em tempo real",
  description:
    "O app Fale Experience transforma a experiência do consumidor ao oferecer total visibilidade sobre o andamento de cada solicitação.",
  description2:
    "Essa transparência reduz a ansiedade, fortalece a confiança na marca e torna a jornada do consumidor muito mais positiva.",
  cta: "ACESSE O PORTAL!",
  ctaHref: "https://portal.faleexperience.com.br/",
  videoUrl: "https://www.youtube.com/embed/KffjvFAMs4o",
};

export function FaleExperienceSection({
  pathPrefix = "faleExperience",
  className,
  showDescription2 = true,
}: {
  pathPrefix?: string;
  className?: string;
  showDescription2?: boolean;
}) {
  const ctx = usePageContextOptional();
  const p = (key: string) => `${pathPrefix}.${key}`;
  const videoUrl =
    fromHtml(ctx ? getAtPathSimple(ctx.state, p("videoUrl")) : "") ||
    FALE_FALLBACK.videoUrl;

  return (
    <PageSection sectionId="faleExperience" contentClassName={cn(LAYOUT.sectionPadding, className)}>
      <div className={LAYOUT.container}>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Copy
              path={p("badge")}
              fallback={FALE_FALLBACK.badge}
              viewClassName="block text-sm font-bold uppercase tracking-widest text-primary"
            />
            <Copy
              path={p("title")}
              fallback={FALE_FALLBACK.title}
              viewClassName="block text-3xl font-bold text-text-main md:text-4xl"
            />
            <Copy
              path={p("description")}
              fallback={FALE_FALLBACK.description}
              viewClassName="block text-lg leading-relaxed text-text-muted"
            />
            {showDescription2 && (
              <Copy
                path={p("description2")}
                fallback={FALE_FALLBACK.description2}
                viewClassName="block text-lg leading-relaxed text-text-muted"
              />
            )}
            <Btn
              path={`${pathPrefix}.button`}
              legacy={{ labelPath: p("cta"), hrefPath: p("ctaHref") }}
              fallback={{
                label: FALE_FALLBACK.cta,
                href: FALE_FALLBACK.ctaHref,
                size: "lg",
              }}
              className="mt-2"
            >
              <ArrowRight className="ml-2 h-5 w-5" />
            </Btn>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[9/16] max-h-[560px] w-full overflow-hidden rounded-3xl bg-black shadow-2xl lg:ml-auto lg:max-w-md"
          >
            <iframe
              src={videoUrl}
              title="Fale Experience"
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </PageSection>
  );
}
