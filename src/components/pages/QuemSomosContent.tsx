"use client";

import Image from "next/image";
import { ClientsSection } from "@/components/sections/home/Clients";
import { EditableInternalHero } from "@/components/shared/EditableInternalHero";
import { Copy } from "@/components/editor/Copy";
import { LucideIcon } from "@/components/editor/LucideIcon";
import { PageSection } from "@/components/editor/PageSection";
import { usePageContext } from "@/context/PageContext";
import { LAYOUT, cn } from "@/lib/utils";
import { fromHtml } from "@/lib/html";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { Headset, Target } from "lucide-react";

const MVV_ICON_FALLBACKS = ["Target", "Eye", "Star", "Heart"];
const MVV_COLOR_FALLBACKS = ["#ea1232", "#052dd1", "#ea1232", "#052dd1"];
const INFRA_ICON_FALLBACKS = ["Headset", "Microscope", "Warehouse"];
const MVV_BORDER_CLASSES = [
  "border-primary",
  "border-secondary",
  "border-primary",
  "border-secondary",
];
const INFRA_IMAGES = [
  "/images/infraestrutura/call-center-especializado.jpg",
  "/images/infraestrutura/laboratorio-2.jpeg",
  "/images/infraestrutura/setor-de-armazenamento-borrado.jpeg",
];

export function QuemSomosContent() {
  const { state } = usePageContext();
  const mvv = (state.mvv as Array<{ title?: string; text?: string; values?: string[] }>) ?? [];
  const infra = (state.about as { infra?: unknown[] })?.infra ?? [];
  const videoUrl = fromHtml(getAtPathSimple(state, "videoUrl"));

  return (
    <div className="flex flex-col w-full">
      <EditableInternalHero titlePath="hero.title" subtitlePath="hero.subtitle" />

      <PageSection sectionId="about" contentClassName={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg text-text-muted leading-relaxed">
              <Copy
                path="about.intro"
                viewClassName="text-xl font-medium text-primary block"
              />
              <Copy path="about.history" viewClassName="block" />
            </div>
            <div className="relative h-[400px] bg-gray-100 rounded-3xl overflow-hidden shadow-lg">
              <iframe
                src={videoUrl}
                title="Vídeo sobre a On Line SAC"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection sectionId="mvv" contentClassName="py-20">
        <div className={LAYOUT.container}>
          <div className="grid md:grid-cols-4 gap-4">
            {mvv.map((_, idx) => {
              const hasValues = idx === 3;

              return (
                <div
                  key={idx}
                  className={cn(
                    "bg-white p-8 rounded-2xl shadow-sm text-center border-t-4",
                    MVV_BORDER_CLASSES[idx] ?? MVV_BORDER_CLASSES[0],
                  )}
                >
                  <div className="mx-auto mb-4 flex justify-center">
                    <LucideIcon
                      path={`mvv[${idx}].icon`}
                      colorPath={`mvv[${idx}].iconColor`}
                      bgColorPath={`mvv[${idx}].iconBgColor`}
                      fallback={MVV_ICON_FALLBACKS[idx] ?? "Target"}
                      defaultIcon={Target}
                      fallbackColor={MVV_COLOR_FALLBACKS[idx] ?? "#ea1232"}
                      fallbackBgColor="transparent"
                      wrapperClassName="rounded-none bg-transparent p-0"
                      iconClassName="h-12 w-12"
                    />
                  </div>
                  <Copy
                    path={`mvv[${idx}].title`}
                    viewClassName="font-bold text-xl mb-3 text-text-main block"
                  />
                  {hasValues ? (
                    <div className="flex flex-wrap justify-center gap-2">
                      {((mvv[3]?.values as string[]) ?? []).map((_, vIdx) => (
                        <span
                          key={vIdx}
                          className="bg-gray-100 px-3 py-1 rounded-full text-sm font-bold text-text-muted"
                        >
                          <Copy path={`mvv[3].values[${vIdx}]`} />
                        </span>
                      ))}
                    </div>
                  ) : (
                    <Copy
                      path={`mvv[${idx}].text`}
                      viewClassName="text-text-muted block"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </PageSection>

      <ClientsSection />

      <PageSection sectionId="infrastructure" contentClassName={LAYOUT.sectionPadding}>
        <div className={LAYOUT.container}>
          <Copy
            path="infraTitle"
            viewClassName="text-3xl font-bold text-center mb-16 text-text-main block"
          />
          <div className="grid lg:grid-cols-3 gap-8">
            {infra.map((_, idx) => (
                <div key={idx} className="space-y-4 group">
                  <div className="h-64 bg-gray-200 rounded-2xl relative overflow-hidden shadow-md">
                    <Image
                      src={INFRA_IMAGES[idx] ?? INFRA_IMAGES[0]!}
                      alt=""
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-xl font-bold flex items-center gap-2 text-text-main">
                    <LucideIcon
                      path={`about.infra[${idx}].icon`}
                      colorPath={`about.infra[${idx}].iconColor`}
                      bgColorPath={`about.infra[${idx}].iconBgColor`}
                      fallback={INFRA_ICON_FALLBACKS[idx] ?? "Headset"}
                      defaultIcon={Headset}
                      fallbackColor="#ea1232"
                      fallbackBgColor="transparent"
                      wrapperClassName="rounded-none bg-transparent p-0"
                      iconClassName="h-5 w-5"
                    />
                    <Copy
                      path={`about.infra[${idx}].title`}
                      viewClassName="text-xl font-bold text-text-main"
                    />
                  </div>
                  <Copy
                    path={`about.infra[${idx}].text`}
                    viewClassName="text-text-muted text-sm leading-relaxed block"
                  />
                </div>
              ))}
          </div>
        </div>
      </PageSection>
    </div>
  );
}
